# Grand Life development instructions

These repository instructions apply to website work in this repo. Read [README.md](README.md) for the architecture and [DESIGN.md](DESIGN.md) for the brand.

## Scope and authority

- Use only the authorized `lisaPthomas/grand_life` repository. The latest `main` is authoritative; prior chats, old previews and the original ChatGPT-hosted Site may be stale.
- Production is https://grandlifesupperclub.com/. Netlify publishes the static `dist/` directory. Make changes in `dist/` unless explicitly working on root-level documentation, tooling or configuration; root-level legacy site files are not current production code.
- Treat the repo as public. Never add credentials, tokens, private source documents, personal data or account information. Only publish approved artwork and editorial data. Keep access restricted to this repo.
- Keep the existing hosting setup, custom domain, deployment configuration, and Git history intact. Don't create a replacement Site or alter domain/DNS/security settings as a workaround.

## Work process

1. Confirm the intended outcome; clarify material ambiguities. Read the current branch and relevant code/data before editing; do not assume cached source matches production.
2. Branch from current main. Name branches by purpose (e.g. `feature/atlas-navigation`, `fix/supper-artwork`, `content/january-suppers`, `docs/release-guide`).
3. Make only requested changes; preserve existing interactions, accessibility, mobile layouts, visual consistency, local storage behavior, and links. Don't add a framework or external dependency without a concrete need.
4. For content updates, verify the current spreadsheet/export and use exact `World|Supper` IDs. Keep catalog columns and associated covers, images, recipe/guide, family and world mappings consistent. World array indices power artwork and Atlas locations, so preserve mappings. A local CSV import is not a production data update.
5. Before review, validate changed JS syntax and JSON, inspect asset references, exercise the requested functionality, and test representative desktop/mobile sizes. Check no unintended layout overflow, clipping, image distortions, or broken navigation. For broad changes, spot-test the catalog, filters, Worlds panel/back navigation, Atlas, supper details, artwork carousel, recipe/shopping/game-plan, Weeknight/Weekend, Baby Grand, guest scaling, Saved, and Meal Prep. Do not claim unperformed tests.
6. Open a PR against main. Include a concrete summary, test results, any limitations, and the Netlify preview URL once ready. Preserve existing UI unless the owner specifically approves a redesign.
7. **Wait for explicit owner approval to merge/ship.** A successful preview alone is not production approval. Never merge a PR whose head has changed since approval without verifying it. No force-pushes or history rewrites.
8. After approval, merge, monitor the deployment, and verify the actual custom domain in a browser. If it fails, report the issue and avoid claiming production success. Update the changelog for meaningful releases.

## Content and design standards

Grand Life is a fictional hospitality universe, not a generic recipe catalog. Every world has an era, geography, mood, distinctive visual identity, food/drinks and music. Use the established art direction; don't invent unsupported factual details, erase meaningful world differences, or silently replace a menu/playlist. Preserve the three artwork modes (Club Scenes, Menu Prints, Record Sleeves).

Do not depend on Google Drive/Sheets, Spotify, or any external account being connected in every future chat. If a task requires an asset, sheet update or playlist that cannot be verified, ask for the relevant source or access rather than inventing it.
