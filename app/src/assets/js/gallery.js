// Progressive enhancement for the illustration page: category filtering, a
// mosaic without holes and a native <dialog> viewer. Without JS the whole grid
// shows and every tile links straight to its full-size image.

const mosaic = document.querySelector(".mosaic");
const viewer = document.querySelector(".viewer");

if (mosaic && viewer) {
  const items = [...mosaic.children];
  const filters = [...document.querySelectorAll("[data-filter]")];
  let visible = items; // items matching the active filter
  let index = 0; // position within `visible`

  // ---- Mosaic ----
  // Replays the dense grid placement: is there an empty cell above the last row?
  function hasHole(list, cols) {
    const rows = [];
    const free = (r, c) => !rows[r]?.[c];
    for (const item of list) {
      const size = item.classList.contains("big") ? 2 : 1;
      place: for (let r = 0; ; r++) {
        for (let c = 0; c + size <= cols; c++) {
          let fits = true;
          for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) fits &&= free(r + y, c + x);
          if (!fits) continue;
          for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) (rows[r + y] ??= [])[c + x] = true;
          break place;
        }
      }
    }
    return rows.slice(0, -1).some((row) => Array.from({ length: cols }, (_, c) => row[c]).includes(undefined));
  }

  // Near the end of a list there may be too few small images left to fill
  // around a big one: shrink the last big ones until nothing is empty.
  function layout() {
    const cols = Number(getComputedStyle(mosaic).getPropertyValue("--cols"));
    for (const item of items) item.classList.toggle("big", "big" in item.dataset);
    const big = visible.filter((item) => "big" in item.dataset);
    while (big.length && hasHole(visible, cols)) big.pop().classList.remove("big");
  }

  // ---- Filtering ----
  for (const button of filters) {
    button.addEventListener("click", () => {
      filters.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      const category = button.dataset.filter;
      visible = items.filter((item) => !(item.hidden = category !== "all" && item.dataset.category !== category));
      layout();
      // Scrolled past the start of the mosaic: bring it back under the bar.
      const bar = button.parentElement.getBoundingClientRect();
      const top = mosaic.getBoundingClientRect().top;
      if (top < bar.bottom) scrollBy(0, top - bar.height);
    });
  }

  addEventListener("resize", layout);
  layout();

  // ---- Viewer ----
  const [avif, webp, img] = viewer.querySelectorAll("source, img");

  function show(i) {
    index = (i + visible.length) % visible.length;
    const link = visible[index].querySelector("a");
    // Update the <picture> sources so the browser picks avif/webp/jpg by support.
    avif.srcset = link.dataset.avif;
    webp.srcset = link.dataset.webp;
    img.src = link.href;
    img.alt = link.querySelector("img").alt;
    viewer.querySelector(".viewer-title").textContent = link.dataset.title;
  }

  mosaic.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    // A modified click keeps its usual meaning (new tab or window).
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    show(visible.indexOf(link.parentElement));
    viewer.showModal();
  });

  viewer.querySelector(".viewer-prev").addEventListener("click", () => show(index - 1));
  viewer.querySelector(".viewer-next").addEventListener("click", () => show(index + 1));
  viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());

  // A click on the dark area around the image closes the viewer.
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer || event.target.classList.contains("viewer-stage")) viewer.close();
  });

  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });

  // Focus goes back to the thumbnail of the image last seen.
  viewer.addEventListener("close", () => {
    const link = visible[index].querySelector("a");
    link.focus({ preventScroll: true });
    link.scrollIntoView({ block: "nearest" });
  });
}
