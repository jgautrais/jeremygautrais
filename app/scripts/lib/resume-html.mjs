// Experience (home) and résumé blocks as static HTML, built from the content
// data. Every value coming from the data is escaped here.

import { escapeHtml } from "./gallery-html.mjs";

const esc = escapeHtml;
const YEAR_MS = 365.25 * 24 * 3600 * 1000;
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key]);

// Whole years since an ISO date. Same formula as assets/js/resume.js.
export function yearsSince(isoDate, now = new Date()) {
  return Math.floor((now - new Date(isoDate)) / YEAR_MS);
}

// Whole years since a "YYYY-MM" birth month (exact to a month).
export function ageFrom(birthMonth, now = new Date()) {
  const [year, month] = birthMonth.split("-").map(Number);
  return now.getFullYear() - year - (now.getMonth() + 1 < month ? 1 : 0);
}

const period = (experience, present) => `${experience.start} – ${experience.end ?? present}`;

// Home page: the main experiences, one line each.
export function homeExperienceHtml(experiences, present) {
  return experiences
    .filter((experience) => experience.main)
    .map(
      (experience) => `
          <li class="exp">
            <span class="exp__when">${esc(period(experience, present))}</span>
            <div>
              <h3 class="exp__title">${esc(experience.role)} <span class="exp__company">· ${esc(experience.company)}</span></h3>
              <p class="exp__summary">${esc(experience.summary)}</p>
            </div>
          </li>`,
    )
    .join("\n");
}

function resumeExperience(experience, labels) {
  const bullets = experience.bullets.length
    ? `
              <ul class="exp__bullets">${experience.bullets.map((b) => `
                <li>${esc(b)}</li>`).join("")}
              </ul>`
    : "";
  const tech = experience.tech.length
    ? `
              <p class="exp__tech"><span class="label">${esc(labels.tech)}</span> ${esc(experience.tech.join(" · "))}</p>`
    : "";
  return `
          <li class="exp">
            <span class="exp__when">${esc(period(experience, labels.present))}</span>
            <div>
              <h3 class="exp__title">${esc(experience.role)} <span class="exp__company">· ${esc(experience.company)}</span></h3>
              <p class="exp__place">${esc(experience.place)}</p>${bullets}${tech}
            </div>
          </li>`;
}

// Marker -> HTML for resume.html.
export function resumeBlocks(data, common, messages, now = new Date()) {
  const labels = { ...messages.resume.experience, present: messages.resume.present };
  const { email } = common;
  const dl = (rows) => rows.map(([term, text]) => `
          <div><dt>${esc(term)}</dt><dd>${esc(text)}</dd></div>`).join("");
  return {
    "{{AGE}}": common.birthMonth ? fill(messages.resume.age, { age: ageFrom(common.birthMonth, now) }) : "",
    "{{YEARS}}": fill(messages.resume.years, {
      since: common.careerStart,
      years: yearsSince(common.careerStart, now),
      devSince: common.developerStartYear,
    }),
    "{{EMAIL_PARTS}}": `data-user="${esc(email.user)}" data-domain="${esc(email.domain)}" data-tld="${esc(email.tld)}"`,
    "{{PROFILE}}": esc(data.profile),
    "<!-- RESUME_EXPERIENCES -->": data.experiences.map((e) => resumeExperience(e, labels)).join("\n"),
    "<!-- RESUME_SKILLS -->": dl(data.skills.map((s) => [s.label, s.items.join(" · ")])),
    "<!-- RESUME_PROJECTS -->": data.projects
      .map((p) => `
          <li class="rproject">
            <h3 class="rproject__name">${esc(p.name)}</h3>
            <p>${esc(p.pitch)}</p>
            <a class="rproject__link" href="${esc(p.link.url)}" target="_blank" rel="noopener">${esc(p.link.label)} ↗</a>
          </li>`)
      .join("\n"),
    "<!-- RESUME_EDUCATION -->": data.education
      .map((e) => `
          <li class="exp">
            <span class="exp__when">${esc(String(e.year))}</span>
            <div>
              <h3 class="exp__title">${esc(e.school)} <span class="exp__company">· ${esc(e.place)}</span></h3>
              <p class="exp__place">${esc(e.lines.join(" · "))}</p>
            </div>
          </li>`)
      .join("\n"),
    "<!-- RESUME_LANGUAGES -->": dl(data.languages.map((l) => [l.name, l.level])),
    "<!-- RESUME_HOBBIES -->": data.hobbies.map((h) => `<li>${esc(h.name)}</li>`).join(""),
  };
}
