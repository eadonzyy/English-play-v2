declare const Deno: { env: { get(key: string): string | undefined }, serve(handler: (req: Request) => Response | Promise<Response>): void };

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-ai-match-token',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json; charset=utf-8'
};

type MatchType = 'character' | 'radical';

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders });
}

function firstHan(value = '') {
  const match = [...String(value).trim()].find((ch) => /[\u3400-\u9fff]/u.test(ch));
  return match || String(value).trim().slice(0, 1);
}

function compactKnownRadicals(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value
    .slice(0, 120)
    .map((item) => {
      const r = item as Record<string, unknown>;
      return { key: String(r.key || ''), name: String(r.name || '') };
    })
    .filter((r) => r.key || r.name);
}

const characterSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['kind', 'char', 'radicalKey', 'structure', 'pinyin', 'zhuyin', 'jyutping', 'component', 'meaning', 'words', 'imageHint', 'confidence', 'note'],
  properties: {
    kind: { type: 'string', enum: ['character'] },
    char: { type: 'string' },
    radicalKey: { type: 'string' },
    structure: { type: 'string', enum: ['左右', '上下', '包圍', '半包圍', '獨體', '品字形', '左中右', '上中下'] },
    pinyin: { type: 'string' },
    zhuyin: { type: 'string' },
    jyutping: { type: 'string' },
    component: { type: 'string' },
    meaning: { type: 'string' },
    words: { type: 'array', minItems: 1, maxItems: 5, items: { type: 'string' } },
    imageHint: { type: 'string' },
    confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
    note: { type: 'string' }
  }
} as const;

const radicalSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['kind', 'key', 'name', 'title', 'emoji', 'meaning', 'story', 'origin', 'confidence', 'note'],
  properties: {
    kind: { type: 'string', enum: ['radical'] },
    key: { type: 'string' },
    name: { type: 'string' },
    title: { type: 'string' },
    emoji: { type: 'string' },
    meaning: { type: 'string' },
    story: { type: 'string' },
    origin: { type: 'array', minItems: 2, maxItems: 5, items: { type: 'string' } },
    confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
    note: { type: 'string' }
  }
} as const;

function buildMessages(type: MatchType, input: string, locale: string, context: Record<string, unknown>) {
  const local = context?.local || null;
  const knownRadicals = compactKnownRadicals(context?.knownRadicals);
  const system = [
    '你是小學中文識字教材資料編輯，負責為 6 至 12 歲學生整理漢字和部首資料。',
    '必須使用繁體中文，詞語和解釋要簡潔、準確、適合小學生。',
    '普通話拼音使用漢語拼音和聲調符號，例如 zào；粵拼使用 Jyutping 數字聲調，例如 zou3；注音使用繁體注音符號。',
    '部首請使用常見教育用部首；遇到部首變形時，請正規化成主部首，例如 氵=>水、扌=>手、訁=>言、艹=>艸、辶=>辵、王=>玉、礻=>示、衤=>衣。',
    '如果資料不確定，仍給出最合理的教材建議，但 confidence 設為 medium 或 low，並在 note 說明需要人工覆核。',
    '不要輸出 Markdown，不要加額外欄位。'
  ].join('\n');
  const user = type === 'character'
    ? {
        task: 'match_character',
        char: input,
        locale,
        currentLocalSuggestion: local,
        knownRadicals,
        outputRules: [
          'char 只填一個漢字。',
          'radicalKey 只填主部首字，例如 火、水、木、口、心。',
          'component 填除部首外的主要組字部件；獨體字可填空字串。',
          'meaning 一句話，避免過長。',
          'words 給 2 至 5 個常用繁體詞語。',
          'imageHint 給適合小學生配圖搜尋的短語。'
        ]
      }
    : {
        task: 'match_radical',
        radical: input,
        locale,
        currentLocalSuggestion: local,
        outputRules: [
          'key 只填主部首字。',
          'name 用「X部」格式。',
          'title 做成兒童學習地圖名稱，例如 火部光熱谷。',
          'origin 給圖像提示、古文字/形象提示、現代字或常見變形。',
          'story 用一句到兩句話說明字源或部首意義。'
        ]
      };
  return [
    { role: 'system', content: system },
    { role: 'user', content: JSON.stringify(user) }
  ];
}

function sanitizeSuggestion(type: MatchType, input: string, suggestion: Record<string, unknown>) {
  if (type === 'character') {
    return {
      kind: 'character',
      char: firstHan(String(suggestion.char || input)),
      radicalKey: firstHan(String(suggestion.radicalKey || '')),
      structure: String(suggestion.structure || '左右'),
      pinyin: String(suggestion.pinyin || ''),
      zhuyin: String(suggestion.zhuyin || ''),
      jyutping: String(suggestion.jyutping || ''),
      component: String(suggestion.component || ''),
      meaning: String(suggestion.meaning || ''),
      words: Array.isArray(suggestion.words) ? suggestion.words.map(String).filter(Boolean).slice(0, 5) : [`${firstHan(input)}字`],
      imageHint: String(suggestion.imageHint || suggestion.words?.[0] || firstHan(input)),
      confidence: ['high', 'medium', 'low'].includes(String(suggestion.confidence)) ? suggestion.confidence : 'medium',
      note: String(suggestion.note || '')
    };
  }
  return {
    kind: 'radical',
    key: firstHan(String(suggestion.key || input)),
    name: String(suggestion.name || `${firstHan(input)}部`),
    title: String(suggestion.title || `${firstHan(input)}部識字島`),
    emoji: String(suggestion.emoji || '🔤'),
    meaning: String(suggestion.meaning || ''),
    story: String(suggestion.story || ''),
    origin: Array.isArray(suggestion.origin) ? suggestion.origin.map(String).filter(Boolean).slice(0, 5) : [firstHan(input), firstHan(input)],
    confidence: ['high', 'medium', 'low'].includes(String(suggestion.confidence)) ? suggestion.confidence : 'medium',
    note: String(suggestion.note || '')
  };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ ok: false, error: 'Only POST is supported.' }, 405);

  const requiredToken = Deno.env.get('AI_MATCH_ADMIN_TOKEN')?.trim();
  if (requiredToken && req.headers.get('x-ai-match-token') !== requiredToken) {
    return json({ ok: false, error: 'AI match token is invalid.' }, 401);
  }

  const apiKey = Deno.env.get('OPENAI_API_KEY')?.trim();
  if (!apiKey) return json({ ok: false, error: 'OPENAI_API_KEY is not set in Supabase Edge Function secrets.' }, 500);

  const model = Deno.env.get('OPENAI_MODEL')?.trim() || 'gpt-4o-mini';
  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch (_) {
    return json({ ok: false, error: 'Invalid JSON body.' }, 400);
  }

  const type = payload.type === 'radical' ? 'radical' : payload.type === 'character' ? 'character' : null;
  const input = firstHan(String(payload.input || ''));
  if (!type || !input) return json({ ok: false, error: 'Missing type or input.' }, 400);

  const locale = String(payload.locale || 'zh-Hant');
  const context = (payload.context || {}) as Record<string, unknown>;
  const schema = type === 'character' ? characterSchema : radicalSchema;

  try {
    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model,
        temperature: 0.1,
        messages: buildMessages(type, input, locale, context),
        response_format: {
          type: 'json_schema',
          json_schema: {
            name: type === 'character' ? 'character_match' : 'radical_match',
            strict: true,
            schema
          }
        }
      })
    });

    const data = await openaiResponse.json();
    if (!openaiResponse.ok) {
      return json({ ok: false, error: data?.error?.message || `OpenAI HTTP ${openaiResponse.status}` }, 502);
    }

    const content = data?.choices?.[0]?.message?.content;
    if (!content) return json({ ok: false, error: 'OpenAI response did not contain content.' }, 502);
    const parsed = JSON.parse(content);
    const suggestion = sanitizeSuggestion(type, input, parsed);
    return json({ ok: true, provider: 'openai', model, type, suggestion });
  } catch (error) {
    return json({ ok: false, error: error instanceof Error ? error.message : String(error) }, 500);
  }
});
