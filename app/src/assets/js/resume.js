// Résumé page: refreshes the years of experience for today's date.

// Same formula as yearsSince() in scripts/lib/resume-html.mjs (rounded up),
// for every [data-years-since].
const YEAR_MS = 365.25 * 24 * 3600 * 1000;
for (const el of document.querySelectorAll("[data-years-since]")) {
  el.textContent = String(Math.ceil((Date.now() - new Date(el.dataset.yearsSince)) / YEAR_MS));
}

// The print button only works with script: it stays hidden otherwise.
const printButton = document.getElementById("print-button");
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener("click", () => window.print());
}
