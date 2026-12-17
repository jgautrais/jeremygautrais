// Theme toggle. The saved or system theme is already applied by the inline
// script in <head> (no flash); this only wires the button and saves the choice.

const button = document.getElementById("theme-toggle");

button?.addEventListener("click", () => {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage blocked: the choice just lasts for this page.
  }
});
