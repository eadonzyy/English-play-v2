# 多電腦資料同步設定：GitHub Pages + Supabase

## 為什麼兩台電腦看到內容不一樣

v2.3 以前的版本把資料存在瀏覽器 `localStorage`。`localStorage` 只存在目前這台電腦、目前這個瀏覽器，所以：

- A 電腦新增「灶」字，只會存在 A 電腦。
- B 電腦打開同一個 GitHub Pages 網址，看不到 A 電腦新增的資料。
- 清除瀏覽器資料後，本機新增內容也會消失。

v2.4 加入 Supabase 雲端同步。設定完成後，資料會保存到 Supabase，所有電腦打開同一個 GitHub Pages 網址都會讀取同一份資料。

## 一、建立 Supabase 專案

1. 打開 Supabase。
2. 建立一個新專案。
3. 進入 Project Settings → API。
4. 記下：
   - Project URL
   - anon public key

## 二、建立資料表

進入 Supabase 的 SQL Editor，貼上並執行本專案的：

```text
supabase/schema.sql
```

這會建立 `app_state` 資料表，用來保存整個網站資料。

## 三、修改網站設定

打開：

```text
assets/js/config/cloud.js
```

把內容改成：

```js
window.ZIXUE_CLOUD_CONFIG = {
  enabled: true,
  provider: 'supabase',
  supabaseUrl: '你的 Supabase Project URL',
  supabaseAnonKey: '你的 anon public key',
  table: 'app_state',
  stateKey: 'default',
  syncOnLoad: true,
  syncOnChange: true
};
```

然後把全部文件重新上傳到 GitHub。

## 四、第一次同步建議流程

1. 在資料最完整的那台電腦打開網站。
2. 登入管理員。
3. 進入「管理總覽」。
4. 點「上傳本機資料到雲端」。
5. 到第二台電腦打開網站，按強制刷新。
6. 進入「管理總覽」，確認同步狀態顯示 cloud。

## 五、日常使用方式

- 開啟網站時會自動從 Supabase 讀取最新資料。
- 修改漢字、部首、題目、班級後會自動上傳。
- 若網絡不穩，可在「管理總覽」手動點「從雲端讀取」或「上傳本機資料到雲端」。

## 六、MVP 版注意事項

目前使用一份共用 JSON 狀態，適合 MVP 測試和小班使用。

正式商用前建議升級為：

- Supabase Auth 登入
- 每間學校獨立資料
- 每個班級獨立權限
- 圖片/音頻改用 Supabase Storage
- 操作日誌和資料備份
- 管理員、老師、家長權限分離

## 七、如果仍然不同步

請檢查：

1. `assets/js/config/cloud.js` 是否已改成 `enabled: true`。
2. Supabase URL 和 anon key 是否正確。
3. `supabase/schema.sql` 是否已執行成功。
4. GitHub Pages 是否已重新部署最新文件。
5. 瀏覽器是否做過強制刷新。
6. 管理總覽的同步狀態是否是 `cloud`，不是 `local` 或 `error`。
