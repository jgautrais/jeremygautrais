// Project cards as static HTML, injected into the home page at build time.
// Every value coming from the data is escaped here.

import { escapeHtml } from "./gallery-html.mjs";

const esc = escapeHtml;

// `labels`: texts of the section in the page's language (i18n index.projects).
function projectHtml(project, index, labels) {
  const rows = [
    [labels.context, project.context],
    [labels.did, project.did],
    [labels.stack, project.stack],
    ...(project.challenge ? [[labels.challenge, project.challenge]] : []),
  ]
    .map(([term, text]) => `
            <div><dt>${esc(term)}</dt><dd>${esc(text)}</dd></div>`)
    .join("");
  // Same URL twice (a project with no site): one link only.
  const links = [project.link, project.repo]
    .filter((link, i, all) => all.findIndex((other) => other.url === link.url) === i)
    .map((link) => `<a href="${esc(link.url)}" target="_blank" rel="noopener">${esc(link.label)} ↗</a>`)
    .join("\n            ");
  const number = String(index + 1).padStart(2, "0");

  return `
        <article class="project" id="project-${esc(project.id)}">
          <header class="project__head">
            <span class="project__num">${number}</span>
            <h3 class="project__title">${esc(project.name)}</h3>
            <p class="project__meta">
              <span class="project__status project__status--${esc(project.status)}">${esc(labels.status[project.status])}</span>
              <span class="project__years">${esc(project.years)}</span>
            </p>
          </header>
          <p class="project__pitch">${esc(project.pitch)}</p>
          <dl class="project__facts">${rows}
          </dl>
          <p class="project__links">
            ${links}
          </p>
        </article>`;
}

export function projectsHtml(projects, labels) {
  return projects.map((project, i) => projectHtml(project, i, labels)).join("\n");
}
