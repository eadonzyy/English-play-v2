const DEFAULT_AI_CONFIG = {
  enabled: false,
  provider: 'supabase-edge',
  functionName: 'ai-match',
  functionUrl: '',
  mode: 'edge-first',
  locale: 'zh-Hant',
  requestTimeoutMs: 20000,
  clientToken: ''
};

function win() {
  return typeof window !== 'undefined' ? window : {};
}

function cleanUrl(value = '') {
  return String(value || '').trim().replace(/\/$/, '');
}

function getCloudConfig() {
  return win().ZIXUE_CLOUD_CONFIG || {};
}

function getRawConfig() {
  return win().ZIXUE_AI_CONFIG || {};
}

function getConfig() {
  const cloud = getCloudConfig();
  const cfg = { ...DEFAULT_AI_CONFIG, ...getRawConfig() };
  cfg.functionName = String(cfg.functionName || DEFAULT_AI_CONFIG.functionName).trim();
  cfg.functionUrl = cleanUrl(cfg.functionUrl);
  cfg.locale = cfg.locale || 'zh-Hant';
  cfg.requestTimeoutMs = Number(cfg.requestTimeoutMs || DEFAULT_AI_CONFIG.requestTimeoutMs);
  cfg.supabaseUrl = cleanUrl(cfg.supabaseUrl || cloud.supabaseUrl || '');
  cfg.supabaseAnonKey = String(cfg.supabaseAnonKey || cloud.supabaseAnonKey || '').trim();
  return cfg;
}

function isPublishableKey(key) {
  return String(key || '').startsWith('sb_publishable_');
}

function functionUrl(cfg = getConfig()) {
  if (cfg.functionUrl) return cfg.functionUrl;
  if (!cfg.supabaseUrl || !cfg.functionName) return '';
  return `${cfg.supabaseUrl}/functions/v1/${encodeURIComponent(cfg.functionName)}`;
}

function headers(cfg = getConfig()) {
  const h = {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  };
  if (cfg.supabaseAnonKey) {
    h.apikey = cfg.supabaseAnonKey;
    if (!isPublishableKey(cfg.supabaseAnonKey)) {
      h.Authorization = `Bearer ${cfg.supabaseAnonKey}`;
    }
  }
  if (cfg.clientToken) h['x-ai-match-token'] = cfg.clientToken;
  return h;
}

function normalizeError(error) {
  if (error?.name === 'AbortError') return new Error('AI 配對服務連線逾時，已改用本地字庫。');
  if (error instanceof TypeError && String(error.message || '').includes('Failed to fetch')) {
    return new Error('無法連線到 AI 配對服務，請檢查 Edge Function 是否已部署、CORS 是否正常。');
  }
  return error instanceof Error ? error : new Error(String(error || 'AI 配對服務未知錯誤'));
}

async function parseResponse(response) {
  const text = await response.text();
  if (!text) return null;
  try { return JSON.parse(text); } catch (_) { return { raw: text }; }
}

async function post(payload) {
  const cfg = getConfig();
  if (!cfg.enabled || cfg.provider !== 'supabase-edge') {
    throw new Error('遠端 AI 配對未啟用。');
  }
  const url = functionUrl(cfg);
  if (!url) throw new Error('AI Edge Function URL 未設定。');

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), cfg.requestTimeoutMs);
  try {
    const response = await fetch(url, {
      method: 'POST',
      signal: controller.signal,
      headers: headers(cfg),
      body: JSON.stringify({ locale: cfg.locale, ...payload })
    });
    const body = await parseResponse(response);
    if (!response.ok || body?.ok === false) {
      const message = body?.error || body?.message || body?.raw || `HTTP ${response.status}`;
      throw new Error(message);
    }
    return body;
  } catch (error) {
    throw normalizeError(error);
  } finally {
    clearTimeout(timeout);
  }
}

export const AiRemote = {
  getConfig,
  functionUrl,
  isConfigured() {
    const cfg = getConfig();
    return Boolean(cfg.enabled && cfg.provider === 'supabase-edge' && functionUrl(cfg));
  },
  async matchCharacter(char, context = {}) {
    return post({ type: 'character', input: char, context });
  },
  async matchRadical(key, context = {}) {
    return post({ type: 'radical', input: key, context });
  }
};
