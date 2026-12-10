/**
 * Internationalization (PT / EN).
 *
 * Strings live only in js/i18n/. The HTML holds just the key:
 *   data-i18n="key"        element text
 *   data-i18n-label="key"  aria-label
 *   data-i18n-href="key"   link href
 */
import ptBR from '../i18n/pt-BR.js';
import en from '../i18n/en.js';
import { $$ } from './dom.js';

const STORAGE_KEY = 'jl-lang';
const DEFAULT_LANG = 'pt';

/** Supported languages: code -> strings and <html lang> value. */
const LANGUAGES = {
  pt: { htmlLang: 'pt-BR', dict: ptBR },
  en: { htmlLang: 'en', dict: en },
};

const SUPPORTED = Object.keys(LANGUAGES);

/** HTML attribute -> how its string is applied. */
const BINDINGS = {
  'data-i18n': (el, text) => {
    el.textContent = text;
  },
  'data-i18n-label': (el, text) => el.setAttribute('aria-label', text),
  'data-i18n-href': (el, text) => el.setAttribute('href', text),
};

export const getDictionary = (lang) => LANGUAGES[lang].dict;

/** Returns the string for a key, falling back to Portuguese (with a warning) if missing. */
export function translate(lang, key) {
  const text = getDictionary(lang)[key];
  if (text !== undefined) return text;

  console.warn(`[i18n] Missing key "${key}" in "${lang}".`);
  return getDictionary(DEFAULT_LANG)[key] ?? '';
}

/** Saved language, or the browser's one. */
export function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.includes(saved)) return saved;
  } catch {
    // localStorage unavailable (e.g. private mode)
  }
  const browser = (navigator.language || '').toLowerCase();
  return browser.startsWith('pt') ? 'pt' : 'en';
}

/** Remembers the chosen language for future visits. */
export function saveLanguage(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore: switching still works for this visit
  }
}

/** Applies every string referenced in the HTML and sets <html lang>. */
export function applyStaticTranslations(lang) {
  document.documentElement.lang = LANGUAGES[lang].htmlLang;

  for (const [attr, apply] of Object.entries(BINDINGS)) {
    $$(`[${attr}]`).forEach((el) => apply(el, translate(lang, el.getAttribute(attr))));
  }
}
