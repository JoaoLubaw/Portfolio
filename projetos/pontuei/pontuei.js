/**
 * .ei pages: language shared with the portfolio (PT / EN).
 *
 * - The header and footer are the portfolio's: their strings come from js/i18n/
 *   through the data-i18n keys, exactly as on the home page.
 * - Page content is written in both languages in the HTML (data-only="pt" / "en")
 *   and pontuei.css hides the other one according to <html lang>.
 *   The legal pages (privacy, terms, account deletion) stay in Portuguese.
 * - <title> and the description carry their English version in data-en.
 *
 * The choice is saved under the same key as the portfolio, so it follows the
 * visitor between the two sites.
 */
import { applyStaticTranslations, getInitialLanguage, saveLanguage } from '/js/core/i18n.js';
import { $$ } from '/js/core/dom.js';

const buttons = $$('.lang [data-lang]');
const title = document.querySelector('title[data-en]');
const description = document.querySelector('meta[name="description"][data-en]');

// Keep the Portuguese originals to switch back
if (title) title.dataset.pt = title.textContent;
if (description) description.dataset.pt = description.content;

function setLanguage(lang) {
  applyStaticTranslations(lang); // also sets <html lang>
  buttons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));
  if (title) title.textContent = title.dataset[lang];
  if (description) description.content = description.dataset[lang];
}

buttons.forEach((btn) =>
  btn.addEventListener('click', () => {
    setLanguage(btn.dataset.lang);
    saveLanguage(btn.dataset.lang);
  }),
);

setLanguage(getInitialLanguage());
