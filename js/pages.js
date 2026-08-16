import {
  ALL_KANJI, THEME_LABELS, byJlpt, byTheme, byRadical, findByChar,
  allThemesWithCounts, allRadicalsWithCounts, jlptCounts, HIRAGANA, KATAKANA,
} from './data/index.js';
import { translate } from './translator.js';
import { addFurigana } from './furigana.js';

const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

/* ---------------------------------------------------------- Главная ---- */
export function renderHome() {
  const counts = jlptCounts();
  const themes = allThemesWithCounts().slice(0, 4);
  return `
    <div class="hero">
      <span class="hero-pattern" aria-hidden="true"></span>
      <span class="hero-kicker">日本語 · 学習</span>
      <h1>Учите кандзи проще</h1>
      <p>Списки иероглифов, кана, переводчик и генератор фуриганы — прямо в Telegram.</p>
    </div>

    <div class="section-title">Списки кандзи по JLPT</div>
    <div class="tile-grid">
      ${[5,4,3,2,1].map(l => `
        <div class="tile" data-nav="#/kanji/jlpt/${l}">
          <div class="tile-jp">N${l}</div>
          <div class="tile-label">JLPT N${l}</div>
          <div class="tile-count">${counts[l]} кандзи</div>
        </div>`).join('')}
      <div class="tile" data-nav="#/kanji/all">
        <div class="tile-jp">全</div>
        <div class="tile-label">Все кандзи</div>
        <div class="tile-count">${ALL_KANJI.length} в базе</div>
      </div>
    </div>

    <div class="section-title">Кандзи по теме</div>
    <div class="tile-grid">
      ${themes.map(t => `
        <div class="tile" data-nav="#/kanji/theme/${t.key}">
          <div class="tile-label">${esc(t.label)}</div>
          <div class="tile-count">${t.count} кандзи</div>
        </div>`).join('')}
    </div>

    <div class="section-title">Кана</div>
    <div class="tile-grid">
      <div class="tile" data-nav="#/kana/hiragana">
        <div class="tile-jp">あ</div>
        <div class="tile-label">Хирагана</div>
        <div class="tile-count">104 знака</div>
      </div>
      <div class="tile" data-nav="#/kana/katakana">
        <div class="tile-jp">ア</div>
        <div class="tile-label">Катакана</div>
        <div class="tile-count">104 знака</div>
      </div>
    </div>

    <div class="section-title">Карточки для повторения</div>
    <div class="tile-grid">
      ${[5,4,3,2,1].map(l => `
        <div class="tile" data-nav="#/cards/jlpt/${l}">
          <div class="tile-jp">N${l}</div>
          <div class="tile-label">Карточки N${l}</div>
          <div class="tile-count">${counts[l]} кандзи</div>
        </div>`).join('')}
    </div>
  `;
}

/* ----------------------------------------------------------- Кандзи ---- */
export function renderKanjiHub() {
  const counts = jlptCounts();
  const themes = allThemesWithCounts();
  const radicals = allRadicalsWithCounts();
  return `
    <div class="section-title">По уровню JLPT</div>
    ${[5,4,3,2,1].map(l => `
      <div class="list-row" data-nav="#/kanji/jlpt/${l}">
        <div><div class="lr-label">JLPT N${l}</div><div class="lr-sub">${counts[l]} кандзи</div></div>
        <span class="chev">›</span>
      </div>`).join('')}

    <div class="list-row" data-nav="#/kanji/all">
      <div><div class="lr-label">Все кандзи</div><div class="lr-sub">${ALL_KANJI.length} в базе</div></div>
      <span class="chev">›</span>
    </div>

    <div class="section-title">По теме</div>
    ${themes.map(t => `
      <div class="list-row" data-nav="#/kanji/theme/${t.key}">
        <div><div class="lr-label">${esc(t.label)}</div><div class="lr-sub">${t.count} кандзи</div></div>
        <span class="chev">›</span>
      </div>`).join('') || emptyRow('Темы появятся по мере наполнения базы')}

    <div class="section-title">По радикалу</div>
    <div class="kanji-grid">
      ${radicals.map(r => `
        <div class="kanji-cell" data-nav="#/kanji/radical/${encodeURIComponent(r.key)}">
          <div class="ch">${r.key}</div><div class="mn">${r.count}</div>
        </div>`).join('')}
    </div>
  `;
}

function emptyRow(text) {
  return `<div class="tool-hint" style="margin:6px 0 16px;">${esc(text)}</div>`;
}

export function renderKanjiList(mode, key) {
  let list, title;
  if (mode === 'jlpt') { list = byJlpt(key); title = `JLPT N${key}`; }
  else if (mode === 'theme') { list = byTheme(key); title = THEME_LABELS[key] || key; }
  else if (mode === 'radical') { list = byRadical(key); title = `Радикал ${key}`; }
  else { list = ALL_KANJI; title = 'Все кандзи'; }

  const tabs = mode === 'jlpt' ? `
    <div class="pill-tabs">
      ${[5,4,3,2,1].map(l => `<button class="pill ${Number(key)===l?'active':''}" data-nav="#/kanji/jlpt/${l}">N${l}</button>`).join('')}
    </div>` : '';

  const cardsHref = `#/cards/${mode}/${key !== undefined ? encodeURIComponent(key) : ''}`;

  return `
    <div class="crumbs"><a data-nav="#/kanji">Кандзи</a> / ${esc(title)}</div>
    ${tabs}
    ${list.length ? `
      <button class="btn-cards" data-nav="${cardsHref}">
        <span style="font-family:var(--font-jp)">🗂</span> Учить карточками
      </button>
      <div class="kanji-grid">
      ${list.map(k => `
        <div class="kanji-cell" data-nav="#/kanji/char/${encodeURIComponent(k.char)}">
          <div class="ch">${k.char}</div><div class="mn">${esc(k.meaning)}</div>
        </div>`).join('')}
    </div>` : `
      <div class="empty-state">
        <div class="es-jp">空</div>
        <p>Здесь пока пусто — данные для этого раздела ещё не добавлены.<br>Смотрите README.md, как дополнить базу.</p>
      </div>`}
  `;
}

export function renderKanjiDetail(char) {
  const k = findByChar(char);
  if (!k) return `<div class="empty-state"><div class="es-jp">?</div><p>Кандзи «${esc(char)}» не найден в базе.</p></div>`;

  const sameLevel = byJlpt(k.jlpt);
  const idx = sameLevel.findIndex(x => x.char === k.char);
  const prev = idx > 0 ? sameLevel[idx - 1] : null;
  const next = idx >= 0 && idx < sameLevel.length - 1 ? sameLevel[idx + 1] : null;

  return `
    <div class="crumbs"><a data-nav="#/kanji">Кандзи</a> / ${esc(k.char)}</div>
    <div class="kanji-nav">
      <button data-nav="${prev ? `#/kanji/char/${encodeURIComponent(prev.char)}` : ''}" ${prev ? '' : 'disabled'}>‹</button>
      <span style="font-size:12px;color:var(--ink-faint)">JLPT N${k.jlpt}</span>
      <button data-nav="${next ? `#/kanji/char/${encodeURIComponent(next.char)}` : ''}" ${next ? '' : 'disabled'}>›</button>
    </div>
    <div class="hanko-seal">${k.char}</div>
    <div class="kanji-strokes">${k.strokes} ${strokeWord(k.strokes)}</div>
    <div class="kanji-meaning">${esc(k.meaning)}</div>

    <button class="stroke-order-btn" data-action="stroke-order" data-value="${encodeURIComponent(k.char)}">
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
      Посмотреть порядок черт
    </button>

    <div class="reading-row">
      <div class="reading-card kun"><div class="rc-label">Кун</div><div class="rc-value">${k.kun.length ? esc(k.kun.join('、')) : '—'}</div></div>
      <div class="reading-card on"><div class="rc-label">Он</div><div class="rc-value">${k.on.length ? esc(k.on.join('、')) : '—'}</div></div>
    </div>

    <div class="tag-row">
      <span class="tag" data-nav="#/kanji/jlpt/${k.jlpt}">JLPT N${k.jlpt}</span>
      ${k.theme ? `<span class="tag" data-nav="#/kanji/theme/${k.theme}">${esc(THEME_LABELS[k.theme] || k.theme)}</span>` : ''}
      ${k.radical ? `<span class="tag" data-nav="#/kanji/radical/${encodeURIComponent(k.radical)}">Радикал ${k.radical}</span>` : ''}
    </div>

    <div class="section-title">Частые слова</div>
    ${k.words.length ? k.words.map(w => `
      <div class="word-item">
        <div><div class="wi-jp">${esc(w.kanji)}</div><div class="wi-reading">${esc(w.reading)}</div></div>
        <div class="wi-mean">${esc(w.meaning)}</div>
      </div>`).join('') : emptyRow('Примеры слов ещё не добавлены')}
  `;
}

function strokeWord(n) {
  const mod100 = n % 100, mod10 = n % 10;
  if (mod100 >= 11 && mod100 <= 14) return 'черт';
  if (mod10 === 1) return 'черта';
  if (mod10 >= 2 && mod10 <= 4) return 'черты';
  return 'черт';
}

/* ------------------------------------------------------------- Кана ---- */
const kanaState = { script: 'hiragana', group: 'base', flipped: false };

export function renderKana(script) {
  kanaState.script = script;
  const source = script === 'hiragana' ? HIRAGANA : KATAKANA;
  const groups = [
    ['base', 'Основные'], ['dakuten', 'Дакутэн'], ['handakuten', 'Хандакутэн'], ['yoon', 'Ёон'],
  ];
  const items = source.filter(k => k.group === kanaState.group);

  return `
    <div class="kana-tabs">
      <button class="${script==='hiragana'?'active':''}" data-nav="#/kana/hiragana">ひらがな</button>
      <button class="${script==='katakana'?'active':''}" data-nav="#/kana/katakana">カタカナ</button>
    </div>
    <div class="pill-tabs">
      ${groups.map(([g,l]) => `<button class="pill ${kanaState.group===g?'active':''}" data-action="kana-group" data-value="${g}">${l}</button>`).join('')}
      <button class="pill" data-action="kana-flip">${kanaState.flipped ? 'Показать кану' : 'Скрыть кану'}</button>
    </div>
    <div class="kana-grid">
      ${items.map(k => `
        <div class="kana-cell ${kanaState.flipped ? 'flipped' : ''}">
          <div class="kc-char">${k.kana}</div>
          <div class="kc-romaji">${k.romaji}</div>
        </div>`).join('')}
    </div>
  `;
}

export function kanaAction(action, value) {
  if (action === 'kana-group') kanaState.group = value;
  if (action === 'kana-flip') kanaState.flipped = !kanaState.flipped;
  return renderKana(kanaState.script);
}

/* --------------------------------------------------------- Инструменты */
export function renderToolsHub() {
  return `
    <div class="tile-grid">
      <div class="tile" data-nav="#/tools/translator">
        <div class="tile-jp">訳</div>
        <div class="tile-label">Переводчик</div>
        <div class="tile-count">RU ⇄ JA</div>
      </div>
      <div class="tile" data-nav="#/tools/furigana">
        <div class="tile-jp">振</div>
        <div class="tile-label">Фуригана</div>
        <div class="tile-count">Чтения над кандзи</div>
      </div>
    </div>
  `;
}

const trState = { src: 'ru', tgt: 'ja', input: '', output: '', loading: false, error: null };

export function renderTranslator() {
  const srcLabel = trState.src === 'ru' ? 'Русский' : '日本語';
  const tgtLabel = trState.tgt === 'ru' ? 'Русский' : '日本語';
  return `
    <div class="crumbs"><a data-nav="#/tools">Инструменты</a> / Переводчик</div>
    <div class="tool-card">
      <div class="lang-switch">
        <span class="lang-tag">${srcLabel}</span>
        <button data-action="tr-swap" aria-label="Поменять языки местами">⇄</button>
        <span class="lang-tag">${tgtLabel}</span>
      </div>
      <textarea class="tool-textarea" data-action="tr-input" placeholder="Введите текст…">${esc(trState.input)}</textarea>
      <button class="btn-primary" data-action="tr-go" ${trState.loading ? 'disabled' : ''}>
        ${trState.loading ? '<span class="spinner"></span>Перевожу…' : 'Перевести'}
      </button>
      <div class="tool-output" style="margin-top:14px;">
        ${trState.error ? `<span style="color:var(--hanko)">Не удалось перевести. Проверьте подключение к интернету и попробуйте ещё раз.</span>` : esc(trState.output) || '<span style="color:var(--ink-faint)">Перевод появится здесь</span>'}
      </div>
    </div>
    <p class="tool-hint">Черновой перевод через открытый сервис — для важных текстов проверяйте по словарю. Подробности и как подключить платный API — см. translator.js.</p>
  `;
}

export async function translatorAction(action, value, rerender) {
  if (action === 'tr-swap') { [trState.src, trState.tgt] = [trState.tgt, trState.src]; [trState.input, trState.output] = [trState.output, trState.input]; rerender(); return; }
  if (action === 'tr-input') { trState.input = value; return; }
  if (action === 'tr-go') {
    if (!trState.input.trim()) return;
    trState.loading = true; trState.error = null; rerender();
    try {
      trState.output = await translate(trState.input, trState.src, trState.tgt);
    } catch (e) {
      trState.error = true;
    }
    trState.loading = false; rerender();
  }
}

const fgState = { input: '', html: '', unknown: [] };

export function renderFurigana() {
  return `
    <div class="crumbs"><a data-nav="#/tools">Инструменты</a> / Фуригана</div>
    <div class="tool-card">
      <div class="tool-label">Японский текст</div>
      <textarea class="tool-textarea" data-action="fg-input" placeholder="日本語を入力してください">${esc(fgState.input)}</textarea>
      <button class="btn-primary" data-action="fg-go">Добавить фуригану</button>
      <div class="tool-output" style="margin-top:14px;">${fgState.html || '<span style="color:var(--ink-faint)">Результат появится здесь</span>'}</div>
      ${fgState.unknown.length ? `<p class="tool-hint">Чтение неизвестно для: ${fgState.unknown.join('　')} — этих кандзи пока нет в базе (отмечены «?»).</p>` : ''}
    </div>
    <p class="tool-hint">MVP-версия читает базу kanji-nX.js посимвольно. Для точных чтений составных слов подключите морфологический анализатор — см. комментарий в js/furigana.js.</p>
  `;
}

export function furiganaAction(action, value, rerender) {
  if (action === 'fg-input') { fgState.input = value; return; }
  if (action === 'fg-go') {
    const { html, unknown } = addFurigana(fgState.input);
    fgState.html = html || '<span style="color:var(--ink-faint)">Введите текст с кандзи</span>';
    fgState.unknown = unknown;
    rerender();
  }
}

/* ------------------------------------------------------------ Карточки */
// Режим повторения: показывает кандзи одной карточкой, по нажатию —
// переворачивает и открывает чтения + значение. Состояние (позиция,
// порядок, перевёрнута ли карточка) хранится тут же и переиспользуется,
// пока пользователь не сменит набор (уровень/тему/радикал).

const cardsState = { mode: null, key: null, list: [], order: [], pos: 0, flipped: false, known: new Set() };

function buildCardList(mode, key) {
  if (mode === 'jlpt') return byJlpt(key);
  if (mode === 'theme') return byTheme(key);
  if (mode === 'radical') return byRadical(key);
  return ALL_KANJI;
}

function shuffledIndices(n) {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function cardsTitle(mode, key) {
  if (mode === 'jlpt') return `JLPT N${key}`;
  if (mode === 'theme') return THEME_LABELS[key] || key;
  if (mode === 'radical') return `Радикал ${key}`;
  return 'Все кандзи';
}

export function renderCards(mode, key) {
  const isSameSet = cardsState.mode === mode && cardsState.key === key;
  if (!isSameSet) {
    cardsState.mode = mode;
    cardsState.key = key;
    cardsState.list = buildCardList(mode, key);
    cardsState.order = shuffledIndices(cardsState.list.length);
    cardsState.pos = 0;
    cardsState.flipped = false;
    cardsState.known = new Set();
  }

  const title = cardsTitle(mode, key);
  if (!cardsState.list.length) {
    return `
      <div class="crumbs"><a data-nav="#/kanji">Кандзи</a> / Карточки</div>
      <div class="empty-state"><div class="es-jp">空</div><p>Здесь пока нет кандзи для карточек.</p></div>`;
  }

  const total = cardsState.list.length;
  const idx = cardsState.order[cardsState.pos];
  const k = cardsState.list[idx];
  const readings = k.kun.concat(k.on).join('、') || '—';
  const learnedCount = cardsState.known.size;

  return `
    <div class="crumbs"><a data-nav="#/kanji">Кандзи</a> / Карточки · ${esc(title)}</div>
    <div class="cards-progress">
      <span>${cardsState.pos + 1} / ${total}</span>
      ${learnedCount ? `<span class="cards-known">· выучено ${learnedCount}</span>` : ''}
    </div>
    <div class="flashcard ${cardsState.flipped ? 'flipped' : ''}" data-action="card-flip">
      <div class="flashcard-inner">
        <div class="flashcard-face flashcard-front">
          <div class="fc-ch">${k.char}</div>
          <div class="fc-hint">Нажмите, чтобы увидеть ответ</div>
        </div>
        <div class="flashcard-face flashcard-back">
          <div class="fc-ch fc-ch-small">${k.char}</div>
          <div class="fc-reading">${esc(readings)}</div>
          <div class="fc-meaning">${esc(k.meaning)}</div>
        </div>
      </div>
    </div>
    <div class="cards-controls">
      <button class="cards-btn" data-action="card-prev" aria-label="Предыдущая карточка">‹</button>
      <button class="cards-btn cards-btn-know ${cardsState.known.has(idx) ? 'active' : ''}" data-action="card-know" aria-label="Отметить как выученное">✓</button>
      <button class="cards-btn" data-action="card-shuffle" aria-label="Перемешать">⤮</button>
      <button class="cards-btn primary" data-action="card-next" aria-label="Следующая карточка">›</button>
    </div>
  `;
}

export function cardsAction(action) {
  const total = cardsState.list.length;
  if (!total) return renderCards(cardsState.mode, cardsState.key);
  const idx = cardsState.order[cardsState.pos];

  if (action === 'card-flip') cardsState.flipped = !cardsState.flipped;
  else if (action === 'card-next') { cardsState.pos = (cardsState.pos + 1) % total; cardsState.flipped = false; }
  else if (action === 'card-prev') { cardsState.pos = (cardsState.pos - 1 + total) % total; cardsState.flipped = false; }
  else if (action === 'card-shuffle') { cardsState.order = shuffledIndices(total); cardsState.pos = 0; cardsState.flipped = false; }
  else if (action === 'card-know') {
    if (cardsState.known.has(idx)) cardsState.known.delete(idx);
    else cardsState.known.add(idx);
  }
  return renderCards(cardsState.mode, cardsState.key);
}
