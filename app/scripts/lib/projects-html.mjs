// The projects of the home page as static HTML, injected at build time. Each
// project shows what it produces, so each one has its own composition. Every
// value coming from the data or the texts is escaped here.

import { escapeHtml } from "./gallery-html.mjs";

const esc = escapeHtml;
const IMG = "/assets/img/";

// Posters of Match Point: surface (file name) and the match of the point.
const POSTERS = [
  ["clay", "Roland-Garros 2008"],
  ["hard", "Australian Open 2012"],
  ["grass", "Wimbledon 2008"],
];
// Height of the Trois Francs desktop captures, per language.
const BUDGETS_HEIGHT = { en: 1203, fr: 1198 };
// The nine letters shown for Les Mots.
const LETTERS = [..."ALÉATOIRE"];
// Cells of the Aest grid blackened at build time (35 %). home.js draws new ones.
const BLACK_CELLS = 140;

const external = (link, cls = "") =>
  `<a${cls ? ` class="${cls}"` : ""} href="${esc(link.url)}" target="_blank" rel="noopener">${esc(link.label)}</a>`;

function info(project) {
  const links = [project.link && external(project.link, "main-link"), external(project.repo)].filter(Boolean);
  return `<div class="info">
              <h3>${esc(project.name)}</h3>
              <p class="lead">${esc(project.pitch)}</p>
              <p class="tech">${esc(project.stack)}</p>
              <p class="links">${links.join("")}</p>
            </div>`;
}

// The demo has its own dark theme: one capture per theme, the stylesheet shows
// one of them and lazy loading leaves the other on the server.
function troisfrancs(project, { lang, labels }) {
  const shot = (theme, suffix) => {
    const file = `${IMG}troisfrancs-${lang}`;
    return `<picture class="shot shot--${theme}">
          <source media="(max-width: 700px)" srcset="${file}-mobile${suffix}.webp" width="776" height="1640" />
          <img src="${file}-desktop${suffix}.webp" alt="${esc(labels.budgets)}" width="2100" height="${BUDGETS_HEIGHT[lang]}" loading="lazy" />
        </picture>`;
  };
  return `
      <article class="band tf" id="project-${esc(project.id)}">
        <div class="wrap">
          ${info(project)}
          ${shot("light", "")}
          ${shot("dark", "-dark")}
        </div>
      </article>`;
}

function matchpoint(project, { labels }) {
  const posters = POSTERS.map(([surface, point]) => {
    const alt = labels.poster.replace("{point}", () => point);
    return `<img src="${IMG}matchpoint-${surface}.webp" alt="${esc(alt)}" width="800" height="1200" loading="lazy" />`;
  }).join("\n            ");
  return `
      <article class="band mp" id="project-${esc(project.id)}">
        <div class="wrap">
          ${info(project)}
          <div class="posters" role="group" tabindex="0" aria-label="${esc(labels.posters)}">
            ${posters}
          </div>
        </div>
      </article>`;
}

function lesmots(project, { labels }) {
  return `
        <article class="lm" id="project-${esc(project.id)}">
          <div class="col">
            <ul class="letters" aria-label="${esc(labels.grid)}">${LETTERS.map((letter) => `<li>${letter}</li>`).join("")}</ul>
            ${info(project)}
          </div>
        </article>`;
}

// Always the same cells (a seeded shuffle), so that builds are reproducible.
function gridPath() {
  const cells = [...Array(400).keys()];
  let seed = 1;
  for (let i = 0; i < BLACK_CELLS; i++) {
    seed = (seed * 48271) % 2147483647;
    const j = i + (seed % (400 - i));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }
  return cells.slice(0, BLACK_CELLS).map((c) => `M${c % 20} ${Math.floor(c / 20)}h1v1h-1z`).join("");
}

// A playable preview of the tool: home.js runs it.
function aest(project, { labels }) {
  const t = labels.aest;
  return `
        <article class="aest" id="project-${esc(project.id)}">
          <div class="col">
            <div class="game" id="aest">
              <p class="ask">${esc(t.ask)}</p>
              <div class="board">
                <svg viewBox="0 0 20 20" role="img" aria-label="${esc(t.cells)}" shape-rendering="crispEdges"><path d="${gridPath()}"></path></svg>
                <form class="panel">
                  <button type="button" class="next" disabled>${esc(t.next)}</button>
                  <label for="aest-guess">${esc(t.guess)}</label>
                  <input id="aest-guess" type="text" inputmode="numeric" autocomplete="off" maxlength="3" />
                  <button type="submit">${esc(t.submit)}</button>
                  <output for="aest-guess" aria-live="polite" hidden>
                    <span>${esc(t.mine)} <b class="mine"></b></span>
                    <span>${esc(t.real)} <b class="real"></b></span>
                  </output>
                </form>
              </div>
            </div>
            ${info(project)}
          </div>
        </article>`;
}

function toutcourt(project) {
  return `
      <article class="tc wrap" id="project-${esc(project.id)}">
        <h3>${esc(project.name)}</h3>
        <p>${esc(project.pitch)} ${esc(project.context)}</p>
        ${external(project.repo)}
      </article>`;
}

// `lang`: language code of the page; `labels`: i18n index.projects.
export function projectsHtml(projects, { lang, labels }) {
  const compositions = { troisfrancs, matchpoint, lesmots, aest, toutcourt };
  const unknown = projects.find((project) => !compositions[project.id]);
  if (unknown) throw new Error(`no composition on the home page for the project "${unknown.id}"`);
  const html = Object.fromEntries(projects.map((p) => [p.id, compositions[p.id](p, { lang, labels })]));
  return `${html.troisfrancs}
${html.matchpoint}
      <div class="pair">${html.lesmots}${html.aest}
      </div>
${html.toutcourt}`;
}
