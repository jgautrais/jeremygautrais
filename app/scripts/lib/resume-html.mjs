// Experience (home) and résumé blocks as static HTML, built from the content
// data. Every value coming from the data is escaped here.

import { escapeHtml } from "./gallery-html.mjs";

const esc = escapeHtml;
const YEAR_MS = 365.25 * 24 * 3600 * 1000;
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key]);
const mainLink = (project) => project.link ?? project.repo; // the site, else the code
const bare = (url) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

// Years since an ISO date, rounded down, or up with roundUp. Same formula as
// assets/js/resume.js.
export function yearsSince(isoDate, now = new Date(), roundUp = false) {
  return (roundUp ? Math.ceil : Math.floor)((now - new Date(isoDate)) / YEAR_MS);
}

// Whole years since a "YYYY-MM" birth month (exact to a month).
export function ageFrom(birthMonth, now = new Date()) {
  const [year, month] = birthMonth.split("-").map(Number);
  return now.getFullYear() - year - (now.getMonth() + 1 < month ? 1 : 0);
}

// Home page: the main experiences, one line each. `labels`: i18n index.experience.
export function homeExperienceHtml(experiences, labels) {
  return experiences
    .filter((experience) => experience.main)
    .map(({ start, end, role, company }) => `
            <li>
              <span class="years">${esc(end ? fill(labels.range, { start, end }) : fill(labels.since, { start }))}</span>
              <span>${esc(role)}, ${esc(company)}</span>
            </li>`)
    .join("");
}

function resumeExperience(experience, labels, tech) {
  const { start, end, role, company, place, bullets, main } = experience;
  const when = end ? fill(labels.range, { start, end }) : fill(labels.since, { start });
  const list = bullets.length
    ? `
                <ul class="bullets">${bullets.map((b) => `
                  <li>${esc(b)}</li>`).join("")}
                </ul>`
    : "";
  const stack = experience.tech.length
    ? `
                <p class="tech"><span class="sr">${esc(tech)}: </span>${esc(experience.tech.join(", "))}</p>`
    : "";
  return `
              <li class="job${main ? "" : " minor"}">
                <p class="when">${esc(when)}</p>
                <div>
                  <h3>${esc(role)}, ${esc(company)}</h3>
                  <p class="place">${esc(place)}</p>${list}${stack}
                </div>
              </li>`;
}

// A label on screen; on paper, where a label says nothing, the address.
const link = ({ url, label }) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener"><span class="on-screen">${esc(label)}</span><span class="on-paper">${esc(bare(url))}</span></a>`;

// Marker -> HTML for resume.html.
export function resumeBlocks(data, common, messages, now = new Date()) {
  const dl = (rows) => rows.map(([term, text]) => `
              <div><dt>${esc(term)}</dt><dd>${esc(text)}</dd></div>`).join("");
  return {
    "<!-- RESUME_AGE -->": common.birthMonth
      ? `<li>${esc(fill(messages.resume.age, { age: ageFrom(common.birthMonth, now) }))}</li>`
      : "",
    "{{YEARS}}": fill(messages.resume.years, {
      since: common.careerStart,
      years: yearsSince(common.careerStart, now),
      devSince: common.developerStart,
      devYears: yearsSince(common.developerStart, now, true),
    }),
    "{{PROFILE}}": esc(data.profile),
    "<!-- RESUME_EXPERIENCES -->": data.experiences
      .map((e) => resumeExperience(e, messages.index.experience, messages.resume.experience.tech))
      .join(""),
    "<!-- RESUME_SKILLS -->": dl(data.skills.map((s) => [s.label, s.items.join(", ")])),
    "<!-- RESUME_PROJECTS -->": data.projects
      .map((p) => `
          <li>
            <h3>${esc(p.name)}</h3>
            <p>${esc(p.pitch)}</p>
            ${link(mainLink(p))}
          </li>`)
      .join(""),
    "<!-- RESUME_EDUCATION -->": data.education
      .map((s) => `
              <li>
                <h3>${esc(s.school)}</h3>
                <p class="place">${esc(s.place)}, ${esc(String(s.year))}</p>${s.lines.map((l) => `
                <p>${esc(l)}</p>`).join("")}
              </li>`)
      .join(""),
    "<!-- RESUME_LANGUAGES -->": dl(data.languages.map((l) => [l.name, l.level])),
    "<!-- RESUME_HOBBIES -->": esc(data.hobbies.map((h) => h.name).join(", ")),
  };
}
