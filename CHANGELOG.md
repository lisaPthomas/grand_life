# Grand Life changelog

Significant production changes are recorded here. Use dates in ISO format and brief summaries of features, fixes, content and migration notes. Keep proposed work out of the release history until it has been approved and deployed.

## Unreleased

- Permanent repository documentation: architecture, AI development rules, design guidance and release history. Documentation-only change; no intended visual changes.

## 2026-12-22 — Grand Life v2

- Migrated the approved Grand Life Supper Club website (formerly published version 54) to this GitHub repository: 2,330 static deploy files verified against the source file hashes.
- Configured Netlify to publish `dist/` without a separate build command.
- Preserved the previous root-level site and Git history for reference.
- Opened and tested a separate Netlify Deploy Preview, then merged the approved v2 release to main (PR #1, merge commit `7808c62123cdfba0c23883c459a14f4a1c964282`).
- Verified that https://grandlifesupperclub.com/ loads the new catalog (217 suppers), including Worlds, Atlas, artwork editions, cooking guides, guest scaling, Weeknight/Weekend, Baby Grand and Meal Prep. Representative preview spot checks covered world navigation, supper details, a recipe and map; the live domain loaded successfully.
- No changes to Canva domain/DNS or hosting provider. GitHub is now the source of truth; the original ChatGPT-hosted copy is separate.
