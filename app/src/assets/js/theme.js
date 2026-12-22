// Theme toggle. The saved or system theme is already applied by the inline
// script in <head> (no flash); this wires the button, saves the choice and keeps
// the browser's theme-color on the page background.

const root = document.documentElement;
const button = document.getElementById("theme-toggle");

// Same values as --bg in theme.css and the meta tags of theme-head.html.
const BACKGROUND = { light: "#ffffff", dark: "#141517" };

function paintBrowser() {
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.content = BACKGROUND[root.dataset.theme] ?? BACKGROUND.light;
  }
}

paintBrowser();

button?.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  paintBrowser();
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage blocked: the choice just lasts for this page.
  }
});
