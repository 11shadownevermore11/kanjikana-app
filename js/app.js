import { initTelegram } from './telegram.js';
import { initThemeToggle, setTelegramScheme } from './theme.js';
import { searchKanji } from './data/index.js';
import {
  renderHome, renderKanjiHub, renderKanjiList, renderKanjiDetail,
  renderKana, kanaAction, renderToolsHub, renderTranslator, translatorAction,
  renderFurigana, furiganaAction, renderCards, cardsAction,
} from './pages.js';
import { openStrokeOrder, closeStrokeOrder } from './strokeorder.js';

const $main = document.getElementById('main');
const $back = document.getElementById('backBtn');
const $brand = document.getElementById('brandMark');
const $searchInput = document.getElementById('searchInput');
const $searchResults = document.getElementById('searchResults');
const $tabbar = document.getElementById('tabbar');

const ICONS = {
  home: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"/></svg>',
  kanji: '<span style="font-family:var(--font-jp);font-size:19px;line-height:1;">字</span>',
  kana: '<span style="font-family:var(--font-jp);font-size:19px;line-height:1;">あ</span>',
  tools: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.7-.7-.7-2.7 2.3-2.3z"/></svg>',
};

const TABS = [
  { key: 'home', hash: '#/home', label: 'Главная', icon: ICONS.home },
  { key: 'kanji', hash: '#/kanji', label: 'Кандзи', icon: ICONS.kanji },
  { key: 'kana', hash: '#/kana/hiragana', label: 'Кана', icon: ICONS.kana },
  { key: 'tools', hash: '#/tools', label: 'Инструменты', icon: ICONS.tools },
];

function buildShell() {
  $tabbar.innerHTML = TABS.map(t => `
    <button class="tabbar-item" data-nav="${t.hash}" data-tabkey="${t.key}">
      ${t.icon}<span>${t.label}</span>
    </button>`).join('');
}

function setActiveTab(hash) {
  const key = hash.split('/')[1] || 'home';
  document.querySelectorAll('.tabbar-item').forEach(el => {
    el.classList.toggle('active', el.dataset.tabkey === key);
  });
}

/* --------------------------------------------------------------- Роутер */
function parseHash() {
  const raw = (location.hash || '#/home').replace(/^#\/?/, '');
  return raw.split('/').filter(Boolean);
}

function render() {
  closeStrokeOrder();
  const parts = parseHash();
  const [root, a, b] = parts;
  const hash = '#/' + parts.join('/');
  const isRoot = !a || (root === 'kana' && !b);

  $back.style.display = isRoot ? 'none' : 'flex';
  if ($brand) $brand.style.display = isRoot ? 'flex' : 'none';
  isRoot ? tgApi.hideBack() : tgApi.showBack();

  let html = '';
  if (!root || root === 'home') { html = renderHome(); }
  else if (root === 'kanji') {
    if (!a) html = renderKanjiHub();
    else if (a === 'all') html = renderKanjiList('all');
    else if (a === 'jlpt') html = renderKanjiList('jlpt', b);
    else if (a === 'theme') html = renderKanjiList('theme', decodeURIComponent(b));
    else if (a === 'radical') html = renderKanjiList('radical', decodeURIComponent(b));
    else if (a === 'char') html = renderKanjiDetail(decodeURIComponent(b));
    else html = renderKanjiHub();
  } else if (root === 'kana') {
    html = renderKana(a === 'katakana' ? 'katakana' : 'hiragana');
  } else if (root === 'tools') {
    if (!a) html = renderToolsHub();
    else if (a === 'translator') html = renderTranslator();
    else if (a === 'furigana') html = renderFurigana();
    else html = renderToolsHub();
  } else if (root === 'cards') {
    if (!a || a === 'all') html = renderCards('all');
    else if (a === 'jlpt') html = renderCards('jlpt', b);
    else if (a === 'theme') html = renderCards('theme', decodeURIComponent(b));
    else if (a === 'radical') html = renderCards('radical', decodeURIComponent(b));
    else html = renderCards('all');
  } else {
    html = renderHome();
  }

  $main.innerHTML = html;
  setActiveTab(hash);
  window.scrollTo(0, 0);
  closeSearch();
}

function navigate(hash) {
  if (!hash) return;
  if (location.hash === hash) render();
  else location.hash = hash;
  tgApi.haptic('light');
}

/* --------------------------------------------------------- Делегирование */
document.addEventListener('click', (e) => {
  const navEl = e.target.closest('[data-nav]');
  if (navEl) {
    e.preventDefault();
    if (navEl.dataset.nav) navigate(navEl.dataset.nav);
    return;
  }
  const actionEl = e.target.closest('[data-action]');
  if (actionEl && actionEl.tagName !== 'TEXTAREA') {
    handleAction(actionEl.dataset.action, actionEl.dataset.value);
  }
});

document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.dataset && el.dataset.action) {
    handleAction(el.dataset.action, el.value);
  }
});

function rerenderCurrentPage() {
  const parts = parseHash();
  const [root, a] = parts;
  if (root === 'tools' && a === 'translator') $main.innerHTML = renderTranslator();
  else if (root === 'tools' && a === 'furigana') $main.innerHTML = renderFurigana();
  else if (root === 'kana') $main.innerHTML = renderKana(a === 'katakana' ? 'katakana' : 'hiragana');
}

function handleAction(action, value) {
  if (!action) return;
  if (action.startsWith('kana-')) { $main.innerHTML = kanaAction(action, value); return; }
  if (action.startsWith('tr-')) { translatorAction(action, value, rerenderCurrentPage); return; }
  if (action.startsWith('fg-')) { furiganaAction(action, value, rerenderCurrentPage); return; }
  if (action.startsWith('card-')) { $main.innerHTML = cardsAction(action); return; }
  if (action === 'stroke-order') { openStrokeOrder(decodeURIComponent(value)); return; }
}

$back.addEventListener('click', () => history.back());

/* ------------------------------------------------------------- Поиск */
let searchTimer = null;
$searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  const q = $searchInput.value;
  if (!q.trim()) { closeSearch(); return; }
  searchTimer = setTimeout(() => runSearch(q), 120);
});
$searchInput.addEventListener('focus', () => { if ($searchInput.value.trim()) runSearch($searchInput.value); });
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-wrap')) closeSearch();
});

function runSearch(q) {
  const results = searchKanji(q);
  if (!results.length) {
    $searchResults.innerHTML = `<div class="search-empty">Ничего не найдено</div>`;
  } else {
    $searchResults.innerHTML = results.map(k => `
      <div class="search-result-item" data-nav="#/kanji/char/${encodeURIComponent(k.char)}">
        <span class="ch">${k.char}</span>
        <span>${escHtml(k.meaning)} <span style="color:var(--ink-faint)">· ${k.kun.concat(k.on).slice(0,2).join('、')}</span></span>
      </div>`).join('');
  }
  $searchResults.style.display = 'block';
}
function closeSearch() { $searchResults.style.display = 'none'; $searchInput.value = ''; }
function escHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c])); }

/* --------------------------------------------------------------- Старт */
buildShell();
const tgApi = initTelegram({ onBack: () => history.back() });
initThemeToggle(tgApi.colorScheme, (scheme) => tgApi.syncHeaderColor(scheme));
tgApi.onThemeChanged((scheme) => setTelegramScheme(scheme));
window.addEventListener('hashchange', render);
render();
