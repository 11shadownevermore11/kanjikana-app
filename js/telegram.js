// Обёртка над Telegram Web App SDK.
// Работает и вне Telegram (например, при обычном открытии в браузере для теста) —
// в этом случае просто ничего не делает, приложение не падает.
//
// Применением самой темы (data-theme) занимается js/theme.js — здесь мы только
// сообщаем ему текущую/новую тему Telegram, чтобы режим «авто» мог её учитывать.
// Ручной выбор пользователя в переключателе темы всегда имеет приоритет.

const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;

const noop = () => {};

export function initTelegram({ onBack } = {}) {
  if (!tg) {
    return {
      inTelegram: false,
      colorScheme: null,
      haptic: noop,
      showBack: noop,
      hideBack: noop,
      onThemeChanged: noop,
      syncHeaderColor: noop,
    };
  }

  tg.ready();
  tg.expand();

  if (onBack) {
    tg.BackButton.onClick(onBack);
  }

  return {
    inTelegram: true,
    colorScheme: tg.colorScheme === 'dark' ? 'dark' : 'light',

    // Мягкая тактильная отдача при навигации — приятная мелочь,
    // которой нет в вебе, но которая есть только внутри Telegram.
    haptic: (style = 'light') => {
      try { tg.HapticFeedback.impactOccurred(style); } catch (e) {}
    },
    showBack: () => tg.BackButton.show(),
    hideBack: () => tg.BackButton.hide(),

    // Подписка на смену темы Telegram (например, пользователь переключил тему в самом Telegram).
    onThemeChanged: (cb) => {
      tg.onEvent('themeChanged', () => cb(tg.colorScheme === 'dark' ? 'dark' : 'light'));
    },

    // Синхронизирует цвет шапки Telegram с реально применённой темой приложения
    // (важно вызывать с итоговой, а не «сырой» темой Telegram — пользователь мог
    // выбрать тему вручную и она может отличаться от темы самого Telegram).
    syncHeaderColor: (scheme) => {
      if (!tg.setHeaderColor) return;
      try { tg.setHeaderColor(scheme === 'dark' ? '#17181a' : '#ffffff'); } catch (e) {}
    },
  };
}

export const inTelegramWebApp = !!tg;
