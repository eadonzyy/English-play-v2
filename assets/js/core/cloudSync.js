const DEFAULT_CONFIG = {
  enabled: false,
  provider: 'supabase',
  supabaseUrl: '',
  supabaseAnonKey: '',
  table: 'app_state',
  stateKey: 'default',
  syncOnLoad: true,
  syncOnChange: true,
  requestTimeoutMs: 12000
};

const STATUS_KEY = 'zixue_cloud_status_v1';
const STALE_SYNC_MS = 20000;

function nowText() {
  return new Date().toLocaleString('zh-Hant', { hour12: false });
}

function getConfig() {
  const cfg = { ...DEFAULT_CONFIG, ...(window.ZIXUE_CLOUD_CONFIG || {}) };
  cfg.supabaseUrl = String(cfg.supabaseUrl || '').trim().replace(/\/$/, '');
  cfg.supabaseAnonKey = String(cfg.supabaseAnonKey || '').trim();
  cfg.table = cfg.table || 'app_state';
  cfg.stateKey = cfg.stateKey || 'default';
  cfg.requestTimeoutMs = Number(cfg.requestTimeoutMs || DEFAULT_CONFIG.requestTimeoutMs);
  return cfg;
}

function configured(cfg = getConfig()) {
  return Boolean(cfg.enabled && cfg.provider === 'supabase' && cfg.supabaseUrl && cfg.supabaseAnonKey && cfg.table && cfg.stateKey);
}

function isPublishableKey(key) {
  return String(key || '').startsWith('sb_publishable_');
}

function headers(cfg) {
  const base = {
    apikey: cfg.supabaseAnonKey,
    'Content-Type': 'application/json',
    Accept: 'application/json'
  };
  // Supabase new publishable keys are API keys, not JWTs.
  // Do not send them as Authorization: Bearer, otherwise PostgREST can reject the request.
  // Legacy anon JWT keys may still be sent as Bearer tokens.
  if (!isPublishableKey(cfg.supabaseAnonKey)) {
    base.Authorization = `Bearer ${cfg.supabaseAnonKey}`;
  }
  return base;
}

function saveStatus(status) {
  const next = { updatedAt: nowText(), updatedAtTs: Date.now(), ...status };
  try { localStorage.setItem(STATUS_KEY, JSON.stringify(next)); } catch (_) {}
  window.dispatchEvent(new CustomEvent('cloud:changed', { detail: next }));
  return next;
}

function readStatus() {
  try {
    const status = JSON.parse(localStorage.getItem(STATUS_KEY) || '{}');
    if (status?.mode === 'syncing') {
      const started = Number(status.updatedAtTs || 0);
      if (!started || Date.now() - started > STALE_SYNC_MS) {
        return saveStatus({
          ok: false,
          mode: 'error',
          message: '上一次雲端讀取沒有完成，已停止等待。請檢查 Supabase URL、anon key、資料表和 RLS policy。'
        });
      }
    }
    return status;
  } catch (_) {
    return {};
  }
}

async function parseResponse(response) {
  const text = await response.text();
  if (!text) return null;
  try { return JSON.parse(text); } catch (_) { return text; }
}

function normalizeError(error) {
  if (error?.name === 'AbortError') return new Error('連線逾時，Supabase 沒有在限定時間內回應。');
  if (error instanceof TypeError && String(error.message || '').includes('Failed to fetch')) {
    return new Error('無法連線到 Supabase。常見原因：Project URL 填錯、網絡/CORS 被擋、Supabase 專案暫停，或 key 不正確。');
  }
  return error instanceof Error ? error : new Error(String(error || '未知錯誤'));
}

async function request(cfg, url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), cfg.requestTimeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: { ...headers(cfg), ...(options.headers || {}) }
    });
    const body = await parseResponse(response);
    if (!response.ok) {
      const message = typeof body === 'string' ? body : body?.message || body?.error_description || body?.error || `HTTP ${response.status}`;
      throw new Error(`[HTTP ${response.status}] ${message}`);
    }
    return body;
  } catch (error) {
    throw normalizeError(error);
  } finally {
    clearTimeout(timeout);
  }
}

function validateConfig(cfg) {
  if (!cfg.enabled) return;
  if (!cfg.supabaseUrl || !/^https:\/\/.+\.supabase\.co$/.test(cfg.supabaseUrl)) {
    throw new Error('Supabase Project URL 格式不正確，應類似 https://xxxx.supabase.co。');
  }
  if (!cfg.supabaseAnonKey || cfg.supabaseAnonKey.length < 20) {
    throw new Error('Supabase anon public key / publishable key 未填好。');
  }
  if (cfg.supabaseAnonKey.startsWith('sb_secret_')) {
    throw new Error('不能把 Supabase secret key 放在前端，請使用 publishable key 或 legacy anon public key。');
  }
}

export const CloudSync = {
  getConfig,
  isConfigured: configured,
  status() {
    return readStatus();
  },
  setStatus(status) {
    return saveStatus(status);
  },
  async pull() {
    const cfg = getConfig();
    if (!configured(cfg)) {
      saveStatus({ ok: false, mode: 'local', message: '目前使用本機模式，資料只會保存在這台電腦。' });
      return null;
    }
    try {
      validateConfig(cfg);
      saveStatus({ ok: true, mode: 'syncing', message: '正在從雲端讀取資料...' });
      const url = `${cfg.supabaseUrl}/rest/v1/${encodeURIComponent(cfg.table)}?state_key=eq.${encodeURIComponent(cfg.stateKey)}&select=state_key,data,updated_at&limit=1`;
      const rows = await request(cfg, url, { method: 'GET' });
      const row = Array.isArray(rows) ? rows[0] : null;
      if (!row || !row.data) {
        saveStatus({ ok: true, mode: 'empty', message: '雲端尚未有資料，請在資料最完整的電腦按「上傳本機資料到雲端」。' });
        return null;
      }
      saveStatus({ ok: true, mode: 'cloud', message: `已讀取雲端資料，最後更新：${row.updated_at || '未知'}` });
      return row.data;
    } catch (error) {
      const normalized = normalizeError(error);
      saveStatus({ ok: false, mode: 'error', message: `雲端讀取失敗：${normalized.message}` });
      throw normalized;
    }
  },
  async push(data) {
    const cfg = getConfig();
    if (!configured(cfg)) {
      saveStatus({ ok: false, mode: 'local', message: '目前使用本機模式，沒有上傳到雲端。' });
      return { ok: false };
    }
    try {
      validateConfig(cfg);
      const url = `${cfg.supabaseUrl}/rest/v1/${encodeURIComponent(cfg.table)}`;
      const payload = { state_key: cfg.stateKey, data, updated_at: new Date().toISOString() };
      await request(cfg, url, {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(payload)
      });
      saveStatus({ ok: true, mode: 'cloud', message: `已同步到雲端：${nowText()}` });
      return { ok: true };
    } catch (error) {
      const normalized = normalizeError(error);
      saveStatus({ ok: false, mode: 'error', message: `雲端上傳失敗：${normalized.message}` });
      throw normalized;
    }
  }
};
