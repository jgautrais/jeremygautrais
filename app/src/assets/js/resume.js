// Résumé page: rebuilds the e-mail address from its parts (never written whole
// in the HTML) and refreshes the years of experience for today's date.

const email = document.querySelector("[data-user]");
if (email) {
  const { user, domain, tld } = email.dataset;
  const address = `${user}@${domain}.${tld}`;
  const link = document.createElement("a");
  link.href = `mailto:${address}`;
  link.textContent = address;
  email.replaceChildren(link);
}

const YEAR_MS = 365.25 * 24 * 3600 * 1000;
for (const el of document.querySelectorAll("[data-years-since]")) {
  el.textContent = String(Math.floor((Date.now() - new Date(el.dataset.yearsSince)) / YEAR_MS));
}

// The print button only works with script: it stays hidden otherwise.
const printButton = document.getElementById("print-button");
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener("click", () => window.print());
}
