// ГЕНЕРАТОР ФУРИГАНЫ
//
// Настоящий генератор фуриганы (как на kanjikana.com) использует
// морфологический анализатор японского языка (например, kuromoji.js
// с словарём IPADIC), который разбивает текст на слова и подбирает
// ПРАВИЛЬНОЕ чтение с учётом контекста — например, 今日 → きょう,
// а не こん+び по отдельным иероглифам.
//
// В этом MVP используется упрощённый, но рабочий вариант:
// чтение подставляется ПОЗНАКОВО из нашей базы kanji-nX.js (первое кун-чтение,
// а если его нет — первое он-чтение). Это не всегда даёт грамматически верное
// чтение для многозначных слов, но отлично работает для текстов, состоящих
// из кандзи, которые уже есть в вашей базе.
//
// Как повысить точность позже:
//   1. Добавьте в проект kuromoji.js + словарь (~15 МБ, https://github.com/takuyaa/kuromoji.js)
//   2. Замените функцию addFurigana() на вызов tokenizer.tokenize(text)
//      и берите reading прямо из результата токенизации.

import { findByChar } from './data/index.js';

const KANA_RE = /[\u3040-\u309F\u30A0-\u30FF]/;

function firstReading(entry) {
  if (entry.kun.length) return stripOkurigana(entry.kun[0]);
  if (entry.on.length) return katakanaToHiragana(entry.on[0]);
  return null;
}

function stripOkurigana(reading) {
  // 'たか(い)' → 'たか'
  return reading.split('(')[0].split('.')[0];
}

function katakanaToHiragana(str) {
  return str.replace(/[\u30A1-\u30F6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
}

export function addFurigana(text) {
  let html = '';
  let unknown = [];
  for (const ch of text) {
    if (KANA_RE.test(ch) || !/[\u4E00-\u9FFF]/.test(ch)) {
      html += ch;
      continue;
    }
    const entry = findByChar(ch);
    if (entry) {
      const reading = firstReading(entry);
      html += reading ? `<ruby>${ch}<rt>${reading}</rt></ruby>` : ch;
    } else {
      html += `<ruby>${ch}<rt>?</rt></ruby>`;
      unknown.push(ch);
    }
  }
  return { html, unknown: [...new Set(unknown)] };
}
