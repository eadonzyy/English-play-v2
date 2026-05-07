/*
  AI 配對設定
  - 預設仍使用本地字庫 + 規則引擎，保證網站可直接使用。
  - 如已部署 Supabase Edge Function ai-match，可把 enabled 改成 true。
  - OpenAI API key 不要放在前端，必須放在 Supabase Edge Function Secrets。
*/
window.ZIXUE_AI_CONFIG = {
  enabled: false,
  provider: 'supabase-edge',
  functionName: 'ai-match',
  functionUrl: '',
  mode: 'edge-first',
  locale: 'zh-Hant',
  requestTimeoutMs: 20000,
  // 如果 Edge Function 設定了 AI_MATCH_ADMIN_TOKEN，這裡可填同一個值。
  // 注意：前端 token 不是正式安全方案，只適合小規模測試。
  clientToken: ''
};
