# v2.6 雲端 AI 配對設定：Supabase Edge Function + OpenAI

本版本把「漢字 AI 自動匹配」升級成兩層架構：

1. **本地字庫 + 規則引擎**：不用 API Key，永遠可用，適合 GitHub Pages / Cloudflare Pages / Netlify。
2. **Supabase Edge Function + OpenAI**：把真正 AI 請求放到 Supabase 後端，前端不暴露 OpenAI API Key。

未部署 Edge Function 時，網站會自動回退到本地字庫，不影響正常使用。

---

## 一、你需要準備什麼

- 已正常使用的 Supabase 專案。
- OpenAI API Key。
- Supabase CLI，或使用 Supabase Dashboard 建立 Edge Function。

> 重要：OpenAI API Key 只能放在 Supabase Secrets，不能放到 `assets/js/config/ai.js`、GitHub、Cloudflare Pages、Netlify 或任何前端文件。

---

## 二、使用 Supabase CLI 部署

在網站根目錄執行：

```bash
supabase login
supabase link --project-ref nshqikclkpkmxwyfpidq
```

設定 OpenAI Secret：

```bash
supabase secrets set OPENAI_API_KEY=你的_OpenAI_API_Key
```

可選：指定模型，預設是 `gpt-4o-mini`。

```bash
supabase secrets set OPENAI_MODEL=gpt-4o-mini
```

部署 Edge Function：

```bash
supabase functions deploy ai-match --no-verify-jwt
```

部署成功後，Function URL 應該是：

```text
https://nshqikclkpkmxwyfpidq.supabase.co/functions/v1/ai-match
```

---

## 三、啟用前端 AI 配對

打開：

```text
assets/js/config/ai.js
```

把：

```js
enabled: false
```

改成：

```js
enabled: true
```

完整範例：

```js
window.ZIXUE_AI_CONFIG = {
  enabled: true,
  provider: 'supabase-edge',
  functionName: 'ai-match',
  functionUrl: '',
  mode: 'edge-first',
  locale: 'zh-Hant',
  requestTimeoutMs: 20000,
  clientToken: ''
};
```

`functionUrl` 可以留空，前端會自動根據 `assets/js/config/cloud.js` 的 Supabase URL 組合出 Function URL。

---

## 四、重新發布網站

把整個網站文件重新上傳到 GitHub Pages / Cloudflare Pages / Netlify。

測試網址可加版本參數避免快取：

```text
https://你的網站/?v=edge-ai-v26#login
```

登入管理員後進入：

```text
管理端 → AI設定 → 測試「灶」AI配對
```

如果成功，會看到：

```json
{
  "mode": "edge-ai",
  "result": {
    "char": "灶",
    "radicalKey": "火",
    "structure": "左右",
    "pinyin": "zào",
    "jyutping": "zou3"
  }
}
```

---

## 五、日常使用方式

在「漢字管理」新增漢字時：

1. 輸入漢字，例如 `燦`、`燉`、`澡`、`語`、`靜`。
2. 點「AI自動匹配」。
3. 如果 Edge Function 已啟用，系統會先用雲端 AI。
4. 如果 Edge Function 未啟用或暫時失敗，會自動回退本地字庫。
5. 管理員最後人工檢查，再保存。

---

## 六、安全提醒

目前 `--no-verify-jwt` 是為了讓 GitHub Pages 這種純前端網站可以直接呼叫 Edge Function。

這個做法適合小規模測試，但正式給學校使用前，建議升級：

- Supabase Auth 真實登入。
- 只允許管理員呼叫 AI Function。
- 加入每日用量限制。
- 加入 Cloudflare Turnstile 或後端 rate limit。
- 分學校 `school_id` 計算用量。
- 記錄 AI 使用日誌與成本。

如果想增加一層簡單防護，可以在 Supabase Secrets 設定：

```bash
supabase secrets set AI_MATCH_ADMIN_TOKEN=自訂長字串
```

然後在 `assets/js/config/ai.js` 的 `clientToken` 填同一個值。注意：這仍然不是正式安全方案，因為前端文件是公開的。

---

## 七、常見問題

### 1. 顯示「OPENAI_API_KEY is not set」

代表你沒有在 Supabase Secrets 設定 OpenAI API Key，或部署後沒有重新啟動/重新部署 Function。

### 2. 顯示「無法連線到 AI 配對服務」

常見原因：

- Edge Function 沒有部署。
- `assets/js/config/ai.js` 沒有啟用。
- Function URL 不對。
- Supabase 專案暫停。
- 網路/CORS 被擋。

### 3. 雲端 AI 不準確怎麼辦？

AI 結果仍然需要管理員覆核。正式版可以把每次修正後的資料寫入 Supabase 字庫，逐步形成你自己的教材資料庫。

