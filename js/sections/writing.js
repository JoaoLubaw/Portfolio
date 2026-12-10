/** Renders the poems (always in Portuguese). */
import { poems } from '../data/poems.js';
import { escapeHtml as esc, renderList } from '../core/dom.js';

/** Splits a poem into stanzas (blank-line separated) and verses, ignoring indentation. */
const toStanzas = (text) =>
  text
    .trim()
    .split(/\n\s*\n/)
    .map((stanza) => stanza.split('\n').map((line) => line.trim()));

// One block per verse, so a wrapped verse gets a hanging indent instead of looking like a new one
const stanzaTemplate = (verses) =>
  `<p>${renderList(verses, (verse) => `<span class="verse">${esc(verse)}</span>`)}</p>`;

const poemTemplate = (poem) => `
  <article class="poem">
    ${poem.title ? `<h3>${esc(poem.title)}</h3>` : ''}
    <blockquote>${renderList(toStanzas(poem.text), stanzaTemplate)}</blockquote>
  </article>`;

export function renderPoems(container) {
  container.innerHTML = renderList(poems, poemTemplate);
}
