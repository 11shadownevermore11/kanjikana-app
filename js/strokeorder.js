// ПОРЯДОК НАПИСАНИЯ ЧЕРТ (stroke order)
//
// Используем открытую базу SVG-контуров черт проекта KanjiVG
// (https://kanjivg.tagaini.net, лицензия CC BY-SA 3.0). Каждый файл
// назван по unicode-кодпоинту иероглифа (5 hex-цифр) и содержит
// КОНТУРЫ (не заливки!) черт в том порядке, в котором их положено
// писать — это тонкие линии со скруглёнными концами, а не фигуры,
// поэтому рисуем их через stroke, а не через fill (иначе получаются
// «жирные кляксы» — путь не образует замкнутый контур для заливки).
//
// Мы забираем сырой SVG с CDN, показываем силуэт иероглифа фоном
// (полупрозрачным — как ориентир) и поверх него по очереди
// «дорисовываем» черты анимацией stroke-dasharray: уже написанные —
// тёмным, текущая — красным, с эффектом рисования от начала до конца.
//
// Работает только при наличии интернета (грузим SVG с CDN);
// если для символа нет данных или сеть недоступна — показываем
// понятное сообщение вместо анимации.

const CDN = 'https://cdn.jsdelivr.net/gh/KanjiVG/kanjivg/kanji/';
const cache = new Map();

function toKvgCode(char) {
  return char.codePointAt(0).toString(16).padStart(5, '0');
}

function loadSvg(char) {
  const code = toKvgCode(char);
  if (cache.has(code)) return cache.get(code);
  const promise = fetch(CDN + code + '.svg')
    .then(res => { if (!res.ok) throw new Error('not_found'); return res.text(); })
    .catch(() => null);
  cache.set(code, promise);
  return promise;
}

function extractStrokePaths(svgText) {
  const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
  // Порядок узлов <path> в файле KanjiVG соответствует порядку написания черт.
  return Array.from(doc.querySelectorAll('path')).map(p => p.getAttribute('d')).filter(Boolean);
}

const SVG_NS = 'http://www.w3.org/2000/svg';

function makeStrokePath(d) {
  const el = document.createElementNS(SVG_NS, 'path');
  el.setAttribute('d', d);
  return el;
}

let modalEl = null;
let keydownBound = null;
const state = { paths: [], idx: 0, timer: null, strokesEl: null };

function stopTimer() {
  if (state.timer) { clearTimeout(state.timer); state.timer = null; }
}

export function closeStrokeOrder() {
  stopTimer();
  state.paths = [];
  state.idx = 0;
  state.strokesEl = null;
  if (modalEl) { modalEl.remove(); modalEl = null; }
  if (keydownBound) { document.removeEventListener('keydown', keydownBound); keydownBound = null; }
}

// Рисует одну черту: путь появляется постепенно от начала к концу
// (классический приём с stroke-dasharray/-dashoffset), затем при
// переходе к следующей черте текущая «остывает» до обычного цвета.
function drawStroke(pathEl) {
  const len = pathEl.getTotalLength();
  pathEl.style.strokeDasharray = String(len);
  pathEl.style.strokeDashoffset = String(len);
  pathEl.classList.add('so-current');
  // force reflow, чтобы браузер применил начальное состояние до анимации
  pathEl.getBoundingClientRect();
  pathEl.style.transition = 'stroke-dashoffset .45s ease';
  requestAnimationFrame(() => { pathEl.style.strokeDashoffset = '0'; });
}

function renderFrame() {
  if (!modalEl || !state.strokesEl) return;
  state.strokesEl.innerHTML = '';
  for (let i = 0; i <= state.idx; i++) {
    const pathEl = makeStrokePath(state.paths[i]);
    state.strokesEl.appendChild(pathEl);
    if (i === state.idx) {
      drawStroke(pathEl);
    } else {
      pathEl.classList.remove('so-current');
    }
  }
  const total = state.paths.length;
  const counterEl = modalEl.querySelector('.so-counter');
  if (counterEl) counterEl.textContent = total ? `${Math.min(state.idx + 1, total)} / ${total}` : '';
}

function step() {
  if (state.idx >= state.paths.length - 1) return;
  state.idx += 1;
  renderFrame();
  if (state.idx < state.paths.length - 1) {
    state.timer = setTimeout(step, 620);
  }
}

function play() {
  stopTimer();
  state.idx = 0;
  renderFrame();
  if (state.paths.length > 1) state.timer = setTimeout(step, 500);
}

export async function openStrokeOrder(char) {
  closeStrokeOrder();

  modalEl = document.createElement('div');
  modalEl.className = 'stroke-modal';
  modalEl.innerHTML = `
    <div class="stroke-modal-backdrop" data-close="1"></div>
    <div class="stroke-modal-card">
      <button class="stroke-modal-close" data-close="1" aria-label="Закрыть">✕</button>
      <div class="stroke-modal-title">Порядок черт · ${char}</div>
      <div class="stroke-modal-canvas">
        <svg viewBox="0 0 109 109" class="so-svg">
          <g class="so-grid">
            <line x1="54.5" y1="0" x2="54.5" y2="109"/>
            <line x1="0" y1="54.5" x2="109" y2="54.5"/>
          </g>
          <g class="so-guide"></g>
          <g class="so-strokes"></g>
        </svg>
        <div class="stroke-modal-loading">Загрузка…</div>
      </div>
      <div class="stroke-modal-controls">
        <span class="so-counter"></span>
        <button class="stroke-modal-replay" data-action="so-replay">⟳ Заново</button>
      </div>
      <p class="stroke-modal-hint">Данные о порядке черт: проект KanjiVG (CC BY-SA)</p>
    </div>
  `;
  document.body.appendChild(modalEl);

  keydownBound = (e) => { if (e.key === 'Escape') closeStrokeOrder(); };
  document.addEventListener('keydown', keydownBound);

  modalEl.addEventListener('click', (e) => {
    if (e.target.closest('[data-close="1"]')) { closeStrokeOrder(); return; }
    if (e.target.closest('[data-action="so-replay"]')) { play(); }
  });

  const svgText = await loadSvg(char);
  if (!modalEl) return; // модалку уже закрыли, пока грузили

  const loadingEl = modalEl.querySelector('.stroke-modal-loading');
  if (!svgText) {
    if (loadingEl) loadingEl.textContent = 'Не удалось загрузить порядок черт. Проверьте подключение к интернету.';
    return;
  }

  const paths = extractStrokePaths(svgText);
  if (!paths.length) {
    if (loadingEl) loadingEl.textContent = 'Для этого символа пока нет данных о порядке черт.';
    return;
  }

  const guideEl = modalEl.querySelector('.so-guide');
  if (guideEl) {
    paths.forEach(d => guideEl.appendChild(makeStrokePath(d)));
  }
  if (loadingEl) loadingEl.remove();

  state.paths = paths;
  state.strokesEl = modalEl.querySelector('.so-strokes');
  play();
}
