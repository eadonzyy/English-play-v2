/*
  雲端同步設定
  已配置 Supabase Project URL 和 publishable key。
  注意：publishable key 可以放在前端，但必須配合 Supabase RLS policy。
*/
window.ZIXUE_CLOUD_CONFIG = {
  enabled: true,
  provider: 'supabase',
  supabaseUrl: 'https://nshqikclkpkmxwyfpidq.supabase.co',
  supabaseAnonKey: 'sb_publishable_8oez9LX5-pCFfSLhWTGipA_7kWRJ0v6',
  table: 'app_state',
  stateKey: 'default',
  syncOnLoad: true,
  syncOnChange: true,
  requestTimeoutMs: 12000
};
