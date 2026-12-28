# Yebum Ko — Portfolio 2026

A static site with one small build step for shareable project pages. Projects, awards and profile content are maintained in `js/data.js` in this repository.
See `DESIGN.md` for the user flow, site structure, design tokens and the review-loop log.

## Run locally

```bash
python -m http.server 5178 --directory .
```
Open http://localhost:5178. Use a local server instead of opening the file directly (`file://`), because YouTube embeds need a real origin.

## Files

| Path | Role |
|---|---|
| `index.html` | Shell: nav, home sections, footer, modal |
| `css/style.css` | Design tokens (`:root`), components, responsive rules |
| `js/boot.js` | Runs inline in `<head>`: loads web fonts without blocking, opens shared project links cleanly |
| `css/intro-fonts.css`, `assets/fonts/intro-400.woff2` | Generated Pretendard subset for the first screen (`_work/intro-fonts.py`) |
| `js/data.js` | **All content**: projects, awards, experience, capabilities |
| `js/image-sizes.js` | Generated intrinsic dimensions for stable image layout and responsive sources |
| `js/deck-pages.js` | Generated page count and size of each presentation deck (`assets/decks/<key>/NN.webp`) |
| `js/making.js` | Making-of steps (planning, design, development) with intermediate results for the featured projects; `D.featured` in `data.js` picks the selected work |
| `js/app.js` | Composition root, hash router (`#/`, `#/index`, `#/work/<id>`), shared navigation and contact interactions |
| `js/showreel.js` | First-screen gallery: full-colour artwork, direct project selection and arrow-key navigation |
| `js/components/work-index.js` | Project list component: cards, animated discipline filters and layout control |
| `js/components/about.js` | Capability cards component |
| `js/components/recognition.js` | Awards and experience component |
| `js/components/project-detail.js` | Project detail, case study, media and image viewer component |
| `js/inquiry.js` | Project inquiry validation and FormSubmit form submission |
| `work/<id>/index.html` | Generated project page with static HTML and unique social/search metadata |
| `process/index.html` | Generated redirect from the removed Process page to the project list |
| `assets/img/*.webp` | Optimized images (`-sm` = 900px thumbnails) |
| `_work/` | Helper scripts: data extraction, image conversion, headless screenshots |
| `_source/` | Clone of the original repo (reference only; not needed to deploy) |

## Editing content

- **Add or edit a project**: add an object to `projects` in `js/data.js`. Media goes in `media.films` (YouTube or Drive ID), `media.decks` (Drive PDF ID), `media.images` (WebP filename without the extension) and `media.links`.
- **Project order and visibility**: all projects in `js/data.js` appear in Work; the grid sorts by newest year first, preserving array order within each year.
- **Story and metrics**: each project has its own `story` sections (`title`, `body`, optional `points`) in `js/data.js`; choose headings and order that suit the project. English sections are in `stories` in `js/i18n-en.js`. `metrics` is also in `js/data.js`. The `_work/` data builder is a legacy helper and does not include every later addition, including MATMI and Recognition updates. Running it over the current `js/data.js` would discard those additions.
- **Attached PDFs**: Drive file IDs in `media.decks` appear automatically in the panel next to the story. The Drive file must be shared as "Anyone with the link" for preview and download to work.
- **New images**: put the originals in `_source/img/` and run `python _work/opt.py` (it creates WebP files and fixes EXIF rotation).
- **Image dimensions**: after generating WebP files, run `python _work/generate-image-sizes.py` so cards reserve the correct space before images load.
- **Decks**: presentation decks are shown as page images, not PDFs, so there is no file to download. After adding a deck to `js/data.js`, run `python _work/render-decks.py` (Drive decks are fetched by id; a local PDF can be deleted once its pages exist).
- **Project pages**: after editing `js/data.js`, `index.html`, `css/style.css`, `js/boot.js` or `js/components/orbit-intro.js`, run `node _work/build-project-pages.mjs`. It updates all `/work/<id>/` pages, `/process/`, and `sitemap.xml`. Commit those generated files with the source changes.
- **First paint**: the home page carries its stylesheet, `js/boot.js`, `js/components/orbit-intro.js` and the orbit labels inside `index.html`, so it paints from a single response. Edit the source files, never the `inline:` blocks, then run `node _work/build-project-pages.mjs`; it refills the blocks and updates their CSP hashes. If it warns about missing intro glyphs, run `python _work/intro-fonts.py` and build again.
- **Component changes**: edit the matching file in `js/components/`. Each component receives content and shared helpers from `js/app.js` and owns its own rendering and DOM events. The site uses native ES modules, with no runtime framework or bundler. Regenerate the project pages if the HTML shell or script URL changes.
- **New external services**: update the Content Security Policy in `index.html` only for the domains the service needs.

## Deploy

### Git workflow

`main` is the published source of truth. Start each change from the current `origin/main` on a short-lived branch; do not keep developing on an older `codex/*` branch or push it directly to `main`.

```bash
git fetch origin main
git switch main
git pull --ff-only origin main
git switch -c change/short-description
```

Before opening a pull request, fetch `main` again, rebase the change branch if needed, then run `node _work/build-project-pages.mjs` and commit the generated `work/*/index.html` pages and `sitemap.xml` with the source. Run `git diff --check` and the regression test before merging. Merge one change at a time, then start the next branch from the new `main`. Keep uncommitted work in its own branch or worktree rather than switching a dirty `main`.

GitHub Pages publishes `main`. The generated project pages are derived files: resolve source changes in `js/data.js` and `index.html` first, then regenerate pages from the resolved version. Do not manually resolve each generated page or use a blanket `merge=ours` rule, which can drop content.

Run `node _work/build-project-pages.mjs` and upload the root folder as-is to GitHub Pages, Netlify or similar (you can leave out `_source` and `_work`).
Every project has a shareable, pre-rendered URL such as `/work/Neuroscape/` with its own canonical URL, image and description. The in-site gallery still uses fast hash navigation. `sitemap.xml` includes all pre-rendered pages.
The contact form submits directly to FormSubmit (no visitor mail app). FormSubmit first sends an activation email to `koyebum1@naver.com`; the recipient must confirm it before inquiries are forwarded. The service may show a CAPTCHA and thank-you page. PNG/JPG/PDF uploads are limited to one file of at most 10 MB. Form contents and attachments pass through FormSubmit. The site contains no SMTP credentials. After publishing, activate the endpoint and send a test inquiry from the production domain.

## Performance and regression checks

- Reel images load on demand: the first scene and next scene are prepared first. Scene changes wait for image decoding; rapid selections keep the latest choice. Hidden tabs and reduced-motion preferences pause playback.
- Project filters animate card exits and position changes, with reduced-motion support; detail navigation releases reveal observers and cancels stale scroll callbacks.
- Responsive image candidates and intrinsic dimensions come from the generated image-size inventory. Project galleries support keyboard controls and touch swipes.
- Guestbook submission has an in-flight guard. Server-side Firebase rules remain responsible for access and abuse prevention; client validation is not an authorization boundary.
- Run `node tests/regression.mjs` with Playwright installed and Microsoft Edge available. `PLAYWRIGHT_PATH` can point to an existing Playwright package. Set `TEST_BROWSER=chromium` to use Playwright Chromium instead of Edge. The test starts its own temporary local server and never submits guestbook entries.
- After changing JavaScript, update its version query in `index.html` before publishing to invalidate browser caches.
