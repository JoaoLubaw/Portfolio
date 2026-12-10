/** Renders the job timeline and education. */
import { jobs, education } from '../data/experience.js';
import { escapeHtml as esc, renderList } from '../core/dom.js';

const jobTemplate = (lang) => (job) => `
  <article class="job">
    <div class="when">${esc(job.when[lang])}</div>
    <div>
      <h3>${esc(job.role[lang])}</h3>
      <p class="org">${esc(job.org[lang])}</p>
      <ul>${renderList(job.items[lang], (item) => `<li>${esc(item)}</li>`)}</ul>
    </div>
  </article>`;

const educationTemplate = (lang, dict) => (course) => `
  <article class="ed">
    <div class="when">${esc(course.when[lang])}</div>
    <div>
      <h3>${esc(course.title[lang])}</h3>
      <p>${esc(course.institution)}</p>
      ${course.inProgress ? `<span class="now">${esc(dict['education.inProgress'])}</span>` : ''}
    </div>
  </article>`;

export function renderJobs(container, lang) {
  container.innerHTML = renderList(jobs, jobTemplate(lang));
}

export function renderEducation(container, lang, dict) {
  container.innerHTML = renderList(education, educationTemplate(lang, dict));
}
