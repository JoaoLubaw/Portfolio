/**
 * Entry point.
 *
 *   i18n/        UI strings, one file per language
 *   data/        content (projects, experience, tech, poems)
 *   core/        DOM helpers and i18n
 *   sections/    renders the sections built from data/
 *   components/  UI behavior (header, carousel, animations)
 */
import { $, $$ } from './core/dom.js';
import { initScrollRestoration } from './core/scroll-restoration.js';
import {
  applyStaticTranslations,
  getDictionary,
  getInitialLanguage,
  saveLanguage,
} from './core/i18n.js';

import { renderJobs, renderEducation } from './sections/experience.js';
import { renderProjects, FILTER_ALL } from './sections/projects.js';
import { renderTech } from './sections/tech.js';
import { renderPoems } from './sections/writing.js';

import { initHeader } from './components/header.js';
import { initCarousel } from './components/carousel.js';
import { enableDragScroll } from './components/drag-scroll.js';
import { initScrollReveal } from './components/scroll-reveal.js';

/** Elements revealed with an animation on scroll. */
const REVEAL_SELECTOR = [
  'section:not(.hero) h2',
  'section:not(.hero) .script',
  '.about p',
  '.trait',
  '.job',
  '.proj',
  '.group',
  '.poem',
  '.writing .lead',
  '.writing .btn',
  '.clist > *',
  '.sub',
].join(', ');

initScrollRestoration();

/* --------------------------------------------------------------------------
   DOM references
   -------------------------------------------------------------------------- */
const dom = {
  nav: $('.nav'),
  langButtons: $$('[data-lang]'),
  jobs: $('#jobs'),
  education: $('#edu'),
  projects: $('#projects'),
  projectFilter: $('.pfilter'),
  projectFilterButtons: $$('.pfilter button'),
  projectNav: $('.pnav'),
  projectPrev: $('#p-prev'),
  projectNext: $('#p-next'),
  stack: $('#stack'),
  techToggle: $('#tech-more'),
  poems: $('#poems'),
};

/* --------------------------------------------------------------------------
   State
   -------------------------------------------------------------------------- */
const state = {
  lang: getInitialLanguage(),
  projectFilter: FILTER_ALL,
  techExpanded: false,
};

const dict = () => getDictionary(state.lang);

/* --------------------------------------------------------------------------
   Rendering
   -------------------------------------------------------------------------- */
function renderProjectList() {
  renderProjects(dom.projects, state.lang, dict(), state.projectFilter);
}

function renderTechList() {
  renderTech(dom.stack, state.lang, state.techExpanded);
  dom.techToggle.textContent = dict()[state.techExpanded ? 'tech.less' : 'tech.more'];
}

function renderPage() {
  const { lang } = state;

  applyStaticTranslations(lang);
  dom.langButtons.forEach((btn) =>
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)),
  );

  renderJobs(dom.jobs, lang);
  renderProjectList();
  renderTechList();
  renderEducation(dom.education, lang, dict());
  renderPoems(dom.poems);
}

/* --------------------------------------------------------------------------
   Events
   -------------------------------------------------------------------------- */
function setLanguage(lang) {
  state.lang = lang;
  renderPage();
  saveLanguage(lang);
}

dom.langButtons.forEach((btn) =>
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang)),
);

dom.techToggle.addEventListener('click', () => {
  state.techExpanded = !state.techExpanded;
  dom.techToggle.setAttribute('aria-expanded', String(state.techExpanded));
  renderTechList();
});

dom.projectFilter.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  state.projectFilter = button.dataset.filter;
  dom.projectFilterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  renderProjectList();
  dom.projects.scrollLeft = 0;
});

/* --------------------------------------------------------------------------
   Init
   -------------------------------------------------------------------------- */
renderPage();

initCarousel({
  track: dom.projects,
  prev: dom.projectPrev,
  next: dom.projectNext,
  controls: dom.projectNav,
});
enableDragScroll(dom.projects);
initHeader(dom.nav);
initScrollReveal(REVEAL_SELECTOR, [dom.projects]);

// Strings are in place: show the page and start the animations (see css/base/animations.css)
document.documentElement.classList.add('is-ready');
