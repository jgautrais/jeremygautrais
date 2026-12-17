# jeremygautrais.fr

Personal portfolio.

Plain HTML, CSS and JavaScript — no runtime framework. A small Node build step
optimizes the images and assembles the pages into a static site.

## How it works

- `app/src/` holds the hand-written pages (`index.html`, `illustration.html`,
  `resume.html`, `legal.html`, `404.html`), shared partials (header, footer,
  contact form) and assets (CSS, JS, self-hosted fonts: Inter and JetBrains
  Mono).
- `app/scripts/build.mjs` produces `app/dist/`:
  1. resizes each illustration in `app/public/images/illustration/` into
     responsive `avif` / `webp` / `jpg` variants (thumbnail + full) plus a tiny
     blurred placeholder, using [sharp];
  2. injects the gallery, the projects, the experiences and the résumé into the
     HTML, once per language (English at `/`, French under `/fr/`);
  3. copies assets and writes `sitemap.xml`, `robots.txt` and the social card.

The gallery is in the static HTML. JavaScript only adds filtering and the lightbox.
The site follows the system colour scheme (light or dark) and has a theme toggle.

The résumé page (`resume.html`) is laid out for print: use the browser's
"Print / Save as PDF" (or the button on the page) to get a PDF.

Interface texts live in `app/src/i18n/` (`en.ts` is the reference, `fr.ts` must
have the same keys or the build fails). Templates reference them as `{{t:key}}`
(escaped) or `{{html:key}}` (markup inserted as-is). The build imports the `.ts`
files directly, through Node's type stripping (Node 24+), with no compile step.

Structured content, per language, lives in `app/src/data/` (`fr.ts` and
`en.ts`): projects, experiences, skills, education, languages and hobbies. Both
files must have the same structure (same ids, same order, same fields): the
build checks the EN/FR parity and fails with the missing or unknown field.

## Develop

```bash
cd app
npm install
npm run fonts   # one-off: download the self-hosted fonts
npm run dev     # build + serve at http://localhost:4321 + rebuild on change
```

| Command         | Description                                        |
| --------------- | -------------------------------------------------- |
| `npm run dev`   | Build, serve on port 4321, rebuild on file changes |
| `npm run build` | Generate the static site into `app/dist/`          |
| `npm run fonts` | Download the self-hosted woff2 fonts               |
| `npm test`      | Build the site and check the generated pages       |

`npm run build` accepts two options (after `--`):

- `--skip-images`: do not encode the images (fast, for tests and quick checks);
- `--out <dir>`: write the site into `<dir>` instead of `app/dist/`.

Tests need Node 24. Without it, run them in Docker:

```bash
cd app
docker run --rm --user $(id -u):$(id -g) -e HOME=/tmp -v $PWD:/app -w /app \
  node:24-bookworm-slim npm test
```

Adding an illustration: drop the file in `app/public/images/illustration/`
(named `category-NNN_some_title.jpg`, e.g. `voxel-068_new_scene.jpg`) and run
`npm run build`. Variants are cached, so rebuilds are incremental.

## Deploy

Docker multi-stage build, served by Nginx behind Traefik.

```bash
docker compose up -d            # local stack at http://jeremygautrais.localhost
```

Dockerfile targets:

- **local** — dev server with rebuild-on-change (port 4321)
- **release** — static site built and served via Nginx (port 80)

[sharp]: https://sharp.pixelplumbing.com/
