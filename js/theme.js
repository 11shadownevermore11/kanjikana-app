// ПЕРЕКЛЮЧЕНИЕ ТЕМЫ: светлая / тёмная / авто (системная).
//
// Порядок приоритета:
//   1. Явный выбор пользователя (кнопка в шапке) — сохраняется в localStorage
//      и переживает перезапуск приложения.
//   2. Если пользователь ничего не выбирал — режим «авто»: тема Telegram
//      (если открыто внутри Telegram) или системная тема устройства (в обычном браузере).
//
// Три состояния кнопки по кругу: light → dark → system → light…

const STORAGE_KEY = 'kanjikana-theme';

let telegramScheme = null; // 'light' | 'dark' | null (вне Telegram)
let $toggle = null;
let onApplyCb = null;

function systemPrefersDark() {
  return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
}

function getStoredPreference() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch (e) {
    return null;
  }
}

function setStoredPreference(pref) {
  try {
    if (pref === 'system') localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, pref);
  } catch (e) { /* localStorage недоступен — просто не сохраняем между сессиями */ }
}

function resolveScheme(pref) {
  if (pref === 'light' || pref === 'dark') return pref;
  return telegramScheme || (systemPrefersDark() ? 'dark' : 'light');
}

const LABELS = {
  light: 'Светлая тема — нажмите для тёмной',
  dark: 'Тёмная тема — нажмите для автоматической',
  system: 'Тема по умолчанию — нажмите для светлой',
};

const ICON_SUN = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;
const ICON_MOON = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`;
const ICON_AUTO = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18" stroke-dasharray="2.5 2.5"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/></svg>`;
const ICONS = { light: ICON_SUN, dark: ICON_MOON, system: ICON_AUTO };

function render(pref) {
  if (!$toggle) return;
  $toggle.dataset.pref = pref;
  $toggle.innerHTML = ICONS[pref];
  $toggle.setAttribute('aria-label', LABELS[pref]);
  $toggle.title = LABELS[pref];
}

function apply(pref) {
  const scheme = resolveScheme(pref);
  document.documentElement.setAttribute('data-theme', scheme);
  render(pref);
  if (onApplyCb) onApplyCb(scheme);
}

/**
 * Инициализирует кнопку-переключатель темы.
 * @param {'light'|'dark'|null} initialTelegramScheme — тема Telegram на момент запуска (или null вне Telegram)
 * @param {(scheme:'light'|'dark')=>void} [onApply] — вызывается с итоговой применённой темой (для синхронизации, например, цвета шапки Telegram)
 */
export function initThemeToggle(initialTelegramScheme, onApply) {
  telegramScheme = initialTelegramScheme || null;
  onApplyCb = onApply || null;
  $toggle = document.getElementById('themeToggle');
  if (!$toggle) return;

  const stored = getStoredPreference();
  apply(stored || 'system');

  $toggle.addEventListener('click', () => {
    const order = ['light', 'dark', 'system'];
    const current = $toggle.dataset.pref || 'system';
    const next = order[(order.indexOf(current) + 1) % order.length];
    setStoredPreference(next);
    apply(next);
  });

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (($toggle.dataset.pref || 'system') === 'system') apply('system');
    });
  }
}

/** Вызывается при смене темы Telegram (событие themeChanged). Влияет на UI только в режиме «авто». */
export function setTelegramScheme(scheme) {
  telegramScheme = scheme;
  const current = $toggle ? ($toggle.dataset.pref || 'system') : 'system';
  if (current === 'system') apply('system');
}
