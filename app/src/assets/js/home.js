// Home page: the Aest preview, with the rules of the real game. The page comes
// with a grid already drawn; the play panel only shows with script (home.css).

const game = document.getElementById("aest");
const path = game.querySelector("path");
const panel = game.querySelector("form");
const [next, submit] = panel.querySelectorAll("button");
const input = panel.querySelector("input");
const output = panel.querySelector("output");
let target = 0;
let running = false;

function turn() {
  target = 5 + Math.floor(Math.random() * 91); // 5 % to 95 %
  const cells = [...Array(400).keys()];
  const count = target * 4;
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(Math.random() * (400 - i));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }
  path.setAttribute("d", cells.slice(0, count).map((c) => `M${c % 20} ${Math.floor(c / 20)}h1v1h-1z`).join(""));
  input.value = "";
  output.hidden = true;
  delete panel.dataset.result;
  running = true;
  next.disabled = true;
  input.disabled = submit.disabled = false;
}

panel.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!running) return;
  const raw = input.value.trim().replace(",", ".");
  const value = Number(raw);
  if (raw === "" || !(value >= 0 && value <= 100)) {
    input.value = "";
    return;
  }
  const gap = Math.abs(value - target);
  panel.dataset.result = gap < 5 ? 0 : gap < 10 ? 1 : 2;
  output.querySelector(".mine").textContent = `${value} %`;
  output.querySelector(".real").textContent = `${target} %`;
  output.hidden = false;
  running = false;
  input.disabled = submit.disabled = true;
  next.disabled = false;
  next.focus();
});

next.addEventListener("click", () => {
  turn();
  input.focus();
});
turn();
