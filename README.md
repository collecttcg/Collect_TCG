# Collect TCG MY & SG

Public catalogue for **Collect TCG MY & SG**, a Malaysia and Singapore trading-card shop focused on One Piece cards, including vintage Carddass, graded slabs, and championship promos. Occasional listings from other TCGs can appear in the same catalogue.

Live site: https://collecttcg.github.io/Collect_TCG/

This repository is **Production**. New work is built and validated first in the Development repository, https://github.com/collecttcg/Collect_TCG_Dev, and is promoted here only after explicit approval. Production does not include Development-only features such as Collectibles.

The shop has no physical storefront and is not accepting consignment. Prices and availability can change; the live listings are the current record.

## Public site

Visitors can:

- Browse inventory, sold listings, reserved listings, favorites, and recently viewed cards
- Search and filter by game, grade or condition, language, era, series, and price, and use quick filters for slabs, raw, sealed, eBay-listed, vintage, trending, and newly added cards
- Sort by custom order, name, price, and recently sold
- Switch displayed prices among USD, MYR, and SGD
- Open card details, related cards, showcases, and giveaways
- Read public reviews and submit a review
- Use Contact to Buy for Malaysia and Singapore purchase enquiries, including supported international-shipping questions
- Open generated SEO card pages under `cards/`, the Hyper Battle collection page, `sitemap.xml`, and `robots.txt`
- Install the site as a PWA scoped to `/Collect_TCG/`

Favorites and recently viewed cards stay in the browser. The service worker caches the app shell and does not cache live listing or API responses.

The site uses a Supabase backend shared with Development.

## Repository layout

| Path | Purpose |
|---|---|
| `index.html`, `reviews/` | Production app shells |
| `src/` | Production JavaScript and styles |
| `assets/` | Local runtime images and icons |
| `cards/`, `collections/` | Generated public SEO pages |
| `seo-slugs.json`, `sitemap.xml`, `robots.txt` | Generated SEO index files |
| `sw.js`, `collect-tcg-manifest.webmanifest` | PWA service worker and manifest |
| `migrations/` | Supabase SQL history |
| `tools/` | SEO generation and repository checks |
| `tests/` | Node and browser checks |
| `release-manifests/` | Immutable release records |
| `docs/BACKUP-RECOVERY.md` | Rollback and backup notes |
| `COLLECT_TCG_BASELINE.md` | Current Production baseline |

There is no `package.json` and no `npm run validate` script.

## Validation

Run these from the repository root:

```bash
node --check sw.js
find src -name '*.js' -print0 | xargs -0 -n1 node --check
node --test tests/*.test.mjs
node tools/check-css.mjs
node tools/check-production.mjs
node tools/check-seo-workflow.mjs
node tools/generate-seo.mjs --production --self-test
```

## Release flow

Production versions use an independent `YYYY-MM-DD-vNN` counter. The current Production release is `2026-12-30-v05`, promoted from Development `2026-12-30-v07`.

A Production change is reviewed as a pull request against `main`. After merge, `.github/workflows/release-production.yml` validates the release, writes full and previous-to-new patch ZIPs, and records an immutable file in `release-manifests/`. Each manifest records the Production version, the previous Production version, and the Development source version and commit.

`.github/workflows/reconcile-baseline.yml` updates the marked GitHub state section of `COLLECT_TCG_BASELINE.md`. `.github/workflows/production-seo.yml` refreshes generated SEO card pages, the sitemap, and related SEO files. GitHub Pages deploys `main` to https://collecttcg.github.io/Collect_TCG/.

`production-last-known-good` is the rollback ref. The Production Release workflow advances it only after the packaged release commit is the deployed site and the checked live files match that commit.

To roll back, do not force-reset `main`. Restore the `production-last-known-good` website state as a new Production release, keep existing manifests, validate, package, deploy, and only then allow the rollback ref to advance. See `docs/BACKUP-RECOVERY.md`.

## Hosting

The site is hosted on GitHub Pages.

© Collect TCG MY & SG
