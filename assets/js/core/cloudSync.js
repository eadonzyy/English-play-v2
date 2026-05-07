const DEFAULT_CONFIG = {
  enabled: false,
  provider: 'supabase',
  supabaseUrl: '',
  supabaseAnonKey: '',
  table: 'app_state',
  stateKey: 'default',
  syncOnLoad: true,
  syncOnChange: true
};

const STATUS_KEY = 'zixue_cloud_status_v1';

function nowText() {
  return new Date().toLocaleString('zh-Hant', { hour12: false });
}

function getConfig() {
  const cfg = { ...DEFAULT_CONFIG, ...(window.ZIXUE_CLOUD_CONFIG || {}) };
  cfg.supabaseUrl = String(cfg.supabaseUrl || '').replace(/\/$/, '');
  cfg.table = cfg.table || 'app_state';
  cfg.stateKey = cfg.stateKey || 'default';
  return cfg;
}

function configured(cfg = getConfig()) {
  return Boolean(cfg.enabled && cfg.provider === 'supabase' && cfg.supabaseUrl && cfg.supabaseAnonKey && cfg.table && cfg.stateKey);
}

function headers(cfg) {
  return {
    apikey: cfg.supabaseAnonKey,
    Authorization: `Bearer ${cfg.supabaseAnonKey}`,
    'Content-Type': 'application/json',
    Accept: 'application/json'
  };
}

function saveStatus(status) {
  const next = { updatedAt: nowText(), ...status };
  try { localStorage.setItem(STATUS_KEY, JSON.stringify(next)); } catch (_) {}
  window.dispatchEvent(new CustomEvent('cloud:changed', { detail: next }));
  return next;
}

async function parseResponse(response) {
  const text = await response.text();
  if (!text) return null;
  try { return JSON.parse(text); } catch (_) { return text; }
}

async function request(cfg, url, options = {}) {
  const response = await fetch(url, { ...options, headers: { ...headers(cfg), ...(options.headers || {}) } });
  const body = await parseResponse(response);
  if (!response.ok) {
    const message = typeof body === 'string' ? body : body?.message || body?.error_description || body?.error || `HTTP ${response.status}`;
    throw new Error(message);
  }
  return body;
}

export const CloudSync = {
  getConfig,
  isConfigured: configured,
  status() {
    try {
      return JSON.parse(localStorage.getItem(STATUS_KEY) || '{}');
    } catch (_) {
      return {};
    }
  },
  async pull() {
    const cfg = getConfig();
    if (!configured(cfg)) {
      saveStatus({ ok: false, mode: 'local', message: '目前使用本機模式，資料只會保存在這台電腦。' });
      return null;
    }
    saveStatus({ ok: true, mode: 'syncing', message: '正在從雲端讀取資料...' });
    const url = `${cfg.supabaseUrl}/rest/v1/${encodeURIComponent(cfg.table)}?state_key=eq.${encodeURIComponent(cfg.stateKey)}&select=state_key,data,updated_at&limit=1`;
    const rows = await request(cfg, url, { method: 'GET' });
    const row = Array.isArray(rows) ? rows[0] : null;
    if (!row || !row.data) {
      saveStatus({ ok: true, mode: 'empty', message: '雲端尚未有資料，將以上傳本機資料建立第一份雲端資料。' });
      return null;
    }
    saveStatus({ ok: true, mode: 'cloud', message: `已讀取雲端資料，最後更新：${row.updated_at || '未知'}` });
    return row.data;
  },
  async push(data) {
    const cfg = getConfig();
    if (!configured(cfg)) {
      saveStatus({ ok: false, mode: 'local', message: '目前使用本機模式，沒有上傳到雲端。' });
      return { ok: false };
    }
    const url = `${cfg.supabaseUrl}/rest/v1/${encodeURIComponent(cfg.table)}`;
    const payload = { state_key: cfg.stateKey, data, updated_at: new Date().toISOString() };
    await request(cfg, url, {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify(payload)
    });
    saveStatus({ ok: true, mode: 'cloud', message: `已同步到雲端：${nowText()}` });
    return { ok: true };
  }
};
