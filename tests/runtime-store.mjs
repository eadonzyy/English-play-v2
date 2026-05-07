import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const store = new Map();
global.localStorage = {
  getItem: key => store.has(key) ? store.get(key) : null,
  setItem: (key, value) => store.set(key, String(value)),
  removeItem: key => store.delete(key)
};
global.window = { dispatchEvent() {} };
global.CustomEvent = class CustomEvent { constructor(type, init = {}) { this.type = type; this.detail = init.detail; } };

const oldDb = {
  version: 2,
  radicals: [{ id: 'fire_user', key: '火', name: '火部', title: '火字部', emoji: '🔥', meaning: '火' }],
  characters: [{ id: 'c_old_zao', char: '灶', radicalId: 'fire_user', structure: '獨體', pinyin: '', jyutping: '', component: '', meaning: '與「灶部」相關的漢字。', words: ['灶字'], imageHint: '灶字' }],
  users: [], classes: [], progress: [], wrongs: [], assignments: [], customQuestions: [], media: []
};
localStorage.setItem('zixue_db_v2', JSON.stringify(oldDb));
const { Store } = await import(pathToFileURL(path.join(root, 'assets/js/core/store.js')));
const db = Store.init();
const zao = db.characters.find(c => c.char === '灶');
const fire = db.radicals.find(r => r.id === zao.radicalId);
if (!zao || !fire || fire.key !== '火' || zao.structure !== '左右' || zao.pinyin !== 'zào' || zao.jyutping !== 'zou3' || zao.component !== '土' || !zao.words.includes('爐灶')) {
  console.error({ zao, fire });
  throw new Error('Runtime store migration failed for 灶.');
}
console.log('Runtime store migration test passed.');
