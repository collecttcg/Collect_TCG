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

Public card reads use the public catalogue columns. PSA certificate numbers, owner notes, holding strategy, and other owner-only fields are not part of that public read.

Favorites and recently viewed cards stay in the browser. The service worker caches the app shell and does not cache live listing or API responses.

Analytics records website visits and qualified card views through Supabase. Owner Insights can exclude a device so those visits are not counted. Public pages do not expose owner analytics.

## Owner tools

Owner Mode requires a signed-in session and a successful server check of `public.is_app_owner()`. Database access for owner data is enforced by Supabase row-level security. A buyer-preview toggle can hide owner controls without signing out.

Owner tools in this Production site include:

- Add and edit cards, including an optional Rarity field. A blank rarity stays blank. Existing rows stored as `Common` keep that value until an owner changes it.
- Private listing URLs stored as marker lines in `public.card_owner_private.notes`: `Facebook listing URL:`, `Carousell MY listing URL:`, and `Carousell SG listing URL:`. Those lines are owner-only and are not written into public card pages, SEO pages, the sitemap, or feeds.
- Private owner notes, tags, holding strategy, and grading certificate numbers. Public grading can show company, grade, and population without the certificate number.
- Inventory tools for bulk price, metadata, status, and images; catalogue audit; image health; recent activity; edit history; and invoices
- Owner Collection and Hidden Listings
- Photo watermarks: Logo + CTA + QR, Logo only, and CTA + QR only, with a separate clean original. Logo-only downloads skip the error-comparison photo. PSA barcode and certificate areas can be hidden on a photo.
- PSA population sync through the `refresh-psa-pop` function
- Card scanner and market-price research through the Production `scan-card-ai` function
- Owner photo library, QR generator, CSV/JSON export, eBay messages, eBay ban list, and eBay listing status
- Owner Insights for qualified views and related demand

Invoices are an owner tool. Invoice PDFs are stored in a private bucket shared with Development. This README does not document buyer or seller details.

## Post generators

Owner Post Generator (`#/fb-tools`) includes eBay, Facebook, and Carousell modes, plus card-list, card-drop, and giveaway post helpers.

**eBay.** Builds a listing title and item specifics from the card record.

**Facebook.** Builds sales, sold, and collection posts, with image ZIP download.

**Carousell.** Builds a Malaysia title of up to 255 characters. Singapore output is split into copy boxes with hard limits: Character (Others) 40, Set (Others) 40, Game (Others) 30, Card Number 20, Rarity 30, Year 15, Grade (Others) 20, and Cert Number 20. The description includes `[Shipping Rules]` 1–6. The photo ZIP keeps at most 10 photos, skips PSA certificate scans, drops near-duplicates, and tops the selection back up to 10. On a 1st Stage Error card, the comparison photo is always included and placed last. Lot cards keep the lot count in Character, Set, Card Number, and the Malaysia title. Rarity uses an owner-set value when it is not `Common`; otherwise it is derived from whole tokens in the card name, including `P-xxx` codes as Promo. Hyper Battle codes such as `C399` and `S96` are not treated as rarity. If nothing matches, rarity stays blank and the Singapore preview omits that segment.

Carousell certificate numbers come from the owner-only grading record. They are not taken from the public catalogue columns.

## Supabase

Production and Development share one Supabase backend. The browser uses the public anon client. Owner reads and writes depend on a signed-in owner session, `public.is_app_owner()`, and row-level security. Privileged database credentials are not stored in this repository.

Objects referenced by Production code or checked-in SQL include:

| Kind | Names |
|---|---|
| Tables | `cards`, `card_owner_private`, `card_image_variants`, `card_edit_history`, `giveaways`, `showcases`, `ebay_banlist`, `ebay_feedback_dev`, `card_discovery_views` |
| Functions | `is_app_owner`, `get_owner_cards`, `get_public_seo_cards`, `get_public_sold_order`, `get_public_reviews`, `submit_review`, `get_public_trending_cards_7d`, collection and inventory order functions, qualified-view and discovery functions, giveaway engagement functions |
| Edge functions | `scan-card-ai`, `record-card-view`, `refresh-psa-pop` |
| Storage buckets | `card-images`, `giveaway-images`, `showcase-thumbnails`, `owner-card-photo-library-dev`, `owner-invoices-dev` |

`cards.grading_private` holds owner certificate data. Public catalogue selects do not request that column.

SQL history lives in `migrations/` and `migrations/2026/`. A migration file in Git does not by itself prove that the migration was applied. Git does not back up database rows.

Anonymous visitors can read public catalogue, review, showcase, and giveaway data allowed by RLS. Owner-only tables, private buckets, Insights functions, and invoice files require an owner session.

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
node tools/check-post-generator-titles.mjs
node tools/check-private-facebook-listing.mjs
node tools/check-owner-login.mjs
node tools/check-facebook-ebay-post.mjs
node --test tools/check-details-post-actions.mjs
node tools/generate-seo.mjs --production --self-test
```

The Production Release workflow also runs privacy, invoice, PWA, and layout checks before packaging.

## Release flow

Production versions use an independent `YYYY-MM-DD-vNN` counter. The current Production release is `2026-12-30-v05`, promoted from Development `2026-12-30-v07`.

A Production change is reviewed as a pull request against `main`. After merge, `.github/workflows/release-production.yml` validates the release, writes full and previous-to-new patch ZIPs, and records an immutable file in `release-manifests/`. Each manifest records the Production version, the previous Production version, and the Development source version and commit.

`.github/workflows/reconcile-baseline.yml` updates the marked GitHub state section of `COLLECT_TCG_BASELINE.md`. `.github/workflows/production-seo.yml` refreshes generated SEO card pages, the sitemap, and related SEO files. GitHub Pages deploys `main` to https://collecttcg.github.io/Collect_TCG/.

`production-last-known-good` is the rollback ref. The Production Release workflow advances it only after the packaged release commit is the deployed site and the checked live files match that commit.

To roll back, do not force-reset `main`. Restore the `production-last-known-good` website state as a new Production release, keep existing manifests, validate, package, deploy, and only then allow the rollback ref to advance. See `docs/BACKUP-RECOVERY.md`. That note’s older statement that the SEO workflow advances the rollback ref is out of date; the Production Release workflow performs that step.

## Hosting

The site is hosted on GitHub Pages.

© Collect TCG MY & SG
