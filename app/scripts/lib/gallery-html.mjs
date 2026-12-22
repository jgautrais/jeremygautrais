// Turn the image manifest into static HTML. The mosaic is injected at build
// time so every illustration is in the served HTML (good for SEO and works
// without JavaScript). JS only enhances: filtering and the image viewer.

// The first screen can show this many images: they load at once.
const EAGER = 8;
// Widths of the encoded variants (see images.mjs).
const THUMB_WIDTH = 700;
const FULL_WIDTH = 1600;
// Rendered width of a tile, following the column counts of gallery.css.
const SIZES = {
  big: "(max-width: 700px) 100vw, (max-width: 1000px) 67vw, (max-width: 1919px) 50vw, 40vw",
  small: "(max-width: 700px) 50vw, (max-width: 1000px) 33vw, (max-width: 1919px) 25vw, 20vw",
};

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function srcset(item, type) {
  const thumb = `${item.thumb[type]} ${Math.min(item.width, THUMB_WIDTH)}w`;
  // A source no wider than a thumbnail has nothing larger to offer.
  if (item.width <= THUMB_WIDTH) return thumb;
  return `${thumb}, ${item.full[type]} ${Math.min(item.width, FULL_WIDTH)}w`;
}

// One tile. The <a> points at the full jpg so the image is reachable without
// JS; gallery.js intercepts the click to open the viewer.
function tileHtml(item, { big, eager, alt }) {
  const title = escapeHtml(item.title);
  const sizes = big ? SIZES.big : SIZES.small;
  const loading = eager ? "" : ' loading="lazy"';
  const placeholder = item.lqip ? ` style="background-image:url(${item.lqip})"` : "";

  return `
        <li data-category="${item.category}"${big ? ' data-big class="big"' : ""}>
          <a href="${item.full.jpg}" data-avif="${item.full.avif}" data-webp="${item.full.webp}" data-title="${title}">
            <picture>
              <source type="image/avif" srcset="${srcset(item, "avif")}" sizes="${sizes}" />
              <source type="image/webp" srcset="${srcset(item, "webp")}" sizes="${sizes}" />
              <img src="${item.thumb.jpg}" alt="${escapeHtml(alt)}" width="${item.width}" height="${item.height}"${loading} decoding="async"${placeholder} />
            </picture>
            <span class="name" aria-hidden="true">${title}</span>
          </a>
        </li>`;
}

// `selection`: { first, big }, lists of illustration ids (src/data/illustrations.ts).
// `altText(item)` returns the image alt text in the page's language.
export function galleryHtml(manifest, { selection, altText }) {
  const known = new Set(manifest.map((item) => item.id));
  for (const id of [...selection.first, ...selection.big]) {
    if (!known.has(id)) throw new Error(`unknown illustration "${id}" in src/data/illustrations.ts`);
  }
  const big = new Set(selection.big);
  const rank = (item) => {
    const i = selection.first.indexOf(item.id);
    return i === -1 ? selection.first.length : i;
  };
  return [...manifest]
    .sort((a, b) => rank(a) - rank(b))
    .map((item, i) => tileHtml(item, { big: big.has(item.id), eager: i < EAGER, alt: altText(item) }))
    .join("");
}
