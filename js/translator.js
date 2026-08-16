// ПЕРЕВОДЧИК RU ⇄ JA
//
// На kanjikana.com переводчик работает через собственный платный бэкенд.
// Здесь для MVP используется бесплатный неофициальный эндпоинт Google —
// он не требует ключа и прекрасно подходит для прототипа, НО:
//   • он не документирован официально и может быть ограничен по частоте запросов;
//   • Google может в любой момент поменять поведение без предупреждения.
//
// Когда будете готовы к «боевому» запуску — замените тело translate()
// на вызов официального API с ключом (все три варианта ниже работают
// одинаково — просто different endpoint + заголовок с ключом):
//   • Yandex Translate API   — https://yandex.cloud/ru/docs/translate/
//   • Google Cloud Translation API — https://cloud.google.com/translate
//   • DeepL API              — https://www.deepl.com/pro-api
// Ключ храните на своём backend-прокси, а не в коде фронтенда мини-приложения —
// иначе его сможет увидеть и использовать кто угодно.

export async function translate(text, sourceLang, targetLang) {
  if (!text.trim()) return '';
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('translate_failed');
  const data = await res.json();
  // Формат ответа: [[[ "перевод", "оригинал", null, null, ...], ...], ...]
  return data[0].map(chunk => chunk[0]).join('');
}
