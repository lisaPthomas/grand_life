# Grand Life Supper Club

Hospitality for imaginary worlds. Grand Life pairs themed supper clubs with menus, playlists, artwork and practical cooking guides.

- Production: https://grandlifesupperclub.com/
- Source of truth: https://github.com/lisaPthomas/grand_life (branch `main`)
- Hosting: Netlify project `beamish-youtiao-5dde3f`
- Domain registration/DNS: Canva. No DNS changes are needed for normal releases.
- Development rules: [AGENTS.md](AGENTS.md)
- Creative direction: [DESIGN.md](DESIGN.md)
- Release history: [CHANGELOG.md](CHANGELOG.md)

## Architecture

This is a static, buildless HTML/CSS/JavaScript website. Netlify publishes **`dist/`** via `netlify.toml`. No framework, npm install, API server or build command is required. The older root-level site and its pages/assets are retained for historical reference, but are not published by the current configuration. Make new website changes inside `dist/`, not the root-level `index.html` or `style.css`.

| File / folder | Purpose |
|---|---|
| `dist/index.html` | Layout, navigation, filters, dialogs and entry point |
| `dist/style.css` | Responsive styles, brand and artwork treatments |
| `dist/app.js` | Catalog/filtering, world navigation, cards, supper details, local storage, guides and weekly meal planning |
| `dist/atlas.js`, `dist/club-atlas.svg` | Map and editorial destination anchors |
| `dist/portions.js` | Serving and recipe scaling |
| `dist/data.json` | Catalog rows and world descriptions |
| `dist/art.json`, `dist/pics.json` | Artwork, cover, photo and world image mappings |
| `dist/guides.json`, `dist/family.json` | Guide and Baby Grand mappings |
| `dist/kitchen/`, `dist/weeknight/` | Full supper and adapted weeknight guide data |
| `dist/art/`, `dist/world-frames/`, `dist/figures/`, `dist/club-borders/`, `dist/club-press/`, `dist/meals/`, `dist/combo/` | Artwork and presentation assets |
| `dist/manifest.webmanifest`, icons and fonts | Home screen/web app presentation and local typography |

## Supper data

The website loads **bundled JSON**, not a live Google Sheets database. The Grand Life Supper sheet is the editorial planning source. A new sheet export must be reviewed and incorporated into the repository to update the public catalog. Collection settings also supports importing a compatible CSV locally in a browser, which does **not** update production or another person's device.

`data.json` contains `rows` (header first) and `worlds` (ordered names/descriptions). Preserve the header column order. The first 22 columns are the original menu and tag fields; Spotify Playlist and Baby Grand follow. Cross-file supper IDs use the exact string `World|Supper`. World artwork and Atlas locations also depend on indices in the worlds array: do not reorder it casually.

Check connected records and asset paths when renaming or adding suppers/worlds. Saved suppers, shopping checklists, CSV overrides and meal plans use browser local storage (`gl-` keys); they are not synchronized across browsers or domains.

## Develop locally

Clone the repository, create a short-lived branch from the latest main, then serve the static directory:

```sh
python3 -m http.server 8080 --directory dist
```

Open http://localhost:8080/ (do not open the HTML directly as a file; JSON fetches need HTTP). For JS changes, run `node --check dist/app.js`, `node --check dist/atlas.js` and/or `node --check dist/portions.js` as appropriate. Validate changed JSON and asset references, then spot-check desktop and mobile layouts.

## Release workflow

1. Start from the current `main`; read AGENTS and DESIGN first.
2. Create a branch named for the requested change. Keep the patch focused.
3. Change the proper source/data/assets and test.
4. Open a pull request into `main`. Netlify automatically produces a Deploy Preview for PRs.
5. Share the preview link and summary with the site owner. **Never merge production without explicit approval.**
6. After approval, merge the verified PR, monitor Netlify and open the actual production website to confirm the change.
7. Record significant releases in CHANGELOG.

If a release fails, stop and investigate. Do not switch DNS, publish a second production site or force-push main to compensate. Netlify's existing deploy history and Git history offer a rollback path; coordinate any rollback with the site owner.

The prior ChatGPT-hosted copy is not automatically synchronized. Always use GitHub for current production work.
