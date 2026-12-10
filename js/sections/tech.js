/** Renders the tech groups. */
import { techGroups } from '../data/tech.js';
import { escapeHtml as esc, renderList } from '../core/dom.js';

const groupTemplate = (lang, showAll) => (group) => `
  <div class="group"${group.extra && !showAll ? ' hidden' : ''}>
    <h3>${esc(group.title[lang])}</h3>
    <div class="chips">${renderList(group.items, (item) => `<span>${esc(item)}</span>`)}</div>
  </div>`;

export function renderTech(container, lang, showAll) {
  container.innerHTML = renderList(techGroups, groupTemplate(lang, showAll));
}
