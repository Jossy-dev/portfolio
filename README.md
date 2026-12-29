# Jossy Chidi’s portfolio

Vite builds the homepage, three engineering case studies and a custom 404 page as static HTML. JavaScript enhances the page with a theme switch, portrait controls and looping product simulations.

## Local development

Use Node 20 or newer. Run `npm ci` for a clean install, then `npm run dev`. Open the URL Vite prints.

- `npm test` builds the project and checks the generated pages, links, metadata and résumé references.
- `npm run build` produces the static site in `dist/`. Use `npm run preview` to inspect that build over HTTP.
- `npm run offline` refreshes a local copy in `offline/index.html`. Keep `offline/` beside `dist/` and rerun after rebuilding. Browser clipboard and storage behaviour can differ on disk.

## Editing

- Edit the homepage in `index.html`. Vite assembles shared HTML from `src/partials/` using `src/render.js`.
- Edit the project descriptions, case studies and career entries in `src/content.js`. Each case needs a matching entry in `work/<id>/index.html`, artwork and demo captions.
- `src/styles.css` loads the base, responsive and motion styles. `src/main.js` handles interaction.
- `resume/resume.html` is the résumé source. Print without browser headers or footers to refresh the downloadable PDF in `public/assets/`.
- `scripts/link-preview.html` is the source for the link preview image. Capture it at 1200 × 630 in Chrome, started with `--allow-file-access-from-files`, and save it as `public/assets/link-preview.jpg`.
- Serve the contents of `dist/` at the domain root with directory indexes and `404.html` for missing routes. Existing anchors and the public résumé path are retained.
