/** Renders the project cards, filtered by category. */
import { projects } from '../data/projects.js';
import { escapeHtml as esc, renderList } from '../core/dom.js';

/** Filter value that shows every project. */
export const FILTER_ALL = 'all';

const projectTemplate = (lang, dict) => (project) => `
  <article class="proj">
    <div class="proj-head">
      ${project.tag ? `<span class="ptag">${esc(project.tag[lang])}</span>` : ''}
      <h3>${esc(project.name)}</h3>
      <p>${esc(project.desc[lang])}</p>
    </div>
    <div class="proj-body">
      <ul>${renderList(project.items[lang], (item) => `<li>${esc(item)}</li>`)}</ul>
      <div class="chips">${renderList(project.stack, (tech) => `<span class="chip">${esc(tech)}</span>`)}</div>
      <div class="links2">
        ${project.details ? `<a class="details" href="${esc(project.details)}">${esc(dict['projects.details'])} →</a>` : ''}
        <a href="${esc(project.code)}">${esc(dict['projects.code'])} →</a>
        ${project.live ? `<a href="${esc(project.live)}">${esc(dict['projects.live'])} →</a>` : ''}
      </div>
    </div>
  </article>`;

export function renderProjects(container, lang, dict, filter = FILTER_ALL) {
  const visible = projects.filter((p) => filter === FILTER_ALL || p.category === filter);
  container.innerHTML = renderList(visible, projectTemplate(lang, dict));
}
