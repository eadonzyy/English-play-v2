/*
  雲端同步設定
  1. 先按 docs/SUPABASE_SETUP.md 建立 Supabase 專案和資料表。
  2. 把 enabled 改成 true。
  3. 填入 Supabase Project URL 和 anon public key。
  4. 重新上傳到 GitHub Pages。

  注意：anon key 可以放在前端，但必須配合 Supabase RLS policy。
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
