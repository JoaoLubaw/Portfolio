/** Small DOM helpers shared by the modules. */

const HTML_ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/** Escapes text so it can be safely inserted into HTML templates. */
export const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);

/** Maps a list through a template and joins the resulting HTML. */
export const renderList = (items, template) => items.map(template).join('');

/** Shortcut for querySelector. */
export const $ = (selector, root = document) => root.querySelector(selector);

/** Shortcut for querySelectorAll, returned as an array. */
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
