// Единая точка входа для данных приложения.
// Все списки (JLPT, темы, радикалы, «все кандзи») — это ПРОИЗВОДНЫЕ
// от одного общего массива ALL_KANJI. Поэтому чтобы добавить новый кандзи
// в любой раздел приложения, достаточно один раз дописать объект
// в соответствующий kanji-nX.js файл — все списки обновятся сами.

import { KANJI_N5 } from './kanji-n5.js';
import { KANJI_N4 } from './kanji-n4.js';
import { KANJI_N3 } from './kanji-n3.js';
import { KANJI_N2 } from './kanji-n2.js';
import { KANJI_N1 } from './kanji-n1.js';
import { HIRAGANA, KATAKANA } from './kana.js';

export const ALL_KANJI = [...KANJI_N5, ...KANJI_N4, ...KANJI_N3, ...KANJI_N2, ...KANJI_N1];

export const THEME_LABELS = {
  'numbers': 'Числа',
  'animals': 'Животные',
  'nature-and-landscape': 'Природа и ландшафты',
  'people-and-society': 'Люди и общество',
  'body': 'Тело',
  'emotions-and-feelings': 'Эмоции и чувства',
};

export function byJlpt(level) {
  return ALL_KANJI.filter(k => k.jlpt === Number(level));
}

export function byTheme(theme) {
  return ALL_KANJI.filter(k => k.theme === theme);
}

export function byRadical(radical) {
  return ALL_KANJI.filter(k => k.radical === radical);
}

export function findByChar(char) {
  return ALL_KANJI.find(k => k.char === char) || null;
}

export function allThemesWithCounts() {
  const counts = {};
  ALL_KANJI.forEach(k => { if (k.theme) counts[k.theme] = (counts[k.theme] || 0) + 1; });
  return Object.keys(counts).map(key => ({ key, label: THEME_LABELS[key] || key, count: counts[key] }));
}

export function allRadicalsWithCounts() {
  const counts = {};
  ALL_KANJI.forEach(k => { if (k.radical) counts[k.radical] = (counts[k.radical] || 0) + 1; });
  return Object.keys(counts)
    .map(key => ({ key, count: counts[key] }))
    .sort((a, b) => a.key.localeCompare(b.key, 'ja'));
}

export function jlptCounts() {
  const out = {};
  for (let lvl = 5; lvl >= 1; lvl--) out[lvl] = byJlpt(lvl).length;
  return out;
}

// Поиск по символу, чтению (кун/он) или значению (RU) — используется в шапке приложения
export function searchKanji(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return ALL_KANJI.filter(k => {
    if (k.char === q) return true;
    if (k.meaning.toLowerCase().includes(q)) return true;
    if (k.kun.some(r => r.toLowerCase().includes(q))) return true;
    if (k.on.some(r => r.toLowerCase().includes(q))) return true;
    return false;
  }).slice(0, 30);
}

export { HIRAGANA, KATAKANA };
