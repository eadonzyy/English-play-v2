import { SEED } from '../data/seed.js';
import { CloudSync } from './cloudSync.js';

const DB_KEY = 'zixue_db_v2';
const AUTH_KEY = 'zixue_current_user';
const SCHEMA_VERSION = 3;
const PATCH_VERSION = '20260507-cloud-sync-v24';

const FIRE_RADICAL = {
  id: 'rad_fire_auto',
  key: '火',
  name: '火部',
  title: '火部光熱谷',
  emoji: '🔥',
  meaning: '多與火焰、光、熱、燃燒或煮食有關。',
  story: '「火」像火苗向上燃燒的樣子。',
  origin: ['🔥', '火', '火', '灬'],
  createdAt: '2026-05-07'
};

const KNOWN_CHAR_PATCHES = {
  灶: { radicalKey: '火', structure: '左右', pinyin: 'zào', jyutping: 'zou3', component: '土', meaning: '用來生火煮飯的爐具或地方。', words: ['爐灶', '灶台', '灶火'], imageHint: '爐灶' },
  炒: { radicalKey: '火', structure: '左右', pinyin: 'chǎo', jyutping: 'caau2', component: '少', meaning: '把食物放在鍋裡加熱翻動。', words: ['炒菜', '炒飯'], imageHint: '炒菜' },
  炊: { radicalKey: '火', structure: '左右', pinyin: 'chuī', jyutping: 'ceoi1', component: '欠', meaning: '煮飯或燒火做飯。', words: ['炊煙', '炊具'], imageHint: '炊煙' },
  炸: { radicalKey: '火', structure: '左右', pinyin: 'zhà', jyutping: 'zaa3', component: '乍', meaning: '用熱油或火力使食物變熟，也可表示爆開。', words: ['油炸', '炸魚'], imageHint: '炸魚' },
  炎: { radicalKey: '火', structure: '上下', pinyin: 'yán', jyutping: 'jim4', component: '火', meaning: '很熱，兩個火表示火勢旺。', words: ['炎熱', '發炎'], imageHint: '火很旺' },
  煙: { radicalKey: '火', structure: '左右', pinyin: 'yān', jyutping: 'jin1', component: '垔', meaning: '物品燃燒時冒出的氣體。', words: ['煙火', '煙霧', '炊煙'], imageHint: '煙霧' },
  煤: { radicalKey: '火', structure: '左右', pinyin: 'méi', jyutping: 'mui4', component: '某', meaning: '可以燃燒取熱的黑色礦物。', words: ['煤炭', '煤氣'], imageHint: '煤炭' },
  烤: { radicalKey: '火', structure: '左右', pinyin: 'kǎo', jyutping: 'haau1', component: '考', meaning: '用火或高溫把食物弄熟。', words: ['烤肉', '燒烤'], imageHint: '燒烤' },
  燒: { radicalKey: '火', structure: '左右', pinyin: 'shāo', jyutping: 'siu1', component: '堯', meaning: '使東西著火或用火加熱。', words: ['燒火', '燒烤', '發燒'], imageHint: '火燒' },
  熱: { radicalKey: '火', structure: '上下', pinyin: 'rè', jyutping: 'jit6', component: '埶', meaning: '溫度高。', words: ['熱水', '炎熱', '熱天'], imageHint: '熱天' },
  燈: { radicalKey: '火', structure: '左右', pinyin: 'dēng', jyutping: 'dang1', component: '登', meaning: '照明工具。', words: ['電燈', '燈光'], imageHint: '燈光' },
  煮: { radicalKey: '火', structure: '上下', pinyin: 'zhǔ', jyutping: 'zyu2', component: '者', meaning: '把食物放在水或湯裡加熱弄熟。', words: ['煮飯', '煮菜'], imageHint: '煮飯' },
  照: { radicalKey: '火', structure: '上下', pinyin: 'zhào', jyutping: 'ziu3', component: '昭', meaning: '光線照射，也可表示拍照或照顧。', words: ['照明', '照相', '照顧'], imageHint: '照明' },
  熟: { radicalKey: '火', structure: '上下', pinyin: 'shú', jyutping: 'suk6', component: '孰', meaning: '食物煮好，也表示熟悉。', words: ['熟飯', '成熟', '熟悉'], imageHint: '熟食' }
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function ensureArray(value) {
  return Array.isArray(value) ? value : [];
}

function findOrCreateFireRadical(db) {
  db.radicals = ensureArray(db.radicals);
  let radical = db.radicals.find(r => r.key === '火');
  if (!radical) {
    radical = { ...FIRE_RADICAL };
    db.radicals.push(radical);
  } else {
    Object.assign(radical, {
      name: radical.name || FIRE_RADICAL.name,
      title: radical.title || FIRE_RADICAL.title,
      emoji: radical.emoji || FIRE_RADICAL.emoji,
      meaning: radical.meaning || FIRE_RADICAL.meaning,
      story: radical.story || FIRE_RADICAL.story,
      origin: radical.origin?.length ? radical.origin : FIRE_RADICAL.origin
    });
  }
  return radical;
}

function applyKnownCharacterPatches(db) {
  db.characters = ensureArray(db.characters);
  const fireRadical = findOrCreateFireRadical(db);
  for (const item of db.characters) {
    const patch = KNOWN_CHAR_PATCHES[item.char];
    if (!patch) continue;
    const radical = patch.radicalKey === '火' ? fireRadical : db.radicals.find(r => r.key === patch.radicalKey);
    Object.assign(item, {
      radicalId: radical?.id || item.radicalId,
      structure: patch.structure,
      pinyin: patch.pinyin,
      jyutping: patch.jyutping,
      component: patch.component,
      meaning: patch.meaning,
      words: [...patch.words],
      imageHint: patch.imageHint,
      updatedAt: new Date().toISOString().slice(0, 10)
    });
  }
}

function migrate(db) {
  const next = { ...clone(SEED), ...db };
  next.radicals = ensureArray(next.radicals);
  next.characters = ensureArray(next.characters);
  next.meta = { ...(next.meta || {}) };

  // Important: old test data lives in localStorage. This patch updates it automatically
  // after the user uploads the new GitHub Pages files, without asking them to reset all data.
  if (next.meta.patchVersion !== PATCH_VERSION) {
    findOrCreateFireRadical(next);
    applyKnownCharacterPatches(next);
    next.meta.patchVersion = PATCH_VERSION;
  }

  next.version = SCHEMA_VERSION;
  return next;
}

function withDefaults(db) {
  return migrate(db || {});
}

let readyPromise = null;
let pushTimer = null;

function scheduleCloudPush(db) {
  const cfg = CloudSync.getConfig();
  if (!CloudSync.isConfigured(cfg) || !cfg.syncOnChange) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    CloudSync.push(clone(db)).catch(error => {
      console.warn('雲端同步失敗。', error);
      window.dispatchEvent(new CustomEvent('cloud:changed', { detail: { ok: false, mode: 'error', message: `雲端同步失敗：${error.message}` } }));
    });
  }, 350);
}

export const Store = {
  init() {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) {
      const seeded = migrate(clone(SEED));
      localStorage.setItem(DB_KEY, JSON.stringify(seeded));
      return clone(seeded);
    }
    try {
      const parsed = JSON.parse(raw);
      const merged = withDefaults(parsed);
      localStorage.setItem(DB_KEY, JSON.stringify(merged));
      return clone(merged);
    } catch (error) {
      console.warn('資料庫損壞，已重置。', error);
      const seeded = migrate(clone(SEED));
      localStorage.setItem(DB_KEY, JSON.stringify(seeded));
      return clone(seeded);
    }
  },
  async ready() {
    if (readyPromise) return readyPromise;
    readyPromise = (async () => {
      const local = Store.init();
      const cfg = CloudSync.getConfig();
      if (!CloudSync.isConfigured(cfg) || !cfg.syncOnLoad) return local;
      try {
        const remote = await CloudSync.pull();
        if (remote) {
          const merged = migrate(remote);
          localStorage.setItem(DB_KEY, JSON.stringify(merged));
          return clone(merged);
        }
        await CloudSync.push(local);
        return local;
      } catch (error) {
        console.warn('雲端讀取失敗，已改用本機快取。', error);
        window.dispatchEvent(new CustomEvent('cloud:changed', { detail: { ok: false, mode: 'error', message: `雲端讀取失敗，已改用本機資料：${error.message}` } }));
        return local;
      }
    })();
    return readyPromise;
  },
  get() {
    return Store.init();
  },
  set(db) {
    const next = migrate(db);
    localStorage.setItem(DB_KEY, JSON.stringify(next));
    scheduleCloudPush(next);
    window.dispatchEvent(new CustomEvent('db:changed'));
  },
  mutate(fn) {
    const db = Store.get();
    fn(db);
    Store.set(db);
    return db;
  },
  async pullCloudNow() {
    if (!CloudSync.isConfigured()) throw new Error('尚未啟用雲端同步，請先設定 assets/js/config/cloud.js。');
    const remote = await CloudSync.pull();
    if (remote) {
      const merged = migrate(remote);
      localStorage.setItem(DB_KEY, JSON.stringify(merged));
      window.dispatchEvent(new CustomEvent('db:changed'));
      return clone(merged);
    }
    return null;
  },
  async pushCloudNow() {
    if (!CloudSync.isConfigured()) throw new Error('尚未啟用雲端同步，請先設定 assets/js/config/cloud.js。');
    const db = Store.get();
    await CloudSync.push(db);
    return db;
  },
  cloudStatus() {
    return CloudSync.status();
  },
  reset() {
    const seeded = migrate(clone(SEED));
    localStorage.setItem(DB_KEY, JSON.stringify(seeded));
    localStorage.removeItem(AUTH_KEY);
    scheduleCloudPush(seeded);
  },
  getAuthKey() {
    return AUTH_KEY;
  },
  uid(prefix = 'id') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }
};
