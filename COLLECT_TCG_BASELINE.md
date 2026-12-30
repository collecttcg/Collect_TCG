# Collect TCG Current Baseline

<!-- BEGIN AUTOMATED BASELINE STATE -->
## GitHub state

- Development latest non-baseline commit: `ab2d182bf88dc4997940921b947b32897cf8d076`.
- Production latest non-baseline commit: `581ff185b07ab4641e0f4686d64e595247a2813d`.
- Production rollback ref: `3494474dac24ec7ec84f71ace90a17df4b1f3fc6`.
- Latest local release manifest: [`2026-12-30-v04`](release-manifests/2026-12-30-v04.txt) from `d1beda5dbc3bb8106eeb2ed30697dfe4ca41f704`.
- Latest local change: `b938c0a706f0420651e678954c2aa8701775b9fc` · Production 2026-12-30-v05: Rarity field and Carousell rarity detection.

This section records GitHub state. The release manifest and workflow results determine validation and deployment status.
<!-- END AUTOMATED BASELINE STATE -->

## Production 2026-12-30-v05 · Rarity field and Carousell rarity detection from Development 2026-12-30-v07

Promotes approved Development `2026-12-30-v07` (`7196bb844cbc7c0b389642e6ad2254800d2bb5d2`, PR head `bc94af89711a781464243c4a32f287b1ad209fcf`) over Production `2026-12-30-v04`. Owner add and edit forms gain an optional Rarity input. The field loads the stored value, including a legacy `Common`, and saves the trimmed owner entry. Blank saves as null. `dbToCard` keeps a blank rarity as `""`, and `cardToDb` no longer writes `Common` for a blank value. Existing stored rows are not rewritten.

Carousell rarity uses an owner-set value when it is non-empty and not `Common`. Otherwise it derives a whole-token rarity from the card name: SEC, SP, SR, L or LEADER, TR, Promo, R, UC, then C. OPCG codes such as `P-028` map to Promo. Hyper Battle codes such as `C399` and `S96` are not treated as rarity. If nothing matches, rarity is blank and the SG preview omits that segment. MY titles do not include rarity. Public card details, the SEO generator, inventory filters, and the other post generators do not print rarity, so a blank value does not show `undefined` or `Common`. Production does not include the Dev-only Collectibles listing type, and this promotion does not add Collectibles helpers, imports or title branches. Cache-busting uses `2026-12-30-v05` on the affected import chain, `index.html`, `reviews/index.html` and generated card pages. Foundation CSS uses `carousell=2026-12-30-v05`. CSS `pwa` / `safe-area` query values stay at `2026-12-26-v02` and `filters=2026-12-28-v02`. The Production service worker cache is `collect-tcg-pwa-2026-12-30-v05` under `/Collect_TCG/`. Production analytics, scanner endpoint `scan-card-ai`, `record-card-view`, PWA scope, SEO pages and retained contracts are preserved. Dev-only paths, Dev scanner endpoints, Collectibles and `reference/cn-tournament-cards/` are not promoted.

SQL: Not required.

This note is the engineering record for the open review PR. Production Release packaging, Pages deployment and `production-last-known-good` advancement wait for merge. Previous Production rollback remains `3494474dac24ec7ec84f71ace90a17df4b1f3fc6` until this release deploys. Local Production checks passed: `node --check` on changed JS and all `src/**/*.js`, 47 Node tests including Carousell rarity detection and catalogue blank-rarity mapping, CSS checks, retained Production contracts, SEO workflow guard, Post Generator title checks, and the private Facebook/Carousell listing check. Stored `Common` with no rarity token produced a blank Carousell rarity. Hyper Battle codes `C399` and `S96` stayed blank. Owner-set `SEC` won over a blank derived value. `npm run validate` is not defined in Production because the repository has no `package.json`. Native Safari and a live owner session were not tested.

## Production 2026-12-30-v04 · private Carousell links and Error comparison auto-pick from Development 2026-12-30-v06

Promotes approved Development `2026-12-30-v06` (`fd20a9e20cc8f1041b869c5cd159aaf57f3a216e`, PR head `f24b2887b4d8d8aa4ecc579282f0d662e0622b19`) over Production `2026-12-30-v03`. Owner card add and edit forms gain private Carousell MY and Carousell SG listing URL fields beside the existing Facebook listing URL. The values are stored as marker lines in `public.card_owner_private.notes`: `Facebook listing URL: https://...`, `Carousell MY listing URL: https://...` and `Carousell SG listing URL: https://...`. No new columns and no SQL. `splitOwnerPrivateListingNotes` and `ownerNotesWithListingUrls` keep free-text notes, including price-negotiability text, separate from those markers. Clearing one field removes only that line. Legacy Facebook-only notes still load. MY URLs must be `https://` on `carousell.com.my` or `www.carousell.com.my`. SG URLs must be `https://` on `carousell.sg` or `www.carousell.sg`. Inventory owner filters add With/Without Carousell MY link and With/Without Carousell SG link, loaded only in owner mode from `card_owner_private`. Public card columns, public card details, generated SEO pages, the sitemap and feeds do not include the marker lines.

1st Stage Error cards whose comparison photo has a generic storage filename now keep that last photo in the Carousell 10-photo auto-pick and place it last. Named comparison filenames still match as before. Non-Error cards are unchanged. Logo-only ZIP download skips the comparison photo. Production does not include the Dev-only Collectibles listing type, and this promotion does not add Collectibles helpers, imports or title branches. Cache-busting uses `2026-12-30-v04` on the affected import chain, `index.html`, `reviews/index.html` and generated card pages. Foundation CSS uses `carousell=2026-12-30-v04`. CSS `pwa` / `safe-area` query values stay at `2026-12-26-v02` and `filters=2026-12-28-v02`. The Production service worker cache is `collect-tcg-pwa-2026-12-30-v04` under `/Collect_TCG/`. Production analytics, scanner endpoint `scan-card-ai`, `record-card-view`, PWA scope, SEO pages and retained contracts are preserved. Dev-only paths, Dev scanner endpoints, Collectibles and `reference/cn-tournament-cards/` are not promoted.

SQL: Not required.

This note is the engineering record for the open review PR. Production Release packaging, Pages deployment and `production-last-known-good` advancement wait for merge. Previous Production rollback remains `ed79cc9be4980bc92daf7b354064839b88abf661` until this release deploys. Production `main` also includes the later baseline reconcile commit `7da46910db2d18629d21d36af93244d30e47cc91`, which this branch preserves. Local Production checks passed: `node --check` on changed JS and all `src/**/*.js`, 46 Node tests including private Carousell listing URL round-trip and 1st Stage Error comparison auto-pick, CSS checks, retained Production contracts, SEO workflow guard, Post Generator title checks, and the private Facebook/Carousell listing check. The ERROR STRAW HAT CREW fixture kept photo 15 last in a 10-photo auto-pick. Public card columns, the generated S01 SEO page and the sitemap did not contain the private marker lines. `npm run validate` is not defined in Production because the repository has no `package.json`. Native Safari and a live owner session were not tested.

## Production 2026-12-30-v03 · Carousell lot Character/Set/title outputs from Development 2026-12-30-v05

Promotes approved Development `2026-12-30-v05` (`c237128b0048ea7ddd7a20338dc21a35810421a5`, PR head `08832acf81cb0b5a5382b0ecbde462d369a49832`) over Production `2026-12-30-v02`. Owner FB tools Carousell Post (`#/fb-tools?mode=carousell`) no longer gives lot cards Character values such as `OF 36`. Character parses counts from `LOT OF 36`, `LOT 8`, `36 CARD LOT`, `27 CARDS LOT`, `IC LOT (64 CARDS)` and `281 LOT`. Lots with no character names use a descriptive Character such as `Hyper Battle Lot 36 Cards`. Lots with character names keep the names and the count, trimming names rather than the count to stay within 40. Character never starts with `OF`, `THE`, `AND`, `&`, `-` or `(`. Set (Others) keeps the lot series or stage, for example `Grand Line Compilation 1`, `2nd Stage` or `Grand Box 5`. Card Number normalizes codes such as `C44, S09, ETC` to `C44 S09 ETC` within 20 characters. The MY title reads as game, set or stage, year, `36 CARD LOT` and codes, without `OF 36`. The SG preview uses those same fields. Production does not include the Dev-only Collectibles listing type, and this promotion does not add Collectibles helpers, imports or title branches. The generator remains owner-only and read-only. Cache-busting uses `2026-12-30-v03` on the affected import chain, `index.html`, `reviews/index.html` and generated card pages. Foundation CSS uses `carousell=2026-12-30-v03`. CSS `pwa` / `safe-area` query values stay at `2026-12-26-v02` and `filters=2026-12-28-v02`. The Production service worker cache is `collect-tcg-pwa-2026-12-30-v03` under `/Collect_TCG/`. Production analytics, scanner endpoint `scan-card-ai`, `record-card-view`, PWA scope, SEO pages and retained contracts are preserved. Dev-only paths, Dev scanner endpoints, Collectibles and `reference/cn-tournament-cards/` are not promoted.

SQL: Not required.

This note is the engineering record for the open review PR. Production Release packaging, Pages deployment and `production-last-known-good` advancement wait for merge. Previous Production rollback remains `7622cc6bcf77768b2658e42677cca4856f18ab51` until this release deploys. Local Production checks passed: `node --check` on changed JS and all `src/**/*.js`, 41 Node tests including Carousell lot Character/Set/title coverage, CSS checks and retained Production contracts. Node fixtures produced LOT OF 36 Character `Hyper Battle Lot 36 Cards`, Set `Grand Line Compilation 1`, Card Number `C399 S96`, MY title `ONE PIECE CARDDASS HYPER BATTLE Grand Line Compilation 1 2001 36 CARD LOT C399 S96`; and LOT 8 Character `Hyper Battle Lot 8 Cards`, Set `2nd Stage`, Card Number `C44 S09 ETC`, MY title `ONE PIECE CARDDASS HYPER BATTLE 2nd Stage 2000 8 CARD LOT C44 S09 ETC`. `npm run validate` is not defined in Production because the repository has no `package.json`. Native Safari and a live owner session were not tested.

## Production 2026-12-30-v02 · Carousell auto-pick fills 10 from Development 2026-12-30-v04

Promotes approved Development `2026-12-30-v04` (`682171f35c3e3a4de0fffbf4b695b90f3fabbf5b`, PR head `3deadc61be5d6aad4219f28b3f7ce32a42811b33`) over Production `2026-12-30-v01`. Owner FB tools Carousell Post (`#/fb-tools?mode=carousell`) now tops smart auto-pick back up to 10 photos after PSA cert-scan skip and near-duplicate drop. Auto-pick keeps photos #1 and #2, keeps lot collage and final standalone rules, and keeps the Error comparison photo selected and last, counting toward 10 as 9 plus comparison. After dropping near-duplicates, it fills remaining slots with the next eligible photos in website order, then restores previously dropped near-duplicates only as a last resort, until 10 or until eligible photos run out. **Download Carousell photos (ZIP)** stays disabled with `Preparing photo selection…` until hashing finishes or the 8-second `CAROUSELL_PHOTO_HASH_TIMEOUT_MS` timeout fires and any saved selection is applied. The ZIP then uses exactly that settled selection. Image load failures time out after 8 seconds so the button cannot stay disabled forever. Production does not include the Dev-only Collectibles listing type, and this promotion does not add Collectibles helpers, imports or title branches. The generator remains owner-only and read-only. Photo selection stays in browser `localStorage` key `collect_tcg_carousell_photo_selection_v1` and is not written to Supabase. Cache-busting uses `2026-12-30-v02` on the affected import chain, `index.html`, `reviews/index.html` and generated card pages. Foundation CSS uses `carousell=2026-12-30-v02`. CSS `pwa` / `safe-area` query values stay at `2026-12-26-v02` and `filters=2026-12-28-v02`. The Production service worker cache is `collect-tcg-pwa-2026-12-30-v02` under `/Collect_TCG/`. Production analytics, scanner endpoint `scan-card-ai`, `record-card-view`, PWA scope, SEO pages and retained contracts are preserved. Dev-only paths, Dev scanner endpoints, Collectibles and `reference/cn-tournament-cards/` are not promoted.

SQL: Not required.

This note is the engineering record for the open review PR. Production Release packaging, Pages deployment and `production-last-known-good` advancement wait for merge. Previous Production rollback remains `7c7587f517c5792741484a364bb9e01a7c35628e` until this release deploys. Local Production checks passed: `node --check` on changed JS and all `src/**/*.js`, 40 Node tests including Carousell auto-pick fill-to-10 and settled ZIP coverage, CSS checks, retained Production contracts, and a synthetic Chromium fixture against Production root files with a 12-photo raw Error Luffy C02 card and no live analytics traffic. At 1280×800 and 390×844 the photo grid showed `10 / 10 selected`, kept photos #1 and #2, and kept the Error comparison photo last. `npm run validate` is not defined in Production because the repository has no `package.json`. Native Safari and a live owner session were not tested.

## Production 2026-12-30-v01 · Carousell generator from Development 2026-12-30-v03

Promotes approved Development `2026-12-30-v03` (`bb8b53ed20da1babaa9da526ac32fd71ef080f36`, PR head `3a73284b63723f1255e3c6d43ad156eefaebec34`) over Production `2026-12-28-v02`. This Production version also contains the earlier Development `2026-12-30-v01` and `2026-12-30-v02` Carousell work. Owner FB tools Carousell Post (`#/fb-tools?mode=carousell`) keeps the 255-character title box, now labelled `Carousell MY title`, and adds per-field Copy boxes for the live Carousell SG sell form. SG has no editable title and auto-builds `[Grade ·] Character · Card Number · Rarity · Set`. Each field has a live `n / max` counter, `maxlength`, and word-boundary clipping: Character (Others) 40, Set (Others) 40, Card Number 20, Rarity 30, Year 15, and for slabs only Grade (Others) 20 and Cert Number 20. Year keeps digits, symbols and spaces only. Character prefers `ERROR` / `1st Stage` then the character name and a short descriptor, and it does not repeat the card number or grade. Set is a concise name such as `Carddass Hyper Battle` or `ST01 PB Storage Box`. A read-only `Carousell SG title preview` composes the SG title from the current field values. Grade and Cert hide for raw cards. Card-only fields hide for giveaways. Titles still reuse the existing eBay listing title builder, add grade such as `PSA 10`, keep English/Latin letters only, and drop repeated words. Copy Full Post and Prepare Carousell Post copy the MY title separately above the description; the description still starts with `NO TRADE, ONLY SELL` and `[Product Details]`. The numbered COD / meet-up rules block is removed. `[Important Notes]` no longer includes the COD-only bullet. English and localized descriptions add `[Shipping Rules]` 1–6 and negotiation rule 3 `Once a price is agreed, any backout will result in being blacklisted from future dealings.` Download Carousell photos (ZIP) uses Logo-only images, smart auto-pick capped at 10, thumbnail swap, and browser `localStorage` key `collect_tcg_carousell_photo_selection_v1` for Save selection / Reset to auto-pick. Production already uses the `collect_tcg_` storage prefix, so the Dev key is unchanged. Production Logo-only placement is the same v2 path promoted in `2026-12-28-v01`. Giveaway prizes use the same title and Character paths. Production does not include the Dev-only Collectibles listing type, and this promotion does not add Collectibles helpers, imports or title branches. Cert numbers remain in owner-only `public.cards.grading_private`. Production `CARD_PUBLIC_COLUMNS_BASE` does not include `grading_private`. Owner load uses `get_owner_cards`, and `dbToCard` copies those private certs onto in-memory grading rows without keeping `grading_private` on the card. This owner tool reads `grading_private` when present and otherwise uses that owner-merged cert. Public fetches never include `grading_private`, so buyer cards keep an empty cert. Card details show a cert only in owner mode. The cert is not written into the MY title, listing description, SG preview, SEO output, or public catalogue columns. The generator remains owner-only and read-only. Photo selection is not written to Supabase. Card Owner, Holding Strategy, cost and partner names stay out of the generated text. Collection (NFS) cards are not rewritten. eBay Listing, Single Card Post and other generators are unchanged. Cache-busting stays at `2026-12-30-v01` on the affected import chain, `index.html`, `reviews/index.html` and generated card pages. Foundation CSS keeps `carousell=2026-12-30-v01`. CSS `pwa` / `safe-area` query values stay at `2026-12-26-v02` and `filters=2026-12-28-v02`. The Production service worker cache is `collect-tcg-pwa-2026-12-30-v01` under `/Collect_TCG/`. Production analytics, scanner endpoint `scan-card-ai`, `record-card-view`, PWA scope, SEO pages and retained contracts are preserved. Dev-only paths, Dev scanner endpoints, Collectibles and `reference/cn-tournament-cards/` are not promoted.

SQL: Not required.

This note is the engineering record for the open review PR. Production Release packaging, Pages deployment and `production-last-known-good` advancement wait for merge. Previous Production rollback remains `3429430169de6bfd8c96e17cd951f7eef7817e88` until this release deploys. Local Production checks passed: `node --check` on changed JS and all `src/**/*.js`, 40 Node tests including Carousell MY title, per-field SG outputs, shipping-rule and photo-pick coverage, CSS checks, retained Production contracts, and a synthetic Chromium fixture against Production root files with a PSA 10 NAMI card and no live analytics traffic. At 1280×800 and 390×844 the preview showed MY title `ONE PIECE PB Storage Box 2024 NAMI ST01-007 PSA 10` with counter `50 / 255`, SG preview `PSA 10 · NAMI · ST01-007 · Common · ST01 PB Storage Box`, Grade `PSA 10`, Cert `156757773`, a photo grid with cert scans skipped, and `[Shipping Rules]` 1–6. `npm run validate` is not defined in Production because the repository has no `package.json`. Native Safari and a live owner session were not tested.

## Production 2026-12-28-v02 · Active filters stay above the card grid

Promotes approved Development `2026-12-28-v01` (`60dbb2a65f74e1aed58ca38aa68787f1df9ece6e`, manifest `3e71e6b82f57779dca5e03fc56dc40d74f3ef5a2`) over Production `2026-12-28-v01`. On mobile Inventory and Sold, tapping a category such as Newly Added showed the Active filters bar overlapping the first row of cards, with an empty gap between the search/SORT/FILTERS/USD controls and the grid. The Active filters bar is `position: relative` so it stays in document flow, but a leftover safe-area rule still applied `top: calc(var(--mobile-header-h) + var(--safe-top))`. That offset moved the bar down by the sticky header height without reserving extra layout space, so the chips painted over the cards. The bar now keeps `position: relative` and `top: auto` and remains in normal flow, pushing the grid down for one chip or a wrapping chip row. Sticky header and controls, iOS safe-area padding, and Sold layout are unchanged. Cache-busting uses `2026-12-28-v02` on the affected import chain, `index.html`, `reviews/index.html` and generated card pages. CSS keeps `safe-area=2026-12-26-v02` and adds `filters=2026-12-28-v02`. The Production service worker cache is `collect-tcg-pwa-2026-12-28-v02` under `/Collect_TCG/`. Production analytics, scanner endpoint `scan-card-ai`, `record-card-view`, PWA scope, SEO pages and retained contracts are preserved. Dev-only paths, Dev scanner endpoints and `reference/cn-tournament-cards/` are not promoted.

SQL: Not required.

This note is the engineering record for the open review PR. Production Release packaging, Pages deployment and `production-last-known-good` advancement wait for merge. Previous Production rollback remains `2f735dd04cd2d6ec2f34fe2d57d0a34014f11211` until this release deploys. Local Production checks passed: `node --check` on every changed JS file and all `src/**/*.js`, 31 Node tests, CSS checks, retained Production contracts, SEO self-test, and a synthetic Chromium fixture against Production root files with mocked catalogue data and no live analytics traffic. At 390×844, Newly Added measured `activeFiltersBar.bottom=455.2` and `firstCard.top=462.2` (gap 7px, `position: relative`, computed `top: 0px`). Wrapped multi-row chips grew the bar to height 371 with `bar.bottom=768.0` and `firstCard.top=775.0`. Sold Raw measured `bar.bottom=257.0` and `firstCard.top=264.0`. Clearing with × or Clear all hid the bar. Desktop 1280×800 Newly Added measured `bar.bottom=519.0` and `firstCard.top=526.0`. `npm run validate` is not defined in Production because the repository has no `package.json`. Native Safari and a live owner session were not tested.

## Production 2026-12-28-v01 · Background-agnostic Logo-only corner placement

Promotes approved Development `2026-12-27-v03` (`f5c95741c510bc7184d6bd789d68d7a4f392126f`, manifest `5472fc30f0ff40fba62350a59e20337c13d808da`) over Production `2026-12-27-v02`. Logo only still places the Collect TCG logo automatically when the owner has not used Move watermark. The renderer no longer assumes a dark mat and no longer extends the canvas. It box-smooths the photo into coarse blocks so woven-mat texture and small glare highlights average out, then flood-fills open background from smooth border blocks using local homogeneity, macro-gradient and saturation-structure checks. Colorful or structured card corners stay foreground even when a close-up card occupies two or three edges. The four corners are scanned at the normal logo size first, then the logo scales down within a readable range until it fits a clear corner with padding and zero card overlap. If even the minimum readable size cannot fit, the photo is left completely unwatermarked at the original dimensions. Photo Editor Logo only, bulk Logo only, and Generate eBay Post / eBay Listing Logo-only downloads all use this path. Move watermark still honors an explicit owner position. Hide PSA info, Undo hide, rotation, and mode switching still redraw from the clean stored original, so repeated switches do not stack logos. Original-marked photos and Error comparison photos, including filenames or URLs containing `error-comparison` or `Hyper-Battle-Pre-Errata-Error-Comparison`, stay unwatermarked in eBay generator downloads. Website display photos and Facebook downloads are unchanged. Cache-busting uses `2026-12-28-v01` on the affected import chain, `index.html`, `reviews/index.html` and generated card pages. CSS `pwa` / `safe-area` query values stay at `2026-12-26-v02`. The Production service worker cache is `collect-tcg-pwa-2026-12-28-v01` under `/Collect_TCG/`. Production analytics, scanner endpoint `scan-card-ai`, PWA scope, SEO pages and retained contracts are preserved. Dev-only paths, Dev scanner endpoints and `reference/cn-tournament-cards/` are not promoted.

SQL: Not required.

This note is the engineering record for the open review PR. Production Release packaging, Pages deployment and `production-last-known-good` advancement wait for merge. Previous Production rollback remains `4880daec6be0609eb4131a1ae4416962ddfd6a76` until this release deploys. Local Production checks passed: `node --check` on every changed JS file and all `src/**/*.js`, 31 Node tests covering Logo-only placement, watermark style, eBay Logo-only ZIP, PWA and Inventory Tools, CSS checks, retained Production contracts, SEO self-test and regeneration of 500 public card pages, and a synthetic Chromium fixture against Production root files. The fixture confirmed a single card uses an open top-right corner with original dimensions and zero card overlap, a wood-table photo places a scaled logo without a strip, a 6-card grid occupying all four corners stays completely unwatermarked at 1200×900, Logo only redraws from the clean original keep `switchDiff = 0`, and Error comparison / Original-marked photos stay unwatermarked. `npm run validate` is not defined in Production because the repository has no `package.json`. Native Safari and a live owner session were not tested.

## Production 2026-12-27-v02 · Automatic non-overlapping Logo-only placement

Promotes approved Development `2026-12-27-v02` (`52c61974c1c89199bd88013b6055352159b769f8`, manifest `cf84d1f7fb078eecad1ddddb3270433e9e773c81`) over Production `2026-12-27-v01`. Logo only now places the Collect TCG logo automatically when the owner has not used Move watermark. The renderer samples the photo's dark-mat border and scans all four corners, preferring top-right, then the cleanest remaining clear corner. A corner is used only when the logo box plus safety padding is open dark-mat space. If every corner is occupied, the canvas grows by a slim bottom strip filled with the sampled dark-mat color, or `#1a1b1e` when no dark mat is found. The original photo is copied intact above that strip and the logo is drawn on the strip, with zero card overlap. Photo Editor Logo only, bulk Logo only, and Generate eBay Post / eBay Listing Logo-only downloads all use this path. Move watermark still honors an explicit owner position. Hide PSA info, Undo hide, rotation, and mode switching still redraw from the clean stored original, so repeated switches do not stack logos or extra strips. Original-marked photos and Error comparison photos, including filenames or URLs containing `error-comparison` or `Hyper-Battle-Pre-Errata-Error-Comparison`, stay unwatermarked in eBay generator downloads. Website display photos and Facebook downloads are unchanged. Cache-busting uses `2026-12-27-v02` on the affected import chain, `index.html`, `reviews/index.html` and generated card pages. CSS `pwa` / `safe-area` query values stay at `2026-12-26-v02`. The Production service worker cache is `collect-tcg-pwa-2026-12-27-v02` under `/Collect_TCG/`. Production analytics, scanner endpoint `scan-card-ai`, PWA scope, SEO pages and retained contracts are preserved. Dev-only paths, Dev scanner endpoints and `reference/cn-tournament-cards/` are not promoted.

SQL: Not required.

This note is the engineering record for the open review PR. Production Release packaging, Pages deployment and `production-last-known-good` advancement wait for merge. Previous Production rollback remains `55907e5250cc8ea1e95f53f02bb9d754a06d8d77` until this release deploys. Local Production checks passed: `node --check` on every changed JS file and all `src/**/*.js`, 27 Node tests covering Logo-only placement, watermark style, eBay Logo-only ZIP, PWA and Inventory Tools, CSS checks, retained Production contracts, SEO self-test, and a synthetic Chromium fixture against Production root files. The fixture confirmed a single card uses the empty top-right corner with no strip and zero card overlap, a 6-card grid occupying all four corners adds a matching bottom strip while keeping every card intact, Logo only → Logo only redraws keep `switchDiff = 0`, and Error comparison / Original-marked photos stay unwatermarked. `npm run validate` is not defined in Production because the repository has no `package.json`. Native Safari and a live owner session were not tested.

## Production 2026-12-27-v01 · Logo only watermark and eBay Logo-only downloads

Promotes approved Development `2026-12-27-v01` (`4aad8ebea9dfa451bf134e4e1ec90b7822d6afed`, manifest `044c91cce53c683ee1fe721ef0bb3dd0ef584351`) over Production `2026-12-26-v02`. The Add/Edit card photo editor now offers **Logo only** beside Logo + CTA + QR, CTA + QR only, and Original. Logo only draws the Collect TCG logo with no CTA banner, URL or QR code. Mode switching, Move watermark, Hide PSA info / Undo hide, and rotation redraw from the clean original, including any PSA privacy mask and the session logo position. Per-card and all-listing bulk controls include Logo only. Saved style `logo` is stored on `card_image_variants.watermark_style`. Generate eBay Post / eBay Listing downloads render each photo from the stored clean original with the logo only, keep Hide PSA masks, use the default logo corner because watermark position is not saved after the editor session, omit CTA/URL/QR and the Inventory QR file, and do not reuse a website Logo + CTA + QR or Logo only display file. Website listing photos keep the owner's saved mode. Facebook generator downloads are unchanged. Cache-busting uses `2026-12-27-v01` on the affected import chain, `index.html`, `reviews/index.html` and generated card pages. CSS `pwa` / `safe-area` query values stay at `2026-12-26-v02`. The Production service worker cache is `collect-tcg-pwa-2026-12-27-v01` under `/Collect_TCG/`. Production analytics, scanner endpoint `scan-card-ai`, PWA scope, SEO pages and retained contracts are preserved. Dev-only paths, Dev scanner endpoints and `reference/cn-tournament-cards/` are not promoted.

SQL status: Applied and verified on shared project `cbzytysxtdcqxuckspye` as migration `20261227110553` (`2026_12_27_v01_card_image_watermark_logo`). `card_image_variants_watermark_style_check` allows `null`, `'full'`, `'website'` and `'logo'`, `convalidated = true`, RLS enabled, 4 owner policies and 5,418 rows intact. This Production release records `migrations/2026/2026-12-27-v01-CARD-IMAGE-WATERMARK-LOGO.sql` and does not re-apply SQL.

This note is the engineering record for the open review PR. Production Release packaging, Pages deployment and `production-last-known-good` advancement wait for merge. Local Production checks passed: `node --check` on every changed JS file, 21 Node tests covering watermark style, eBay Logo-only ZIP, PWA and Inventory Tools, CSS checks, retained Production contracts, SEO self-test, and a synthetic Chromium fixture against Production root files. The fixture confirmed Logo only drawing, Move watermark, Hide PSA info, `switchDiff = 0`, eBay Logo-only JPEG ZIP output with no Inventory QR, Facebook ZIP still appending Inventory QR, and website display URLs unchanged. `npm run validate` is not defined in Production because the repository has no `package.json`. Native Safari and a live owner session were not tested.

## Production 2026-12-26-v02 · iOS PWA safe areas

Promotes verified Dev `2026-12-26-v02` (`f02be014f03017ca0cf95ceddefd229ebf6edf47`, feature merge `ef4a2fc1452cef3750a6fc4927938d3806de0546`, feature commit `a1056b8618a525b8f0ed2474fef8b0e73284c815`) over Production `2026-12-26-v01`. Previous verified Production manifest and rollback commit remain `2fc777943a9fb0dd75fbdaaecff2ffd338834593` until this release deploys. The installed iPhone PWA keeps `viewport-fit=cover` and `black-translucent` so the dark header paints behind the status bar and Dynamic Island. Safe-area CSS variables `--safe-top`, `--safe-bottom`, `--safe-left` and `--safe-right` map to `env(safe-area-inset-*, 0px)` and pad the sticky header, desktop premium nav, MORE menus, card-details and owner modals, image lightbox, filter/sort sheets, mobile enquiry bar, PWA install banner, toasts, and home-indicator spacing. Insets resolve to `0px` in normal desktop and mobile browsers. The mobile header is sticky so nav links and the logo stay below the Dynamic Island while scrolling. `html`/`body` use `overflow-x: clip` so sticky headers remain pinned. Card-details overlays sit above the mobile header so Close stays tappable. Cache-busting uses `2026-12-26-v02` / `safe-area=2026-12-26-v02`, and the Production service worker cache is `collect-tcg-pwa-2026-12-26-v02` under `/Collect_TCG/`. HTML navigations and Supabase/API traffic stay network-only. Exclude User Insight, `insights_excluded=1`, `#/analytics-exclude`, Production scanner endpoint `scan-card-ai`, Production analytics and `record-card-view`, permissions/RLS, SEO pages and retained contracts are unchanged. Dev analytics-test exclusion and Dev scanner endpoints are not promoted. No SQL. Local Production checks passed: JavaScript syntax, 20 Node tests including PWA and safe-area contracts, CSS checks, retained Production contracts, privacy migrations, SEO self-test/regeneration of 495 public card pages, and Chromium fixtures including PWA plus safe-area checks at 1280×800 and 390×844 with zero inset and simulated `--safe-top: 59px` / `--safe-bottom: 34px`. `npm run validate` is not defined in Production because the repository has no `package.json`. Native iOS Safari standalone install and a live owner session were not tested. This note is the engineering record for the open review PR; Production Release packaging, Pages deployment and `production-last-known-good` advancement wait for merge.

## Production 2026-12-26-v01 · Installable PWA

[Production Release](https://github.com/collecttcg/Collect_TCG/actions/runs/51959762020) passed, including privacy migrations, Chromium fixtures, PWA checks at 1280 and 390 with analytics exclusion, syntax, retained contracts, SEO regeneration and both ZIP integrity checks. [SEO refresh](https://github.com/collecttcg/Collect_TCG/actions/runs/51959762061) and [baseline reconcile](https://github.com/collecttcg/Collect_TCG/actions/runs/51959762016) succeeded on the merge commit. [Pages deployment](https://github.com/collecttcg/Collect_TCG/actions/runs/51959894363) succeeded at `2fc777943a9fb0dd75fbdaaecff2ffd338834593`. Live `index.html`, `collect-tcg-manifest.webmanifest`, `sw.js` and all four PNG icons returned HTTP 200 and matched the promoted bytes. `production-last-known-good` advanced from `ea9c661fb2497d3924f07b2ee1399f78010f74f0` to `2fc777943a9fb0dd75fbdaaecff2ffd338834593`.

Replaces 2026-12-24-v01. Promoted from Dev 2026-12-26-v01 (`e62a916c9e7e4cad096d9a7997671e7fe1688f32`, source `a66f89dfc54702693d995a2975c3788dbfbc3992`). [PR #4](https://github.com/collecttcg/Collect_TCG/pull/4) merged at `fcfe4d196280a39299a75ecbeee7fedf73655ec8`. Production can be installed as a standalone Collect TCG app from `/Collect_TCG/`. Manifest `start_url` and `scope` are `/Collect_TCG/`. Branded 192/512/maskable/180 icons, iOS and Android meta tags, a `/Collect_TCG/` service worker, and a dismissible Install prompt are on Production. HTML navigations and Supabase/API traffic stay network-only. Exclude User Insight is applied before any visit or card-view event. An already-excluded browser publishes a non-secret `/Collect_TCG/?insights_excluded=1` install start URL. `#/analytics-exclude` remains available in standalone mode. `#sfCount` returns when the sidebar count node is absent. Production layout, scanner endpoint `scan-card-ai`, Production analytics, permissions, SEO pages and retained contracts are preserved. Dev analytics-test exclusion and Dev scanner endpoints are not promoted. No SQL. Full ZIP `b03a03df620dc2df0f4d6d0cc94b0d16372e3cdf7be9a788cb020274e31db1a9`. Patch ZIP `f6792c3cb154e8e00c63b8bc57c2b6e1ae08e1803ee39686d8ba461c4e918900`. Live Chromium at 1280 and 390 with `?insights_excluded=1` registered the service worker at `/Collect_TCG/`, stored exclusion, stripped the marker, opened `#/analytics-exclude`, and recorded no visit or card-view analytics requests. Native iOS Safari and Android Chrome install, native Safari, and a live owner session were not tested. [Release manifest](release-manifests/2026-12-26-v01.txt).

## Production 2026-12-24-v01 · URL-free Facebook Drop

[Production checks](https://github.com/collecttcg/Collect_TCG/actions/runs/51590079732) passed, including Chromium desktop/mobile fixtures for Smart Mix, copy, category downloads, Owner isolation, syntax, SEO and both ZIP integrity checks. [Pages deployment](https://github.com/collecttcg/Collect_TCG/actions/runs/51590144862) succeeded at 329ee0da3ad65b6d11db6907bb223eb11d7a0e09. Deployed file comparison passed. production-last-known-good advanced to ea9c661fb2497d3924f07b2ee1399f78010f74f0.

Replaces 2026-12-23-v02. Promoted from Dev 2026-12-24-v01 (e2c50f450e03a8a78bd23cb00f571247c5c83eac). Prior rollback c00bd8ffa1986f4ad0307b9ce361339672ed0195. Dev PSA work excluded. Smart Mix defaults to eight picks, prioritizing half with eBay links where available. Saved limits and manual order remain. Regenerate Mix rotates picks. Browser-local history uses successful copies over seven days. Drop captions omit links and mark eligible cards as Listed on eBay. Full List and category collage behavior retained. No SQL or permission changes. [Release manifest](release-manifests/2026-12-24-v01.txt). Native Safari and live inventory not tested.

## Production 2026-12-23-v02 · Compact Facebook Drop ZIP

Replaces 2026-12-23-v01. From Dev 2026-12-23-v03 (ef9ff71d86acae5c28d31d570b7691a99a8586db). Prior rollback 1c391047. Dev PSA changes excluded. Speed up Facebook Drop preparation with compact JPEG posters and cap the complete ZIP at 20 MB. Both Drop controls retain grouping, caption and 56-item pagination. Render at 2160 × 2700, quality 0.84, STORE in JSZip, then reduce only oversized archives using the encoded posters. Display actual MB. Standalone PNG, Full List and eBay unchanged. No SQL, authorization or analytics changes. Synthetic tests only. Native Safari and live inventory not tested. [Release checks](https://github.com/collecttcg/Collect_TCG/actions/runs/51333912794) and [Pages deployment](https://github.com/collecttcg/Collect_TCG/actions/runs/51334207886) passed. Source 110ad0c1, deployed c00bd8ff. Chromium verified real JSZip downloads at 1280 and 390 px, a simulated oversized first pass, JPEG size reduction and retained PNG dimensions. Local 376-listing grouping passed. Both release ZIPs passed integrity checks. Live file comparison passed. Production rollback advanced to c00bd8ff.

## Production 2026-12-23-v01 · Facebook Drop inventory posters

Replaces 2026-12-22-v01. Promoted from Dev 2026-12-23-v02 (db03594ad29fbe1a94afa09f39a8f4c642a9307c). Excludes Dev PSA entry. Prior rollback 0b156cf4. Group Facebook Drop posters by game into Slabs and Raw & Sealed using every selected listing. Both Drop buttons use the shared trophy portrait renderer with up to 56 first photos per page, preserving order within each group. Missing photos count as skipped. The short caption, Full List and eBay exports retain their rules. No SQL, permissions or tracking changes. Local JS syntax and synthetic 376-listing grouping checks passed. Browser fixtures use mocked photos and ZIP adapter. Native Safari and live owner inventory not tested. [Release checks](https://github.com/collecttcg/Collect_TCG/actions/runs/51317772981) and [Pages deployment](https://github.com/collecttcg/Collect_TCG/actions/runs/51318072650) passed. Source 9e93952d, deployed 1c391047. All six frontend files matched. Chromium at 1280 and 390 px generated four PNG posters from 60 available images with two skipped. Both package ZIPs passed integrity checks. Deployed files compared and production-last-known-good advanced to 1c391047.

## 2026-12-22 · Owner-only Collection

Approved shared migration 2026-12-22-v01-OWNER-COLLECTION.sql applied and verified. Anonymous and non-owner authenticated roles returned 491 other cards and zero Collection rows, game order or card order. Owner role read all 105 NFS rows including 10 drafts and 95 live ordering entries. Public SEO and trending returned no Collection listings. Public media URLs remain unchanged. Preserve the privacy policy on frontend rollback. Verified with database roles and local fixtures. Native Safari and live owner login were not exercised.

Production 2026-12-22-v01 replaces 2026-12-20-v01 from Dev 2026-12-22-v01 (31b835212be2bf80f0e176a3c755b97d06f08e24). Verified owners access Collection through More. Sold and About Us now occupy the header slots. Excludes NFS from public details, discovery, suggestions and SEO. Retains Production Inventory rearrangement. Previous rollback 2ef73c61. [Production release](https://github.com/collecttcg/Collect_TCG/actions/runs/51052203270) and [Pages deployment](https://github.com/collecttcg/Collect_TCG/actions/runs/51052293584) passed. Release commit 41d52e9f, generated source 56d5cb22 and verified rollback 0b156cf4. Checked all 23 committed files, Chromium at 320, 390, 430 and 1280 px, access and recommendation fixtures, both ZIPs and deployed file comparisons. All 95 prior Collection slugs removed from sitemap and zero NFS IDs among 491 public slugs. SQL applied separately through Supabase before the workflow.

## 2026-12-20 · Shared Inventory custom order

One-time data update for Dev and Production in public.inventory_card_order. Applied the new-card placement comparator within each game, preserving ties and game positions. Updated 324 of 358 available listings. Read back all 358 positions through get_inventory_card_order and verified exact match. Only changed sort_order and updated_at for moved rows. No schema, RLS, application, or deployment changes. The owner has a private before/after CSV for rollback. No live browser session used.

## Production 2026-12-20-v01 · Remove listing notice

Promotes Dev 2026-12-20-v01 (af0271388aafea6fc1186195873368ac4ab6a828) over 2026-12-17-v01. Removed the gold USD 6,000+ note from listing tiles and details, the amount from the card shipping reminder and unused alert handlers. Kept the price calculation, owner Insights threshold, contact options, About Us policy and post templates. No SQL or backend change. [Production release](https://github.com/collecttcg/Collect_TCG/actions/runs/50506272412) and [Pages](https://github.com/collecttcg/Collect_TCG/actions/runs/50506424655) passed. Production rollback advanced from ee954767 to 2ef73c61. Both builds passed ZIP integrity and Chromium fixtures at 320, 390, 430 and 1280px with $6,000 and $7,500 prices, links and contact controls. Native Safari and live owner sessions were not tested.

## Production 2026-12-17-v01 · eBay listing photos download as originals

Promotes Dev 2026-12-17-v01 (`a3e2e340a44eb7d9f3b02f8a671f169aa69ccb6d`, merge `0f5cddfbaedfafa2a2bb7b47025ee4aee133ea58`, Dev main `9274a835e05b0d31802556ef4bfe61c342131dc4`, [Dev release](https://github.com/collecttcg/Collect_TCG_Dev/actions/runs/49842143098)) over Production 2026-12-14-v01. On the eBay Listing generator, Download Images (.ZIP) and Prepare eBay Listing put each photo's stored original in the ZIP and leave out the separate Inventory QR image. Hidden Listings reuses that generator, so those two buttons follow the same rule. Website listing photos stay watermarked. Facebook, Carousell, card-details listing ZIPs, card-list ZIPs and the QR Generator are unchanged. No SQL, storage, policy or Edge Function changes. Previous rollback `8a0203a60733810597147a728016b474ff36912c`.

[Production release](https://github.com/collecttcg/Collect_TCG/actions/runs/49845132445) passed, including the eBay original-photo fixture, the unchanged Facebook ZIP fixture, invoice and Inventory browser checks, JavaScript syntax, retained contracts, SEO regeneration, both ZIP integrity checks and deployed file comparisons. [Pages for the manifest commit](https://github.com/collecttcg/Collect_TCG/actions/runs/49845482976) succeeded and production-last-known-good advanced to `e954767f3e5c8cfdfa1923f910432a4ba9975ecd`. Full ZIP `2e0f33fcacf0be77cf46b8137e4dcab1c57b1a362f52b0714168e200d169abd5`. Patch ZIP `af8438aac11c10bc5f659c2382a6c5120efc7d36ad9aaa6b4c2338986d6c385f`. A read-only check found 5,220 displayed images, each with a non-empty original, and no stored image URL containing `qr`. The deployed ZIP code for card `cd7919ea-fa0b-4c68-8013-87196e7080d5` wrote `01 - CARD GAME TREASURE SHEET SEALED UNPEELED.jpg` and `02 - CARD GAME TREASURE SHEET SEALED UNPEELED.jpg`. Both eBay files matched the stored originals by SHA-256 and differed from the watermarked display files. That eBay ZIP contained no QR file. The Facebook ZIP for the same card kept the watermarked display bytes. Node could not encode the Facebook Inventory QR because the browser QR library was absent; the unchanged browser path still appends it. Native Safari and a live owner click were not exercised. [Manifest](release-manifests/2026-12-17-v01.txt).

## Production 2026-12-14-v01 · Mobile eBay purchase action

Promotes Dev 2026-12-14-v01 (28739dd666b3e5245721bc94fecf9b96ec6382a3, validated by 49242823114) over 2026-12-13-v01. The mobile purchase bar mirrors the current available card's inline eBay link beside Contact to Buy. Unlinked cards keep the existing layout. Desktop actions remain unchanged. No SQL or backend changes. Prior rollback 01859239. [Production validation](https://github.com/collecttcg/Collect_TCG/actions/runs/49243421420) passed, including synthetic Chromium at 320, 390, 430 and 1280px, contact sheet, link removal on next unlinked card, both ZIP integrity checks and deployed file comparisons. [Pages deployed](https://github.com/collecttcg/Collect_TCG/actions/runs/49243579895) and production-last-known-good advanced to 8a0203a6. Native Safari, external eBay navigation and live owner sessions were not exercised.

## Production 2026-12-13-v01 · Listing grid

Promotes Dev 2026-12-13-v01 (d4f2639ce2bb942a05ae170556c4d1d273e3d83a, validated in 49001373450) over 2026-12-12-v01. Removed the shared Compact View / Grid View toggle and obsolete layout handlers. Old preferences are ignored. The standard grid, responsive mobile styling and Production Hidden Listings owner filter remain. No SQL or backend change. Previous rollback 1bc250b2. [Production release](https://github.com/collecttcg/Collect_TCG/actions/runs/49001849770) passed including Chromium at 390px and 1280px with a saved compact preference, owner isolation, both ZIP integrity checks and deployed file comparisons. [Pages deployed](https://github.com/collecttcg/Collect_TCG/actions/runs/49001941613) and production-last-known-good advanced to 01859239. Native Safari and live owner sessions were not tested.

## Production 2026-12-12-v01 · Reviews connection status

Promotes Dev 2026-12-12-v01 (75d6cbd866d1c5e3aef9454ebf07c2b5b5293886, validated by run 48986405620) over 2026-12-10-v03. A rejected owner status request gets one session refresh attempt. Failed or incomplete checks no longer display five disconnected accounts. Production OAuth return path, daily schedule and encrypted grants are unchanged. No SQL or backend changes. Prior rollback a30734ed. [Production validation](https://github.com/collecttcg/Collect_TCG/actions/runs/48986946389) passed, including synthetic Chromium checks at 390px and 1280px, owner isolation, both ZIP integrity checks and deployed file comparisons. [Pages deployment](https://github.com/collecttcg/Collect_TCG/actions/runs/48987057469) succeeded. Verified production-last-known-good at 1bc250b2. Native Safari and live owner sessions were not tested.

## Production 2026-12-10-v03 · Remove shopping Compare

Retires the card tile Compare control, selection tray, comparison modal, keyboard handlers and selection state across desktop and mobile. Favorites, card details and image export grade/condition labels are retained. No SQL required. Replaces 2026-12-10-v02. Promoted from validated Dev 2026-12-10-v03 at 34ccdd7d4bf6d250a0f2b463b4faa0fc87fc8a25.

## Production 2026-12-10-v02 · Owner Insights redesign

Promotes validated Dev 2026-12-10-v02 at `5ddc6e5b3fbe565c7f094d29b91851d01979c804` over Production 2026-12-10-v01. The Owner overview shows website visits, qualified card views, favorites added, contact actions, and the five latest viewed cards. More cards and detailed reports expand on demand. Existing filters and Owner access controls are retained. No SQL required. The release workflow checks desktop/mobile fixtures, package integrity, deployed assets and rollback.

## Production 2026-12-10-v01 · eBay condition requests

Promotes Dev 2026-12-10-v01 at `a6b5d8f86c41385c1653eebad9c3c900f2aa61e8` over Production 2026-12-08-v01. Generated eBay Item Details invite buyers to request close-up photos or a short video of a specific area to assess condition before buying. No SQL required. The release workflow checks package integrity, deployed files and the rollback reference.

## Production 2026-12-08-v01 · Inventory Tools and per-photo watermark

Promotes Development 2026-12-08-v03 at `251cc6d84b8da097885392260d11102178689af0` over Production 2026-12-07-v01. Inventory Tools keeps the existing tools in four groups, hides zero-count alerts, and leaves Storage behind Settings. The Owner Overview stays above the tool cards on Bulk Edit, Data Quality, eBay, Records, invoices, unassigned owners and Settings. The Records Buyer Messages tab is removed. `#/inventory-tools?mode=activity&sub=buyer-messages` opens eBay Messages. Each listing photo keeps CTA + QR only or Logo + CTA + QR on `card_image_variants.watermark_style`. Original clears it. A null style stays Watermarked and is not rewritten as the corner-logo style. Rotate, PSA privacy, banner move and bulk reapply use the saved or chosen style.

SQL status: Applied and verified (shared, applied 2026-12-08 before promotion). Shared migration `20261208040908` (`add_card_image_variants_watermark_style`) is recorded in `migrations/2026/2026-12-08-v03-CARD-IMAGE-WATERMARK-STYLE.sql`. This release does not run SQL.

Dev-only differences left in Development: repository layout under `dev/`, Development scanner endpoint, Development analytics-test exclusion, Development `main.js` enhancement imports, Development cache-version numbers, Development SEO pages, and the Development release workflow. No other application commits exist between the last promoted Dev source `23880337d5132d6b9b02d0e9a9e3b51be0413379` and `251cc6d84`.

Refactoring:
- Reviewed: Inventory Tools switcher, alert renderer, eBay and invoice headers, and watermark save, reopen, rotate, PSA privacy and bulk reapply.
- Refactoring performed: One frame helper places the overview and tool cards together. One style helper decides what is saved, redrawn or labeled.
- Reason: Separate page headers and a watermarked photo being treated as Logo + CTA + QR were the behaviors this promotion changes.
- Files affected: `src/features/owner/tools.js`, `src/features/owner/dashboard.js`, `src/features/media/images.js`, `src/features/owner/forms.js`, `src/features/owner/editor.js`, `src/features/owner/image-maintenance.js`, `src/services/catalogue.js`.
- Deferred refactoring: Splitting `tools.js` remains broader than this layout change.

Local synthetic fixtures passed for watermark save, reopen, upsert and bulk reapply, and for Inventory Tools at 1280px and 390px including the public owner-tool boundary. Production release [47987873991](https://github.com/collecttcg/Collect_TCG/actions/runs/47987873991) passed, including both ZIP integrity checks. SEO refresh [47987873839](https://github.com/collecttcg/Collect_TCG/actions/runs/47987873839) and baseline reconcile [47987873840](https://github.com/collecttcg/Collect_TCG/actions/runs/47987873840) passed. Pages for the feature commit and the reconcile commit were canceled when later commits landed. Pages for the SEO commit [47987919282](https://github.com/collecttcg/Collect_TCG/actions/runs/47987919282) and the manifest commit [47988058499](https://github.com/collecttcg/Collect_TCG/actions/runs/47988058499) succeeded. Seventeen live application files, including `main.js` at cache `2026-12-08-v01`, matched `126cc6be40ef2b86b066ed7e4f6319f8a3479f12`. Rollback advanced from `42596d68785e85e8116543fe3bc02307fec02d79` to that manifest commit. Full ZIP `21ae1e04bd47b0c5ff28e7301da0e4f664c594ab2a18f7edc9022de1caf5075e`. Patch ZIP `bdf4f595d99d75b571e2228afde0eaa8a2bf3f2f0f1315530576e49071a41d9f`. The patch deletion record is empty. Native Safari and a live owner session were not exercised. [Manifest](release-manifests/2026-12-08-v01.txt). [Promotion commit](https://github.com/collecttcg/Collect_TCG/commit/09ee1a13b7bc0541089b70ebe7da3f745d585028).

## Production 2026-12-07-v01 · Newly Added Inventory

Selecting Newly Added defaults Inventory to Newest Added (creation time descending). Direct links without a sort use the same default. Explicit alternate sorts persist on refresh. No SQL required. Previous version 2026-12-06-v02. Promotes Dev 2026-12-07-v01 at 23880337d5132d6b9b02d0e9a9e3b51be0413379.

The Inventory browser fixture exercised newest-first card ordering, the seven-day filter, direct entry and manual sort persistence at 1280px and 390px in Chromium. Dev and Production release checks and ZIP integrity checks passed. Production deployment comparisons passed and last-known-good advanced to `42596d68785e85e8116543fe3bc02307fec02d79`. Native Safari was not exercised. [Production release](https://github.com/collecttcg/Collect_TCG/actions/runs/47671028344).

## Shared privacy migrations and Production verification · 2026-12-06

Production 2026-12-06-v02 promotes Dev 2026-12-06-v01. Both shared migrations were applied and verified in Supabase (20261206112008 and 20261206112011). All 11 reviewed Owner RPCs reject anonymous execution at the grant level. The private-route function is unavailable to anonymous and authenticated clients, while the service role retains access. The three public ordering and trending feeds returned zero private card IDs in the post-migration check. Public catalogue access remains enabled.

The deployed private route index returned HTTP 404. Invoice and routing modules matched the promoted bytes. Production SQL fixtures, desktop/mobile Chromium invoice fixtures, SEO regeneration, both ZIP integrity checks and deployment comparisons passed. Native Safari and live owner sessions were not exercised. Production last-known-good advanced to `0e568ede1c70137707fbc6600a989a46ff4c44bc`. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/47643202115). Rolling back to the former SEO generator requires coordinating its retired RPC dependency.


## Production 2026-12-06-v02 · Listing and invoice privacy

Promotes validated Dev 2026-12-06-v01 (c7758b963c6c7898afa077354f0b27ac6bd680b0) over Production 2026-12-06-v01. Removes the private card route index and static private pages. Private card navigation uses the existing owner-authorized hash route. Invoice summaries stay in memory and the optional local PDF cleanup requires a readable, byte-identical cloud copy. Historical releases still contain earlier route names.

Two shared migrations are required. The private-route restriction follows deployment of the public-only SEO generator. The release workflow independently tests migrations, owner and public contracts, synthetic invoice cleanup and SEO regeneration, verifies both ZIPs and checks deployed assets before advancing the rollback reference.

## Production owner-session security — 2026-12-06-v01

Promotes Development 2026-12-05-v01 (dc833529015333ca1fb52a97b0640d6a518d0d08) over Production 2026-12-04-v01. Owner access uses the masked login dialog. A verified owner signing out or switching identities invalidates the previous screen and pending browser work. No database migration. [Production release checks](https://github.com/collecttcg/Collect_TCG/actions/runs/47640253535) passed, including authentication fixtures, owner isolation, deployed-file comparisons and both ZIP integrity checks. Verified rollback ref `eb29a0b0609b201b9a1804afdd5ed73dd7bca6dc`. Interactive desktop, mobile and Safari checks were not performed.

## Production Total sold value — 2026-12-04-v01

- Replaces Production 2026-12-02-v04. Promotes Dev 2026-12-04-v01 at `6b655ba15de8ad53a6db58a11fa60615e4631126`. Owner Overview sums the saved MYR price once per live Sold listing, shows the count and missing-price coverage, and links to Sold. No SQL required.
- Repository and focused sold-value checks, CI, deployed-file comparisons and both ZIP integrity checks passed. Rollback advanced to `34e972bc4bcd903442c5194d6731d81b22e3a070`. Interactive desktop, mobile and Safari were not tested. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/47233899704).


## Production Owner Overview Total sold — 2026-12-02-v04

- Replaces Production 2026-12-02-v03. Promotes Dev 2026-12-02-v04 at `fc64856f74a87e88494a4ff50e2da457c5427ea6`. Adds a Total sold tile in Inventory Alerts. The tile counts the live listings eligible for the Sold page and links to it. No SQL required.
- Production repository and CI checks, deployed-file comparisons, and both ZIP integrity checks passed. A local fixture verified zero and populated counts, draft and archive exclusion, the Sold link, and the Owner gate. Rollback advanced to `d4712d8bbe3610b82ad461560badc90289db183e`. Interactive desktop, mobile and Safari were not tested. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/46903018298).


## Production gold eBay button — 2026-12-02-v03

- Replaces Production 2026-12-02-v02 and promotes Dev 2026-12-02-v03 at `535e1fe9f527f3f24df03e289641668b42287249`. View on eBay shares the Contact to Buy gold gradient and foreground in Card Details. No SQL required.
- Production repository and CSS checks, CI, deployed-file comparisons, and both ZIP integrity checks passed. Rollback advanced to `ab68f113da4892cd03aef98dae6d64d311f12368`. Interactive desktop, mobile and Safari were not tested. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/46894564335).


## Production Facebook sold-price template — 2026-12-02-v02

- Replaces Production 2026-12-02-v01. Promotes Dev 2026-12-02-v02 at `36b0ae063ce7bffacfd1f257f5205917fd6d4a67`. Sold Single Card Posts now show prices as USD $35. The existing currency, numeric formatting and missing-price fallback are retained. No SQL required.
- Sold-price fixture and JavaScript checks passed locally. Interactive desktop, mobile and Safari were not tested. Production CI, live-file comparisons, and both ZIP integrity checks passed. Rollback advanced to `46afaac663e2810c01694478d98a6c681292ed82`. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/46778150256).


## Production Facebook title spacing — 2026-12-02-v01

- Replaces Production 2026-12-01-v02. Promotes Development 2026-12-02-v01 at `6144604e8f570277e851ea205358112c27362104`. Removes whitespace around leading Facebook sales title tags and Card List entry prefixes; preserves spaces within tags and card names. Saved legacy sales titles are normalized when rendered or copied. No SQL required. Owner gating, eBay-link sharing heading and marketplace generators retained.
- Independent Production CI, title fixtures, full and patch ZIP integrity checks, Pages deployment and deployed-file verification passed. Last-known-good advanced to `ddf22c2860fe05494f3f45d0e91d99391141ceb7`. Interactive desktop, mobile and Safari were not tested. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/46675573528). [Deployment](https://github.com/collecttcg/Collect_TCG/actions/runs/46675682859).


## Production Facebook checkbox sizing — 2026-12-01-v02

- Replaces Production 2026-12-01-v01 and promotes Dev 2026-12-01-v03 at `7bfcabf59053916da3a5c4572a14c161478b86cd`. Both Owner Facebook filters use the same desktop content-fit styling and checkbox dimensions as On eBay only. No SQL required.
- Production CI, live file comparisons, and both ZIP integrity checks passed. The rollback reference advanced to `8a09a611cd676840497cd0633e8c618277904fee`. Interactive desktop, mobile and Safari were not tested. [Release manifest](https://github.com/collecttcg/Collect_TCG/blob/main/release-manifests/2026-12-01-v02.txt).


## Production Facebook link filters — 2026-12-01-v01

- Replaces Production 2026-11-30-v01 and promotes Dev 2026-12-01-v02 at `1b0f933d526d936a7b2ffb20e0c8f4bda36c5182`. Owner Inventory Filters offers With Facebook link and Without Facebook link checkboxes alongside On eBay only. Both use existing private owner metadata. Buyer Preview and public views have no control or access. No SQL required.
- Production CI, deployed file checks and both ZIP integrity checks passed. The last-known-good ref advanced to `2c4748625490a811ea81ac4bcc5130e379b75e72`. Local fixtures exercised both checkbox actions and buyer suppression. Interactive desktop, mobile and Safari were not tested. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/46628352922).


## Production Facebook eBay post date — 2026-11-30-v01

- Replaces Production 2026-11-27-v06 and promotes Dev 2026-11-30-v01 at `53dd160c9b8b4d909db27665ff1f4aac208a8255`. The Owner-only Facebook eBay post displays the current Malaysia/Singapore date below the title and refreshes it when copied. No SQL required.
- Local generator fixtures cover date formatting across midnight, preview and clipboard output, empty selection and the Owner gate. Interactive desktop, mobile and Safari were not tested. Production CI verified the deployed files and both ZIPs. The last-known-good ref advanced to `082e68685ebc0b6d049c9348ef98f3d4f143f179`. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/46334848475).


## Production Holding Strategy on Card Details — 2026-11-27-v06

- Replaces Production `2026-11-27-v05` and promotes Dev `2026-11-27-v07` at `9d679e6a15d6019f8b8265dba8a42b50a83e2080`. The private panel shows Holding Strategy and stacks its heading, strategy, tags and notes. Long URLs wrap. The Owner gate, Buyer Preview and previously applied migration are reused. No new SQL required.
- Production CI, ZIP integrity and deployed file checks passed. A local fixture verified Owner rendering and Buyer Preview suppression. Interactive desktop, mobile and Safari rendering were not tested. The last-known-good ref advanced to `acf1918292208228bba30796af7c8cd055357a65`. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/46003256058).

## Production Holding Strategy — 2026-11-27-v05

- Replaces Production `2026-11-27-v04` and promotes Dev `2026-11-27-v05` at `738fb6362c1a845757d217b88b5029617f8a5475`. Owner Add/Edit offers Trading, Long Term and Unassigned below Card Owner. The shared private table migration was applied and verified with the existing Owner policies and anonymous SELECT disabled.
- Production CI and both ZIP integrity checks passed. A local fixture verified private save, reload, clear, old-schema handling and Owner access. All changed app files matched in the deployment check, and `production-last-known-good` advanced to `81a9db7be44269ae672cfd1a28a47aa0f63784df`. Interactive desktop, mobile, Safari, and signed-in live saves were not tested. [Release, packages and deployment verification](https://github.com/collecttcg/Collect_TCG/actions/runs/46001580539).

## Production eBay buyer messages — 2026-11-27-v04

- Replaces `2026-11-27-v03` and promotes Dev `2026-11-27-v04` at `6e35e1df4995c9531eec921eea7c585788d6da00`. Owner Tools → eBay Messages offers separate copyable After Shipment and After Delivery templates. The old buyer-message URL opens the same page. No SQL required.
- Production CI and both ZIP integrity checks passed. A local fixture verified the copy buttons, Owner gate, and legacy URL. Desktop, mobile, and Safari browser rendering were not tested. All five changed live app files matched, and `production-last-known-good` advanced to `37dda387f7f5ec674263ad69a16e4e6d7ee9826b`. [Release, packages, and deployment verification](https://github.com/collecttcg/Collect_TCG/actions/runs/45929526488).

## Production sold listings in invoice descriptions — 2026-11-27-v03

- Replaces `2026-11-27-v02` and promotes Dev `2026-11-27-v03` at `c93db649c42a6266e33e1f86330c83b3b1181ad2`. Owners can search Sold Listings by name, card code, set and other listing details, then append selections as editable description lines. The picker uses the catalogue's existing Sold Listings scope and search. The private archive and Production browser history are retained. No SQL required.
- Production CI and both ZIP integrity checks passed. A Chromium fixture verified sold-only filtering, multi-term and code search, empty/no-match states, multiple editable lines, description limits, desktop/mobile layout, PDF preview, mock save and download, and Owner access. Safari and signed-in live saves were not tested. Pages deployed successfully, all six changed live app files matched, and `production-last-known-good` advanced to `9c63677b9b3aec5a543b0aaa90cd8ae2afe3d476`. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/45853891758). [Production deployment](https://github.com/collecttcg/Collect_TCG/actions/runs/45853973869).

## Production invoice workspace styling — 2026-11-27-v02

- Replaces `2026-11-27-v01` and promotes Dev `2026-11-27-v02` at `955de2969c17563d5ba58f4699cafa441193f262`. Single-line entry, upload and search controls share a height. Duplicate feedback sits below its field, and the create form and saved archive use coordinated spacing, headings and buttons. The existing private shared archive and Production browser history are retained. No SQL required.
- Production CI and both ZIP integrity checks passed. A Chromium fixture verified desktop/mobile alignment, duplicate-number feedback, light theme, invoice preview, mock PDF save and download, and Owner gating. Safari and signed-in live saves were not tested. Pages deployed successfully, all six changed live app files matched, and `production-last-known-good` advanced to `37f033c019cff67e46c25ceb1f85716ea2b906a2`. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/45852590476). [Production deployment](https://github.com/collecttcg/Collect_TCG/actions/runs/45852678522).

## Production count-based invoice suggestions — 2026-11-27-v01

- Replaces `2026-11-26-v06` and promotes Dev `2026-11-27-v01` at `ee3cd9fa5dbb0d226d17a2fb15dab71cbdbf54cf`. The suggested number equals the count of PDFs in the shared archive plus one. Owners can override it. Numbers already in the shared archive are flagged and cannot be overwritten. No SQL required. Production repository and Chromium checks passed for empty, two- and five-PDF archives, collision hints, manual preview and saves, duplicate protection, mobile layout and Owner gating. The Production release and both ZIP checks passed. All six changed live files matched and rollback advanced to `ef71e7219ef08c6a59ca9081860b0738f715c296`. Safari and signed-in live saves were not tested. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/45845156855).


## Production manual invoice numbers — 2026-11-26-v06

- Replaces v05 and promotes Dev `2026-11-26-v12` at `73ead33e3a586f188d1ec5a75b93100c7acf1af7`. The seller dropdown now uses Lim Poh Yeap. The invoice form accepts a manual number of 1 to 10 digits and still suggests the next number. Preview, saved PDF and archive use the same normalized number. Existing invoices cannot be overwritten. No SQL required. Production repository and Chromium fixture checks passed for manual, invalid and duplicate numbers, preview, PDF, download, next number, archived seller names, mobile layout and Owner gating. The release and both ZIP checks passed. All six changed live files matched and the rollback reference advanced to `163fe4b2f91161b93b607ed6bcec614e6889b86c`. Safari and signed-in live saves were not tested. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/45842364608).


## Production automatic invoice PDF saving — 2026-11-26-v05

- Replaces v04. Promotes Dev `2026-11-26-v11` at `35d0da77fb2662560e691b199c2cb2dbc240e360`. Create and Save PDF generates an A4 invoice in the browser and uploads it to the existing shared private archive. Previewing still makes no upload, manual uploads remain available and existing invoice numbers cannot be overwritten. No SQL required. Chromium fixtures verified preview, duplicate rejection and retry, A4 PDF creation, archive details, byte-exact downloads, and mobile list fit. The release workflow and both ZIP integrity checks passed. Eight live files matched and the rollback reference advanced to `608d6f58a4fdfccd8db8c4dc7b3eba6f7d55e774`. Safari and signed-in live upload were not tested. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/45814647744).


## Production invoice details and navigation — 2026-11-26-v04

- Replaces Production `2026-11-26-v03`. Promotes Development `2026-11-26-v10` at `5f0cf8d27d9daf1b6d4418f03fbf970887c44064`. Owner Tools has a dedicated Invoices tile and accepts the old Activity link. Archived PDFs supply seller, description and transaction date. The existing private shared archive and Production browser namespace are retained. Production repository checks and a Chromium fixture verified dedicated and legacy navigation, the shared bucket target, printed seller, description and transaction date, unreadable PDFs, search, mobile fit and Owner gating. Safari and signed-in live invoice viewing were not tested. No SQL required. Production release and both ZIP integrity checks passed. All eight changed live files matched the validated source, and the rollback reference advanced to `5ca75b6853393b4fe9f3d2234ae4353c1412e183`. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/45812560127).


## Production shared invoice archive — 2026-11-26-v03

- Replaces Production `2026-11-26-v02`. The invoice workflow from Development `2026-11-26-v09` at `8435a60b808fe1f9aef2779404dc5f2ac2bd743b` now uses the same private `owner-invoices-dev` bucket in both environments. Invoice uploads remain manual. Uploads and deletions are reflected in both lists when refreshed. The former Production bucket was empty before the switch. No migration is required. Repository and Chromium fixture checks covered Owner gating, both sites seeing the same invoice, upload, download, deletion and mobile list fit. Live signed-in upload and Safari were not tested. The release workflow and both ZIP checks passed. Live Dev and Production scripts point to the same private bucket, where invoice 0000000001 was verified. Production rollback reference advanced to `4b809d6261c32c69ed10747352bfc188c127d1a0`. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/45745952064).


## Production private invoice archive — 2026-11-26-v02

- Replaces Production `2026-11-26-v01`. Promotes the invoice workflow from Development `2026-11-26-v09` at `8435a60b808fe1f9aef2779404dc5f2ac2bd743b`. The premium invoice preview supports manual PDF upload, a searchable list, viewing and downloads. Production uses its own private bucket and browser storage namespace. The approved SQL migration was applied and verified. Production repository checks and Chromium fixtures covered Owner access, PDF upload and byte-exact download, viewing, search, duplicate handling, deletion, offline behavior and mobile layout. Live signed-in upload and Safari were not tested. The Production release passed on retry after an SEO branch update collision. The live deployment and both ZIP checks passed, and the rollback reference advanced to `0b3416de8a9573a4c37174a221d407b888263191`. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/45663193590).


## Production Owner-only invoice generator — 2026-11-26-v01

- Replaces `2026-11-25-v07`. Promotes the invoice generator from Development `2026-11-26-v02` at `0f5dced49386a1bda75a61c3028b650691d5c58e`. The form has clearer field borders and keyboard focus, and optional multiline addresses for both parties. The printed invoice includes addresses when entered.
- Access follows the existing verified desktop Owner gate. Invoice details are processed in the browser. No SQL required. Local Production syntax, Owner access fixtures, and invoice output fixtures passed. Interactive browser and Safari testing were unavailable.
- Production release validation and both ZIP integrity checks passed. The release workflow’s deployment check timed out after GitHub Pages returned HTTP 500. A subsequent Pages run succeeded, and all 41 deployed files in the release contract matched commit `24d2eb20e3494624e92d54c0a3839dbee2c966ef`. The rollback ref was advanced to that verified commit. [Pages deployment](https://github.com/collecttcg/Collect_TCG/actions/runs/45649041096). [Release and ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/45648805153).


## Production direct purchase tiers and centered example — 2026-11-25-v07

- Replaces `2026-11-25-v06`. Promoted Development `2026-11-25-v15` at `5f7a2410998d2be3629661c57a262d4d8c515900`.
- About uses 12% off the first US$2,500 per item and 3% on the portion above that. The centered table shows US$6,380 before shipping and US$620 saved, including the extra-item discount. No SQL required.
- Production validation and both ZIP integrity checks passed. The deployment matched the validated files, including the page-specific stylesheet, and the rollback reference advanced to `b212c7e0334a026f1e116bfdf267bc43afab7d25`. Interactive browser testing was not performed. [Release and ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/45552771723).

## Production About buying options — 2026-11-25-v06

- Replaces `2026-11-25-v05`. Promoted Development `2026-11-25-v13` at `69813bc9e1ddcffdb6c919a2a233d49765bd0ff5`. About explains buying on eBay and buying directly, including 12% below US$2,500, 8% at or above US$2,500, and US$5 off each additional item. The two-card example totals US$6,355 before shipping. No SQL required.
- Production tests, rendered-markup checks and both ZIP integrity checks passed. Deployed files matched the release, and the rollback reference advanced to `76fbb480912ce07a045e9835be102086fdd687eb`. Interactive browser rendering was not tested. [Release and ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/45551238282).

## Production eBay account labels — 2026-11-25-v05

- Replaces `2026-11-25-v04`. Promoted Development `2026-11-25-v12` at `a44fd73a7af5117423fe66ab090a854c58247794`. About and Contact show Collect TCG 1–5 with the existing eBay wordmark and remove repeated subtitles. Platform logos are also shown for Facebook, Messenger, Instagram and Carousell. Seller destinations and external-link arrows are retained. No SQL required.
- Production tests and both ZIP integrity checks passed. Deployed files, including both logo assets, matched the release, and the rollback reference advanced to `dada2282760f853723212520d603168b801dc6b1`. Interactive desktop, mobile and Safari rendering were not tested. [Release and ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/45549982018).

## Production US eBay seller links — 2026-11-25-v04

- Replaces Production `2026-11-25-v03`. Promoted Development `2026-11-25-v10` at `a4838537e0a63f2773f7f273c81583ca358b7d81`.
- Seller profiles 3–5 use ebay.com in navigation, About and Contact, and Facebook card list and card drop posts. No SQL required.
- Production tests and both ZIP integrity checks passed. Deployed website files matched the release, and the rollback reference advanced to `3dd47ee48af2bd050dc6452a75cbf2e3366c0f46`. The external seller profiles were not opened interactively. [Release and ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/45546432077).

## Production Post Generator tile logos and sort note — 2026-11-25-v03

- Replaces Production `2026-11-25-v02`. Promoted Development `2026-11-25-v09` at `6e98e627743323607838bc33149a4cfb2920ba98`.
- Single Card Post and Card List Post use the Facebook logo. The eBay sharing tile displays both brands, eBay Listing uses the eBay wordmark, and Carousell Post uses the Carousell icon. The generated Facebook post states that listings are sorted by year, oldest first. No SQL required.
- Production validation and both ZIP integrity checks passed. The deployment matched the validated files, including the three logo assets, and the rollback reference advanced to `be8e8b5135df2c2d165d3ceb0d1b4138881ee46e`. Interactive browser rendering was not tested. [Release and ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/45545099994).

## Production Post Generator consolidation — 2026-11-25-v02

- Replaces `2026-11-25-v01`. Promoted Development `2026-11-25-v05` at `9b92b144a97b4453c7b7f507213616c08137f36d`.
- Single Card Post uses the Collection Showcase template for NFS cards. Giveaway switches the form and preview in place under shared tabs and fixes initialization of the Winners form. Existing links remain supported. “Share eBay Listings on Facebook” distinguishes that tool from eBay Listing. No SQL required.
- Production checks, ZIP integrity checks and deployed-file verification passed. The rollback reference advanced to `f332dd318123f7da0bdc8f313d20e0ba722b608c`. Interactive browser testing was not performed. [Release and ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/45530101400).

## Production Owner sign-in, Card Details post actions and homepage title — 2026-11-25-v01

- Replaces Production `2026-11-24-v02`. Promoted approved changes from Development `2026-11-25-v03` at `c0470767362fa6e7560f493596484a249b91ac8c`.
- The bookmark closes the dialog after verified Owner sign-in. Owner view loading errors receive a separate notice. Card Details → More offers the Facebook, Carousell and eBay generators for the current card using the same Owner and eligibility rules as the card grid.
- The homepage tab and sharing title read “One Piece Cards in Malaysia & Singapore | Collect TCG.” No SQL required.
- Production checks and both ZIP integrity checks passed. Pages served the new homepage title and the release workflow verified deployed files. The last-known-good ref advanced to `2e7bbed971a4cdd8e592d96f1630db5db1b48aab`. Interactive Production browser checks were not performed. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/45524875837) · [Pages deployment](https://github.com/collecttcg/Collect_TCG/actions/runs/45524932504).

## Production Owner sign-in bookmark — 2026-11-24-v02

- Replaces `2026-11-24-v01`. The direct Owner sign-in URL opens a password-masked dialog. The existing Supabase login and Owner verification apply, including the mobile Collection ordering limit. No public navigation or sitemap link was added. No SQL or backend change.
- Added a fixture for cancellation, rejected credentials and non-Owner access, successful sign-in, active-session revisits and desktop/mobile permission boundaries. See the release manifest and GitHub Actions for package and deployment evidence.
- Promoted Development `2026-11-24-v03` from `be8d285c0c80d940e8e17b2e428f5bc17c13c1fe`.

- Production validation and sign-in fixtures passed. CI verified both ZIPs and confirmed that deployed files matched the release. The rollback ref advanced to `4a703ca72ebbcf77aa3649a63398cb37637152f4`. Interactive Production browser checks were not performed. [Release and packages](https://github.com/collecttcg/Collect_TCG/actions/runs/45404609596) · [Manifest](release-manifests/2026-11-24-v02.txt).

## Production Facebook eBay 3×3 collages — 2026-11-24-v01

- Replaces Production `2026-11-23-v07`. Promoted Development `2026-11-24-v01` from `642c5b8ea145f82e535a1da10e063cb7ca6e8162`. Collages use nine photos in Facebook post order with centered partial rows. Above 225 listings, batches grow to preserve the 25-image cap.
- Production and ZIP fixtures passed, both packages passed integrity checks, and deployed files matched the release. Rollback ref advanced to `962fe678dd88c019dbb2d31f3962f7b230d1747f`. Interactive export was not tested. No SQL required. [Manifest](release-manifests/2026-11-24-v01.txt).

## Production Inventory toolbar and footer cleanup — 2026-11-23-v07

- Replaces v06 and promotes Development v20. Removed the standalone Carddass Hyper Battle link and the Inventory toolbar shortcuts Copy Filtered Link, Export Collage and Inventory QR. The collection URL, sitemap entry, Collection collage export, Inventory rearrange and pagination remain.
- Production checks, focused markup fixture and full/patch ZIP integrity passed. The workflow verified deployed files and advanced the rollback ref to `dd1f0913474c95d1efae8dd7398bf88462afe955`. Interactive browser testing was not performed. No SQL required. [Manifest](release-manifests/2026-11-23-v07.txt).

## Inventory pagination controls — 2026-11-23-v06

- Restored the shared pagination mounts and scroll guard on Inventory. The listing-shell fixture exercised Inventory, Sold and Collection. Live desktop Inventory showed 319 results and the bottom Next button advanced from 1–40 to 41–80. No SQL required. [Release manifest](release-manifests/2026-11-23-v06.txt).

## Production Inventory pagination and eBay links — 2026-11-23-v05

- Replaces Production `2026-11-23-v04` and promotes Development `2026-11-23-v16`, including v15 social links. Inventory uses Sold full-row pagination and shows a bottom bar when the result set spans multiple pages. The desktop social strip and mobile footer link to eBay accounts 1–5. No SQL required.
- Production checks, focused pagination markup fixture, and both ZIP integrity checks passed. The workflow verified deployed files and advanced the rollback ref to `d94d6dffcbba9047c756a4ebb14eee2949320be8`. Interactive desktop, mobile and Safari checks were not performed. [Manifest](release-manifests/2026-11-23-v05.txt).

## Production Sold listings and toolbar — 2026-11-23-v04

- Replaces `2026-11-23-v03`. Promotes Development `2026-11-23-v14` including v13 changes. Sort and Filters match Currency height. Sold grid fills rows, and listings and downloads use the new SOLD ribbon. Facebook posts restore the website and available eBay links and use the new title formatting.
- Production validation and both ZIP integrity checks passed. Deployed files were verified and rollback ref advanced to `0491b87345558b054de902d9e9e899397c6b6c04`. Interactive desktop, mobile and Safari checks were not performed. No SQL required. [Manifest](release-manifests/2026-11-23-v04.txt).


## Production private Facebook listing URL — 2026-11-23-v03

- Replaces `2026-11-23-v02` and promotes Development `2026-11-23-v04`. Owner Add/Edit can store one optional Facebook listing URL in existing owner-only metadata. No public listing output or database migration was required.
- Production validation, private URL fixture, SEO checks and both ZIP integrity checks passed. Deployed files were verified and the rollback reference advanced to `0ba1f844be9c64b149acaa63e3f1a11bdcc6ad42`. Interactive desktop, mobile, Safari and live authenticated saves were not tested. [Manifest](release-manifests/2026-11-23-v03.txt).


## Production larger Facebook collage numbers — 2026-11-23-v02

- Replaces `2026-11-23-v01`, promoting Development `2026-11-23-v03` from `cdbd03e39137836573ef5f5d377f643fdbaae8b4`. Listing numbers now use up to 54px bold text with a dedicated row beneath each image.
- Production validation, collage and SEO checks, and both ZIP integrity checks passed. The release workflow verified deployed files and advanced `production-last-known-good` to `726c739aeb688ad77bb9ecba2cbf76eef21bbeb2`. No SQL required. Interactive desktop, mobile and Safari exports were not tested. [Manifest](release-manifests/2026-11-23-v02.txt).


## Production Facebook eBay first-photo collages — 2026-11-23-v01

- Replaces `2026-11-22-v06` and promotes Development `2026-11-23-v02` from `7a6ded611f911ad0b00c7b5d437c8ad289e12160`. Selections through 25 export individual first photos. Larger selections export up to 25 numbered JPEG collages in Facebook post order.
- Production JavaScript, retained contracts, collage regression fixture, SEO and both ZIP integrity checks passed. The release workflow verified deployed files and advanced `production-last-known-good` from `46dae739f69001385ec221132ae892a655dbdb8f` to `81836b3c7dcdb55b076081e78b5b3ecbe8719f88`. Interactive desktop, mobile and Safari exports were not tested. No SQL required. [Manifest](release-manifests/2026-11-23-v01.txt).


## Sold eBay URLs recovered from order report

- Restored 22 verified links on live Sold cards from the seller-provided eBay Orders Report. Replaced the `eBay listing: yes` placeholders with exact item URLs and preserved other notes and existing links. A second review included rows with blank payment dates and restored 31 more verified links, including C04 Luffy, C08 Roronoa Zoro and C27 Mohji, for a total of 53. A second seller-provided report added 15 verified Sold URLs for a cumulative 68. A third report recovered 8 additional URLs from Sold listings with eBay checked, bringing the total to 76 with two checked listings pending confirmation. The seller confirmed both matches, and the original URLs were restored for the pre-errata First Stage lot and P-028 Ace, bringing the total to 78. This was a shared data correction with no migration, website release, or schedule change.


## Shared daily eBay cleanup — 2026-11-23

- Development `2026-11-23-v01` replaces `2026-11-22-v10`. The [Development manifest](https://github.com/collecttcg/Collect_TCG_Dev/blob/main/release-manifests/2026-11-23-v01.txt) records validation and both verified ZIPs.
- With explicit approval, deployed shared `ebay-listing-check` v2 (previous v1). Verified ACTIVE status and an exact match with the validated Development source. The 09:30 JST schedule uses that function. No SQL, RLS, schedule or website deployment was required. No live scan was run after deployment. Backend rollback is redeployment of v1 source from Production `429abcc2b361d351c080b91b0d80483c402d16a5`.
- Read-only review found 34 Sold cards without an eBay listing line. Available card edit history contained no original links for those cards, and no Sold records were modified for recovery.


## Production Facebook eBay owner filters and year order — 2026-11-22-v06

- Replaces Production `2026-11-22-v05`. Promotes Development `2026-11-22-v10` (source `18eccca9ef8fcb05831cc4a99b9a377305ea414c`), including the chronological ordering introduced in Dev v09. The Owner-only picker combines checked owners and Unassigned, with Era applied to those results. No checked owners shows all owners. The picker displays card years, and the post and first-photo ZIP follow oldest-first order. Date ranges use their starting year and undated cards appear last.
- Production retained contracts, Facebook/eBay fixtures, SEO regeneration, both ZIP integrity checks and deployed-file comparisons passed. Run 45014009693 advanced `production-last-known-good` to `46dae739f69001385ec221132ae892a655dbdb8f`. Interactive desktop, mobile and Safari checks were unavailable. No SQL or Edge Function change.
- [Manifest](release-manifests/2026-11-22-v06.txt) and [full and patch ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/45014009693/artifacts/14750619056).

## Production AI scanner accuracy — 2026-11-22-v05

- Replaces Production `2026-11-22-v04` and promotes Development `2026-11-22-v08` (source `4fb06598b30bdcbbee88814e4193c7691d57afdd`). Higher-detail first photo, optional scan-only close-up/back photo, ambiguity review, and variant-aware inventory comparables are in Owner Add Card. No SQL required.
- The separate Production `scan-card-ai` Edge Function advanced from v6 to v7. Deployed source matched the release and the unauthenticated endpoint returned HTTP 401. Backend rollback is separate from Pages and would require redeploying the prior function.
- Production scanner fixtures, retained contracts, SEO, both ZIP integrity checks and deployed-file comparisons passed. Run 44993143639 advanced the website rollback reference. Real-photo accuracy and interactive desktop, mobile and Safari checks were not measured.
- [Manifest](release-manifests/2026-11-22-v05.txt) and [full and patch ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/44993143639/artifacts/14742561999).


## Production Facebook Post · eBay Listings — 2026-11-22-v04

- Replaces Production `2026-11-22-v03` and promotes Development `2026-11-22-v07` (source `a48bb8bd98012bc4b76b217cb5f1b816b2134206`). The Owner-only mode filters available live cards with valid saved eBay URLs by Owner and Era, supports multiple selections, and generates a numbered Facebook post and first-photo ZIP in selection order. No SQL required.
- Production checks, feature fixtures, SEO, both package integrity checks, and deployed-file comparisons passed. Release run 44985463871 advanced the rollback reference. Interactive desktop, mobile and Safari checks were not performed.
- [Manifest](release-manifests/2026-11-22-v04.txt) and [full and patch ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/44985463871/artifacts/14738834070).


## Production eBay title fitting — 2026-11-22-v03

- Replaces Production `2026-11-22-v02` and promotes Development `2026-11-22-v06` (source `205665b10dddd85ad33192bd12533510416e9e24`). Titles already within 80 characters keep their wording. Longer titles retain applicable Vintage and ERROR labels and shorten catalogue wording first, including dropping CARDDASS when needed. No SQL required.
- Production syntax, retained contracts, title fixtures, SEO, ZIP integrity and deployed-file comparisons passed. Release run 44984429465 advanced the rollback reference. Interactive desktop, mobile and Safari checks were not performed.
- [Manifest](release-manifests/2026-11-22-v03.txt) and [full and patch ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/44984429465/artifacts/14739267616).


## Production watermark and title updates — 2026-11-22-v02

- Replaces Production `2026-11-22-v01` and promotes Development `2026-11-22-v05` (source `022016a7694756c45f6c33f3e9cd4e4f95adee0d`). Owner Add/Edit supports per-photo CTA/QR watermark placement. Vintage eBay titles start with `Vintage`. Error cards use `ERROR` in the editor and generated eBay titles, with earlier stored prefixes recognized. No SQL or bulk catalogue rewrite.
- Production syntax, retained contracts, generated title fixtures, SEO, ZIP integrity and deployed-file comparisons passed. The first run stopped on a stale bracketed-label assertion. The corrected run 44983015939 advanced the rollback ref from `fae891da787b293eece9ec2b3896ae7411ef71b9` to `db8387e8a9172297ac1948e1cc16c45a889ae890`. Interactive desktop, mobile and Safari checks were not performed.
- [Manifest](release-manifests/2026-11-22-v02.txt) and [full and patch ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/44983015939/artifacts/14739255002).


## Production qualified card view traffic source — 2026-11-22

- Production `2026-11-22-v01` replaced `2026-11-21-v03` and promoted Development `2026-11-22-v01` (source `c3dab4f892a7e8aa65790238741fd9b84e7557cf`). Owner Insights now displays the latest qualified card view's source alongside country and device. Historical views with no recorded source display Source unknown.
- The shared SQL migration was already applied and verified. The Production release passed retained contracts, SEO validation, package integrity and deployed-file comparisons. Pages run 44931748444 succeeded. Release run 44931694949 advanced `production-last-known-good` from `8fbfe5a4d3ef799129c2a453563aecc8197f4698`. Interactive desktop, mobile and Safari sessions were not performed.
- [Manifest](release-manifests/2026-11-22-v01.txt) and [full and patch ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/44931694949/artifacts/14718235638).


Last reconciled against GitHub: 2026-11-20


## Google Search Console ownership verification — 2026-11-21

- Published the Google-provided HTML verification file at the Production site root and confirmed that the live response matched the supplied file byte for byte. Keep it deployed for ownership rechecks. Search Console verification and sitemap submission are pending. No application code or SQL changes.

## Production collection SEO — 2026-11-21-v03

- Promoted Development `2026-11-21-v03` (source `fbf3679d8ca7c11a2071811f787cc1428b702976`) over Production `2026-11-21-v02`. Published the One Piece Carddass Hyper Battle collection with 245 public card links, a homepage link and more specific homepage metadata. No SQL required.
- Production release validated repository and retained contracts, JavaScript syntax, SEO generation and both ZIPs. Live HTTP checks verified the homepage, collection, project robots file, two card pages and sitemap with 435 URLs. The release workflow advanced `production-last-known-good` from `d35d8d733455224dd197c36879244770df89ce9d` to `8fbfe5a4d3ef799129c2a453563aecc8197f4698`. Interactive desktop, mobile and Safari sessions were not performed.
- Public search checks did not surface the Production site. Google Search Console inspection and submission require sign-in to the verified property. [Manifest and ZIP checksums](release-manifests/2026-11-21-v03.txt).

## Production eBay inventory cleanup — 2026-11-21-v02

- Production `2026-11-21-v02` replaces `2026-11-21-v01`, promoted from Development `2026-11-21-v02` at `9ea66c401649779ad7ca12d7f0c03e2d43040cfa`. Deployed `ebay-listing-check` and applied the scheduler authorization and daily cron migrations. The single shared job runs at 09:30 JST, 08:30 MYT/SGT. No card schema or RLS changes. Only confirmed ended eBay listing lines are cleared, with other notes preserved and concurrent edits guarded.
- Production dry run returned HTTP 200 with 31 ended among 128 listing IDs, and an unauthenticated request returned HTTP 403. First manual apply removed 31 links with zero lookup or write errors. Follow-up dry run checked 97 IDs with zero ended and zero errors. The job is active and its first timer-triggered run remains pending.
- Production release run 44905494117 passed retained contracts, SEO, both ZIP integrity checks, deployed-file comparison and rollback verification. Website rollback ref advanced from `8e02ec3c8e7f218797b39433a5d6743410a484cc` to `d35d8d733455224dd197c36879244770df89ce9d`. Backend rollback is independent of Pages: disable automatic cleanup with `cron.unschedule('collect-tcg-ebay-inventory-daily')`. Browser sessions were not required for the backend-only change.
- Changed the Edge Function, versioned migration, release workflow and baseline. [Manifest](release-manifests/2026-11-21-v02.txt) and [full and patch ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/44905494117/artifacts/14707622825).

## Production promotion of eBay title format — 2026-11-21

- Production `2026-11-21-v01` replaces `2026-11-20-v01` and promotes Development `2026-11-21-v01` (source `6a8697ff33333f77da439456943eee75bc6f208a`). Generated eBay titles use game, set/series, year, card name and card number. Condition and language remain in listing details. Exact card numbers receive space within the 80-character limit.
- The shared catalogue already supplies numeric series labels to both environments. No SQL or backend change was required for promotion.
- Production release `44879739940`, SEO refresh `44879739960`, and Pages deployment `44879792423` succeeded. Production syntax, generated-title fixtures, retained contracts, SEO, both ZIP integrity checks and deployed-file comparisons passed. Rollback ref advanced to `8e02ec3c8e7f218797b39433a5d6743410a484cc`, replacing `9691c20819996d34197a08361d1ed72183b0b236`. Interactive desktop, mobile and Safari sessions were not performed.
- [Manifest and ZIP checksums](https://github.com/collecttcg/Collect_TCG/blob/main/release-manifests/2026-11-21-v01.txt) and [full and patch ZIPs](https://github.com/collecttcg/Collect_TCG/actions/runs/44879739940/artifacts/14696608912).

## Repositories
- Production: `collecttcg/Collect_TCG`
- Development: `collecttcg/Collect_TCG_Dev`
- Default branch: `main`
- Development is the normal working environment; Production is protected.
- Reconciliation priority: current GitHub HEAD > latest valid release manifest > baseline > recent Project context > older context.

## Versioning
- `V210` is the final legacy `V###` release.
- Current releases use `YYYY-MM-DD-vNN`; Development and Production counters are independent.
- Historical release manifests are immutable.

## Daily eBay seller feedback sync — 2026-11-16

- The shared background job `collect-tcg-ebay-feedback-weekly-dev` now runs daily at 09:00 JST (00:00 GMT) via applied migration `dev_2026_11_16_v01_ebay_feedback_daily`. It retains its existing job name and signed command. The same eBay feedback cache supplies Dev and Production Reviews. No website deployment or Supabase Edge Function change was required.
- Confirmed the active daily schedule and identical job command. A manual run of the exact scheduled command returned HTTP 204 and advanced the success timestamps for accounts 1, 2, 3 and 5 at 17:23 JST. Account 4 is unconnected. The first timer-triggered daily run is due November 17 at 09:00 JST.

## Current Production release — Carddass category rename — 2026-11-20

- Production `2026-11-20-v01`, previous `2026-11-19-v01`, promoted from validated Development `2026-11-20-v02` (source `7eabc9c28ea3ba9806718d65c990a668addf50ec`). Promotion source `e6f5fb5d295a2430a8cea4979a31d9a9788530df`; packaged source after SEO regeneration `e87c693e3cf7e1dd73c8d9c9674c7dfe2089ef1e`. [Manifest and ZIP checksums](release-manifests/2026-11-20-v01.txt).
- Existing cards display **One Piece Carddass Hyper Battle** instead of **One Piece Hyper Battle**. Add/Edit choices and generated public card metadata use the new name. Both names work with filters/search. Stored card values and category-order keys retain their legacy format for compatibility. No SQL, schema, RLS, scheduler, Edge Function or shared-data mutation was needed.
- Changed `src/services/catalogue.js`, `src/features/cards/presentation.js`, `src/features/inventory/filtering.js`, app registry/main and HTML cache references, Production SEO generator, generated card/Reviews pages and sitemap/slug records, and Production release workflow. Production-specific Hidden Listings Owner filtering, scanner endpoints, analytics boundaries, persisted Owner filter settings and public indexing directives were retained.
- Independent Production checks passed: all 81 JavaScript/import/structure checks; 350 golden filter/sort scenarios; category read/write/new-entry and live/draft/archived fixtures; legacy/new search/filter aliases; shared inventory/collection ordering keys; CSS, post-title, SEO and retained/Owner isolation contracts. All 426 existing public card URLs common to the prior and refreshed catalogue were preserved in committed output.
- Production Release `44683597737` succeeded, including SEO generation, full/patch ZIP creation and integrity checks, immutable manifest, deployed-file checks and advancing `production-last-known-good` to `9691c20819996d34197a08361d1ed72183b0b236`. Pages `44683652910` succeeded. Live homepage, main/registry, catalogue, choices and filtering modules, plus a generated renamed card page, matched committed content. Static HTTP requests did not execute application analytics.
- Standalone SEO refresh `44683597828` initially hit a concurrent GitHub push conflict; the release independently published the generated output, and the standalone job succeeded on retry. Interactive desktop/mobile and Safari browser sessions were not performed.
- [Full and patch ZIP artifact](https://github.com/collecttcg/Collect_TCG/actions/runs/44683597737/artifacts/14605298517), retained by GitHub for 30 days. Historical manifests remain immutable.

## Previous Production release — Owner filter persistence — 2026-11-19

- Production `2026-11-19-v01`, previous `2026-11-15-v04`, promoted from Development `2026-11-19-v01` (source `9e1095cc981299d4d0cb83fa76c831d44c7a8daf`). [Manifest and ZIP checksums](release-manifests/2026-11-19-v01.txt).
- Card Owner selection is restored from browser localStorage after refresh. All Owners and Clear All remove it. Production uses a separate preference key from Dev. Public filtering remains Owner-gated. No SQL or backend changes.
- Updated the Owner category module, app cache entry points, generated Reviews/card HTML, and release workflow. Production lifecycle fixtures covered refresh, clearing before redraw, invalid/unavailable storage and public isolation. Production checks, SEO and both package integrity checks passed in release `44447284661`. The release verified deployed files and advanced rollback ref to `c65d68cd4c81f63b0182f6483fe3b37553a2914b`. The served filter module, homepage and registry matched the release. Interactive browser/Safari testing was not performed.

## Previous Production release — Desktop navigation — 2026-11-15

- Production `2026-11-15-v04`, previous `2026-11-15-v03`, promoted from Development `2026-11-15-v07` (source `020aa23bc087c3c7ffbd97e37dbfe97f688c428a`). [Manifest and ZIP checksums](release-manifests/2026-11-15-v04.txt).
- Desktop now shows Reviews in the primary row, with Giveaway under More. The compact desktop header follows the same layout. Mobile keeps the original header and More menu order. The Reviews URL remains `/Collect_TCG/reviews/`. No SQL or backend changes.
- Updated app shell, generated Reviews and card pages, responsive nav CSS, navigation active-state logic, entry point caches and release workflow. Production release `43724799373` and Pages `43724833485` succeeded. Verified full and patch ZIPs, live release files, and rollback ref at `3585e4b7b05c815a117ec4d7b9755a2efaed0a58`.
- Standalone SEO refresh `43724799394` encountered a concurrent push; the successful Production release regenerated, validated, and published the SEO pages. Navigation markup and active-state fixtures passed. Interactive browser and Safari testing and Google indexing were not verified.

## Previous Production release — Clean Reviews URL — 2026-11-15

- Production `2026-11-15-v03`, previous `2026-11-15-v02`, promoted from Development `2026-11-15-v05` (source `6a3629f2447ab1db957d8078a76772b9bac6eac9`, including Dev v04 feedback filter removal). [Manifest and ZIP checksums](release-manifests/2026-11-15-v03.txt).
- Published `/Collect_TCG/reviews/` with its own canonical URL, title, description, crawlable navigation, static page heading and summary, and sitemap entry. Existing `#/reviews` links resolve. eBay seller feedback displays as one paginated list. No schema, authorization, Edge Function, or SQL changes.
- Updated Reviews, app routing and entry points, generated Reviews and card HTML, sitemap, SEO generator, and release/SEO workflows. Production route and pagination fixtures passed, and the release workflow `43720319868` completed after retrying an SEO push race. SEO refresh `43720319942` and Pages `43720343524` succeeded. The workflow verified both ZIPs and matched live release assets. Rollback ref verified at `0c19b5af5fd7b3aa8eabe612c0af5b5de36ca3f1`.
- Interactive browser/Safari and Google indexing were not verified. No search result star markup was added.

## Previous Production release — Reviews — 2026-11-15

- Production `2026-11-15-v02`, previous `2026-11-15-v01`, promoted from Development `2026-11-15-v03` (Reviews frontend only, source `1b92e890e98e21363cba8236b3ed74eb16c09f9e`). [Manifest and ZIP checksums](release-manifests/2026-11-15-v02.txt).
- Reviews now shows eBay reputation and sentiment totals, seller account filtering, ten reviews per page in both public lists, and Owner-only connection and sync controls. Existing Supabase feedback and sync endpoints are reused. No SQL, RLS, scheduler, or Edge Function change was required for this promotion.
- Application changes: `src/features/content/reviews.js`, `src/app/register-features.js`, `src/main.js`, `index.html`; release workflow and generated SEO card entry pages updated.
- Production release workflow `43712857967` passed checks, SEO regeneration, full and patch ZIP verification, and comparison of the deployed site files against release source. Pages `43712903625` succeeded. Rollback ref `production-last-known-good` verified at `28a13c67d0bcded8dcfb2704be54973646a8050c`. The separate SEO push run `43712857946` failed at its generated-files commit step; the release workflow regenerated and published the files.
- Production fixture tests exercised pagination, filtering, empty/error states, and public control visibility. Interactive desktop/mobile/Safari and signed-in eBay OAuth were not exercised.

## Previous reconciled state — 2026-11-15

- Production `2026-11-15-v01`, previous `2026-11-14-v03`, promoted from Development `2026-11-15-v02` (`95bb2e07c8e12eaf272ce53fd987e275bfb2f1a1`). [Release manifest and ZIP checksums](release-manifests/2026-11-15-v01.txt).
- The desktop and mobile inventory quick filters read “Listed on eBay”. The filter still uses `quick=ebay`. No SQL required.
- Production checks and ZIP integrity checks completed. Pages served the new entry point and label. Interactive browser testing was not performed. The observed rollback ref remains `e1047a76f9c6570bf9b6e2f8cd16b3431f2df355`.

## Previous Production release — 2026-11-14-v03

- Production `2026-11-14-v03`, previous `2026-11-14-v02`, promoted from Development `2026-11-14-v04` (`1566fdd208dccf54440fbe30cdfa139cf6958ea4`). [Release manifest and ZIP checksums](release-manifests/2026-11-14-v03.txt).
- On eBay replaces Championship in the desktop and mobile quick-filter row. Existing Championship URLs still resolve. No SQL required.
- Production JavaScript, CSS, retained behavior, SEO generation, and ZIP integrity checks completed. Production Pages served the new entry point and filter markup. Interactive Production browser testing was not performed. The last observed rollback ref remained `e1047a76f9c6570bf9b6e2f8cd16b3431f2df355`.

## Previous Production release — 2026-11-14-v02

- Production: `2026-11-14-v02`; previous `2026-11-14-v01`. Promoted from Development `2026-11-14-v03` (`e23b55ff9b1fc400f50168835ab5d603c15a96ee`). [Production release manifest and ZIP checksums](release-manifests/2026-11-14-v02.txt).
- Owner Add Card and Edit Card can upload, select, and rename originals in the shared private Photo Library. Published listing copies are stored separately.
- The Owner-only rename migration was applied to shared Supabase and its policy was verified. Production served the new entry point and Photo Library code. The release workflow recorded package integrity checks. Signed-in browser testing remains pending, and rollback-anchor advancement has not been confirmed.
- The automated GitHub state section above tracks repository commits, manifest pointers, and the observed rollback ref. Update this narrative summary whenever a release or meaningful state change is confirmed.

## Historical reconciled state — 2026-11-12

### Pre-errata/error card title checkbox — Production 2026-11-12-v06
- Previous Production: `2026-11-12-v05`; promoted from validated Development `2026-11-12-v07` (source `aa545e2de5c5398f2afdc70ab04e36457fc1bcd1`).
- Owner Add, Edit and Clone card forms expose a Pre-errata / error card checkbox under Card Name. Toggling it immediately adds/removes the exact `[PRE ERRATA] [ERROR]` prefix in the name input; saving persists it as part of the existing `name` field, without a DB schema change. Reopening an existing prefixed title restores checked state.
- Production changed `src/features/owner/forms.js`, `src/features/owner/add.js`, `src/app/register-features.js`, release workflow. No SQL required. No unrelated Dev-only features promoted.
- Production release manifest `release-manifests/2026-11-12-v06.txt`; full ZIP SHA-256 `792afcd8695477e154473f2ac5e233a75088b76499b32ec3bd71203b64951329`; patch ZIP SHA-256 `79af26c9675f112edde2cafc272f6587749448ba39bf2ef0cf56bc610ed97fb3`.
- Development Release workflow `43185641589` succeeded; Production Release workflow `43186493423` passed checks and packaging but failed final Pages monitoring because its initial deployment was canceled by the manifest commit. Independent Pages deployment for manifest commit `e1047a76f9c6570bf9b6e2f8cd16b3431f2df355` succeeded in workflow `43186549046`; `production-last-known-good` updated to that manifest commit with expected-SHA guard.
- Validation limitations: no interactive authenticated Owner, desktop/mobile, or Safari browser testing; no manual live Production opening to avoid Insights contamination.

### Refined eBay negotiation wording — Production 2026-11-12-v05
- Previous Production: `2026-11-12-v04`; Development promoted from `2026-11-12-v04` (source `c5ba5e2b0f5e7dea8e1fc46d787eaf3e7e91bcc1`).
- Updated the Owner eBay Listing Generator `[NEGOTIATION]` wording to welcome reasonable offers, ask buyers to provide their offer first rather than requesting the seller's best price, review offers, arrange agreed-price purchases through eBay where supported, and respectfully decline unacceptable offers. Existing listing sections retained.
- Dev manifest: `release-manifests/2026-11-12-v04.txt`; Production manifest: `release-manifests/2026-11-12-v05.txt`. SQL: none.
- Production full ZIP SHA-256: `8cd69756772eb5eba3cbb82059b24dac34bb71b8effa4a5a0c981316ea6c2f0d`; patch ZIP SHA-256: `a1d7401ebe56b8ec09565d37cb5b632516a71c15ef5b602df25f61eeeba8dbb2`.
- Dev release validation and packaging succeeded; Production syntax, retained contracts, SEO and package integrity passed. Production Release workflow `43178384213` failed at final Pages-monitoring stage because the source Pages run was canceled by the manifest commit. Independent manifest-commit Pages deployment `43178434147` was pending at initial reconciliation. No interactive desktop/mobile/Safari or authenticated Owner browser testing.

### eBay listing negotiation guidance — Production 2026-11-12-v04
- Previous Production: `2026-11-12-v03`. Development promoted from: `2026-11-12-v03` (source `e63c8848667e567eb623036684ed372a8a026462`).
- The eBay Listing Generator now inserts `[NEGOTIATION]` after `[ITEM DETAILS]` and before `[SHIPPING]`, with the text: "Please do not ask for our best price. If you would like to negotiate, please state your best offer first." Existing shipping, import duties, and Collect TCG footer content are retained.
- Production files: `src/features/social/posts-marketplace.js`, `src/features/social/posts.js`, `src/app/register-features.js`, `.github/workflows/release-production.yml`. No SQL.
- Production manifest: `release-manifests/2026-11-12-v04.txt`. Full ZIP `Collect-TCG-Production-2026-11-12-v04-full.zip` SHA-256 `39ede7165569926415f9d85966c744248819b3044767017cf4c803d86a2ff672`. Patch ZIP `Collect-TCG-Production-2026-11-12-v03-to-2026-11-12-v04-patch.zip` SHA-256 `1b250d5a9fbdf369066db8eb5375cc020eccbbaa294a00994e259a8571b2049f`.
- Development Release workflow `43177759134` succeeded. Production Release workflow `43177897900` passed syntax, retained contracts, SEO, and package integrity, but its final deployment-monitoring step failed after the source Pages run was canceled by the manifest commit. Independent Pages deployment for the manifest commit succeeded in run `43177963743`; `production-last-known-good` was advanced to manifest commit `b913c07a50f2396752ab4eb64cb8932e21e34ccb` with an expected-SHA guard.
- Validation limitations: no authenticated Owner browser testing, desktop/mobile/Safari browser testing, or manual Production live opening to avoid Insights contamination.

### eBay Ban List blocked-buyer shortcuts — Production 2026-11-12-v03
- Previous Production: `2026-11-12-v02`. Development promoted from: `2026-11-12-v02` (source `a78552d408f95f8155dc920bc98a749b51d63ead`).
- All five owner-only eBay Ban List account tiles now link to `https://www.ebay.com/bmgt/BuyerBlock` and say "Manage Blocked Buyers". eBay determines the displayed blocked-buyer list from the signed-in eBay account; users must switch accounts manually. Existing shared Supabase ban list and RLS were not modified. No SQL.
- Production files: `src/features/owner/ebay-banlist.js`, `src/app/register-features.js`, `.github/workflows/release-production.yml`.
- Production manifest: `release-manifests/2026-11-12-v03.txt`. Full ZIP `Collect-TCG-Production-2026-11-12-v03-full.zip` SHA-256 `b3b3c90db915d2db572b436818f06a551538f3f095a844af8daaf2079fc7e4a6`. Patch ZIP `Collect-TCG-Production-2026-11-12-v02-to-2026-11-12-v03-patch.zip` SHA-256 `d5e7e027575bcdf82f2e1903099ec77e5684bacca559016a96dbe27cbfc9c6c0`.
- Production Release workflow `43140531651` passed code/retained-contract/SEO/package checks and committed manifest, but its final automatic deployment check failed because it monitored the original workflow source commit whose Pages run was canceled when the manifest commit was pushed. The **manifest commit** Pages run `43140576433` subsequently succeeded. Rollback branch `production-last-known-good` was separately advanced to `db74b646e6fb18c1dee52ed0a519678c8074bcdb` using verified ref update. The automatic release workflow remains marked failed; the independent deployment and rollback evidence is recorded here.
- Validation limitations: no interactive authenticated Owner browser test, desktop/mobile/Safari test, or live Production open.

### Hidden Listings Production promotion — 2026-11-12-v02
- Previous Production: `2026-11-12-v01`. Approved Development source: `2026-11-12-v01` (`77793b6a073f45d9b46dd6513b50cc8489f01cf6`); promoted only the owner-only Hidden Listings shared Inventory interface.
- Hidden Listings now reuses Browse the Vault game tiles, search, filters, sorting, and pagination. Production's existing private Card Owner category filter was adapted to the shared workspace instead of being removed.
- Owner-only routing and `requireOwner` remain; hidden scope filters only draft lifecycle records; normal catalogue scopes continue to exclude drafts and archives. No SQL required.
- Production release manifest: `release-manifests/2026-11-12-v02.txt`. Full ZIP `Collect-TCG-Production-2026-11-12-v02-full.zip` SHA-256 `0d2285d8e34170032e3c014c069ee6e23dfeb536306c47f4ffaafae684400ffa`. Patch ZIP `Collect-TCG-Production-2026-11-12-v01-to-2026-11-12-v02-patch.zip` SHA-256 `b0ba3b2ccf31cbd8697a90aeac9d1e1f5975e7a98c6cadec342a7f26de31f071`.
- Production Release workflow `43134853427` passed JavaScript syntax, retained contracts, Hidden Listings contracts, SEO, and package integrity. GitHub Pages deployment `43134906950` succeeded for source `971bd8de3e128cb4874d65eb651fb86a9b29cade`. Rollback branch `production-last-known-good` was advanced to manifest commit `58b3debf21a80dd5eb2b2ee36e10f62fc428ab07` via verified ref update.
- The release workflow's final automatic deployment check was still waiting for a Pages run on the manifest commit, while the actual source commit Pages deployment succeeded. Treat workflow terminal status separately from independently confirmed Pages success.
- Validation limitations: no authenticated interactive Owner test, desktop/mobile/Safari browser test, or live Production opening.

### Previous Production promotion — 2026-11-12-v01
- Previous Production: `2026-11-10-v03`. Approved Development source: `2026-11-12-v01` (source `77793b6a073f45d9b46dd6513b50cc8489f01cf6`), with **only the Collect TCG 2 eBay URL correction** promoted.
- The active Production Contact, Owner eBay Ban List, and Card List Post Generator references to `COLLECT_TCG_2` now use `https://www.ebay.com/str/collecttcg2` instead of the UK storefront URL.
- Production files: `src/features/content/information.js`, `src/features/owner/ebay-banlist.js`, `src/features/social/posts-card-list.js`; release workflow `.github/workflows/release-production.yml`. Other Development-only changes, including the Hidden Listings shared Inventory workspace, were not promoted.
- SQL required: No. No database migration or backend change.
- Production release manifest: `release-manifests/2026-11-12-v01.txt`. Full package: `Collect-TCG-Production-2026-11-12-v01-full.zip` (SHA-256 `143c0b6579dd014e9af4eee8f38747aefcbafacc41941a6150d2d27ba2dab2e1`). Patch package: `Collect-TCG-Production-2026-11-10-v03-to-2026-11-12-v01-patch.zip` (SHA-256 `dd18b578bed5c73ba6141dd64f67707be6b0a708d1279e5a6e5df031c3e5bb1a`).
- Production Release workflow `43134003196` succeeded: Production JavaScript syntax, retained contracts, SEO regeneration, package integrity, GitHub Pages deployment, and advancement of `production-last-known-good`. Final Pages run `43134048295` succeeded.
- Validation limitations: Production was not manually opened to avoid Insights contamination; interactive desktop/mobile/Safari browser testing and authenticated Owner interaction were not performed.

### Latest Development release — 2026-11-12-v01
- Previous packaged Development release: `2026-11-10-v05`.
- Includes Development Hidden Listings shared Inventory workspace and the Collect TCG 2 eBay URL correction. Full and patch ZIPs were created, integrity-checked, uploaded, and recorded in `release-manifests/2026-11-12-v01.txt`; Development Release workflow `43133733570` succeeded.
- Development-only behavior remains excluded from Production unless separately approved.

## Historical reconciled state — 2026-11-10

### Latest Production promotion — 2026-11-10-v03
- Production 2026-11-10-v03 (previous accepted Production 2026-11-10-v02) promotes validated Development 2026-11-10-v05 (source c45f417c114c04bc87bfbcd5fc8e7a63e58cb25a).
- Changes: desktop Card Details **More** now includes **Download all listing images**. It creates a ZIP containing listing photos only, without the Inventory QR. Existing single-image downloads, eBay-generator ZIP behavior, and sold/reserved watermark behavior are retained.
- Production source c3ca934a6dcd5fb1e8ced00d42bb03f0ad1f2f23; immutable manifest release-manifests/2026-11-10-v03.txt recorded at f34534a03d61cbf5c063c9d36fb55a2c016b30cd.
- Full ZIP Collect-TCG-Production-2026-11-10-v03-full.zip SHA256 e737dd3dd46f4509a59af73096649c2098ec5fd308a52ee2b4ccaf81099e2ca8.
- Patch ZIP Collect-TCG-Production-2026-11-10-v02-to-2026-11-10-v03-patch.zip SHA256 ece1413051b1cea98da75990ae9fee45017ce92b8dbefaef2eb409d7667643a2.
- Production Release workflow 42832447033 passed all application validation and package gates but timed out waiting for GitHub Pages, which canceled that deployment. A behavior-neutral Pages retry commit 0fa0b7f67facb17d46e69e6502749412d3d7f35c deployed successfully through Pages workflow 42834550533; production-last-known-good advanced to that deployed commit.
- SQL/database/RLS/Edge Function change required: No. Production-specific QR Generator, Production scanner endpoint, analytics/privacy boundaries, and Owner authorization protections were retained.
- Validation limitations: Production was not manually opened; interactive desktop/mobile/Safari browser testing was not performed.

### Latest Production promotion — 2026-11-10-v02
- Production `2026-11-10-v02` (previous accepted Production `2026-11-07-v01`) promotes validated Development `2026-11-10-v04` (source `2777969a4476c95cae58ef41c7bbca2d6a1d77c9`).
- Changes: the Owner eBay After Purchase template includes weekend dispatch timing; available cards with a valid saved HTTPS eBay listing URL now show **View on eBay ↗** next to **Contact to Buy**. On mobile, the paired actions are equal, compact 78px controls. Cards without a valid eBay listing retain the established contact-only path.
- Production source `2fd0920b3e594aa6954370e8cbc2107061b52ef2`; immutable manifest `release-manifests/2026-11-10-v02.txt` recorded at `f18846cd8aa3d118e98eaed2d0d671eadf424438`.
- Full ZIP `Collect-TCG-Production-2026-11-10-v02-full.zip` SHA256 `c172916500e59992fe32aa1746370aa0767be9da9e58e0f56b2837cf9e8cc1cc`.
- Patch ZIP `Collect-TCG-Production-2026-11-07-v01-to-2026-11-10-v02-patch.zip` SHA256 `b1436b60c2758e4ff67a5356e689621a6b22f067729399970550b64446a3d727`.
- Production Release workflow `42818203155` passed rollback-anchor, Production syntax, retained and direct-eBay/mobile contracts, SEO validation/regeneration, package integrity, and final Pages deployment. GitHub Pages workflow `42818269347` deployed successfully; `production-last-known-good` advanced to `f18846cd8aa3d118e98eaed2d0d671eadf424438`.
- SQL/database/RLS/Edge Function change required: No. Production-specific QR Generator, scanner endpoint, analytics/privacy boundaries, and Owner authorization protections were retained.
- Validation limitations: Production was not manually opened; interactive desktop/mobile/Safari testing was not performed.

### Incomplete Production promotion — 2026-11-10-v01 (not accepted)
- The Owner eBay After Purchase message source was updated to say: “It will be shipped over the weekend.” Production cache registration was refreshed, and the Production release workflow was hardened against concurrent SEO-refresh push races.
- Immutable manifest `release-manifests/2026-11-10-v01.txt` was recorded at `d10a2ee9e805e23a4f5d62bfc9303763731df009`, with Development source `aba745c2aa04ca7088f1f8a26f79ad65d5c4fb25`. Full ZIP SHA256 `d27dc1c79b83c05fc13d65e2da1c92957aa832b60c152f193bec6ce46fc8049a`; patch ZIP SHA256 `a90f3cdb3f6f796f6ee97b1727d0bf70847d3c36e84d0a5666f059e5aca7d941`.
- Production Release workflow `42803886315` passed source, retained-contract, syntax, SEO, and package validation, but failed its final Pages-deployment wait. GitHub Pages run `42803941060` subsequently completed with `failure`.
- This is **not** an accepted Production release. At that time, `production-last-known-good` remained at `80173ca41ee693d1773e1936c7ee6154a0915c7f` (Production `2026-11-07-v01`); it was later superseded by the successful v02 release below.
- SQL/RLS/Edge Functions: none. No live Production opening or interactive desktop/mobile/Safari testing was performed.

### Latest Production promotion — 2026-11-07-v01
- Production `2026-11-07-v01` (previous `2026-11-05-v02`) promoted the validated Development `2026-11-07-v01` Insights country attribution change (Development source `89d2bc6c17a9cfbba62de3812201328880706baf`).
- Production package source `7bb88c0f80b78f997c98c8f0ab29389d681fba31`; immutable manifest `release-manifests/2026-11-07-v01.txt` recorded at `80173ca41ee693d1773e1936c7ee6154a0915c7f`.
- Full ZIP `Collect-TCG-Production-2026-11-07-v01-full.zip` SHA256 `1a1ec8e2baaff8ab1a718d1b8b8459039eb8456f07e38a7c5fe0c50b57c91160`.
- Patch ZIP `Collect-TCG-Production-2026-11-05-v02-to-2026-11-07-v01-patch.zip` SHA256 `23d5ef519a3b38f4e5c818b8b13f44b20d6afe59a581ccea65ab33604cf7e865`.
- Production Release workflow `42379610182` succeeded, including rollback anchor, all Production JavaScript syntax, retained contracts, Insights country attribution, SEO, package integrity, and successful Pages deployment `42379642635`. Workflow advances the last-known-good rollback branch after Pages success.
- Scope: Owner Insights Recently Viewed Cards country labels using existing country analytics; Insights module cache refreshed. No SQL, RLS or Edge Function changes. Production-specific QR Generator, scanner, public behavior and analytics boundaries retained.
- Limitations: no live Production opening; interactive desktop/mobile/Safari browser testing not performed.

### Previous validated releases (2026-11-05-v01)
- Development: `2026-11-05-v01`; previous `2026-11-03-v02`; manifest `release-manifests/2026-11-05-v01.txt`; package source `9f8312141068c2e7f33b85b8b341863255ff71ae`.
- Development full ZIP: `Collect-TCG-Dev-2026-11-05-v01-full.zip` (SHA256 `6d00cb3c09bf04efea15d45a705b807ed07f6a8c75e7b2de4c2ecc3971dafe24`).
- Development patch ZIP: `Collect-TCG-Dev-2026-11-03-v02-to-2026-11-05-v01-patch.zip` (SHA256 `f1c31d9090c662e3e1b5f60742c4e912a0ceaba025b71cc238662a413b694eec`).
- Production: `2026-11-05-v01`; previous `2026-11-03-v02`; manifest `release-manifests/2026-11-05-v01.txt`; package source `838e0fcdba04101c2dca4558d21de722c6a6b4e6`; manifest/rollback commit `d7696ef2988ffd41bc6a20e1345ff46736fc7aeb`.
- Production full ZIP: `Collect-TCG-Production-2026-11-05-v01-full.zip` (SHA256 `37849152060388021a885d2530225edc316cc6a2ae8f83c6855f8540cc1b65ad`).
- Production patch ZIP: `Collect-TCG-Production-2026-11-03-v02-to-2026-11-05-v01-patch.zip` (SHA256 `20e1b0d970ad47a9b67b958f22cc18cd8914bdcc4668a2cf51bec17f02b4b878`).
- Development v01 release validation, packages, immutable manifest and GitHub Pages deployment succeeded. Development SEO refresh also succeeded after updating the baseline checker and legacy analytics cache-version assertions.
- Production v01 independently passed the Production release workflow; packages and immutable manifest were recorded; GitHub Pages deployment succeeded; `production-last-known-good` advanced to `d7696ef2988ffd41bc6a20e1345ff46736fc7aeb`.
- No new SQL/Edge Function/RLS migration was required. Interactive desktop/mobile/Safari browser testing and live Production opening were not performed.

### Promoted Development changes
- Facebook single-card posts include an optional saved eBay listing URL after the Collect TCG card URL.
- Sale conversion snapshots resolve the actual card creation date from the database when omitted from the local card object. Unknown dates are recorded as unknown rather than inventing a January 2000 listing date.
- SEO card titles now include game and series to distinguish similarly named cards.
- Preserve Production-specific QR Generator, scanner endpoint, analytics/privacy boundaries and stable SEO URLs. Keep Development analytics-test exclusions out of Production.
- Development's `tools/check.mjs` and `tools/release-contracts.sh` were corrected to match the current baseline format and analytics cache version; Production's `tools/check-production.mjs` baseline validation was updated accordingly.
- All prior `2026-11-03-v02` release history remains immutable.

### Shared Supabase data correction
- On 2026-11-04, the existing sale snapshot `card_sale_snapshots.id=43` for LUFFY (`card_id=c21edd25-757c-4f5c-aa5f-0e909c3e0ca4`) was explicitly approved and updated from `days_listed=9803` to `34` in the shared database; readback confirmed 47 snapshots, average 10 days, and no snapshots over 1000 days. This data fix affects both environments and does not imply a Production frontend deployment.

### Latest validated releases — 2026-11-05-v02
- Development `2026-11-05-v02` (previous `2026-11-05-v01`), manifest `release-manifests/2026-11-05-v02.txt`, source `c45f6ae7ea4815aae1e3bc4c4c7078d54b92fd1d`. Development Release workflow 42034890411 succeeded, including JavaScript syntax, regression and eBay-footer checks, SEO, repository/CSS validation, full/patch package integrity. Development Pages deployment 42034939622 succeeded.
- Development full ZIP `Collect-TCG-Dev-2026-11-05-v02-full.zip` SHA256 `f3ce34887b14ffbc1f2db1e173c46dae9f81404d8cf5e4473b55675fe549a3cb`; patch ZIP `Collect-TCG-Dev-2026-11-05-v01-to-2026-11-05-v02-patch.zip` SHA256 `6d401a0eeaaa7678750de5ae2ff85c3a2c185548186446e1ed0ac64c139293b1`.
- Production `2026-11-05-v02` (previous `2026-11-05-v01`), promoted from Development `2026-11-05-v02`, manifest `release-manifests/2026-11-05-v02.txt`, package source `698ef031a53425d55a4c278c92736f6a7a0775be`, manifest/rollback commit `d0d90b1bdbc9a117a49749680aa5e2c3be974555`. Production Release workflow 42035576367 succeeded after correction of two stale retained-module cache checks; Production Pages deployment 42035628327 succeeded and rollback anchor was advanced.
- Production full ZIP `Collect-TCG-Production-2026-11-05-v02-full.zip` SHA256 `499590cb45084667e9a10f0572500bc506ac4821b5438fb5bd3b15f217cce441`; patch ZIP `Collect-TCG-Production-2026-11-05-v01-to-2026-11-05-v02-patch.zip` SHA256 `399ca43693702f5307862147107ca2ab5c309c73d925ee598a09122a66180383`.
- Both Full Card List and Short Drop Facebook posts include exactly one footer listing the five official eBay accounts from the Contact page. Removed the phrase about viewing seller history and feedback. Only `posts-card-list.js`, its cache import in `posts.js`, and release workflow files were changed for the promotion; Production-specific modules remain retained.
- SQL required: No. Validation limitations: interactive desktop/mobile/Safari browser tests not performed; live Production not opened to avoid analytics contamination.

## Historical Development release record (2026-11-03-v01)
Development release at time of this record: `2026-11-03-v01`
Previous Development: `2026-11-02-v03`
Development release manifest: `release-manifests/2026-11-03-v01.txt`
Development v01 package source commit: `8d7a606445ce485a484235136902efdc4a0d7147`
Development v01 manifest commit: `e1eb3109a8eab4fade3293214c375649adb38d1b`

### Development package record — 2026-11-03-v01
- Full ZIP: `Collect-TCG-Dev-2026-11-03-v01-full.zip`
- Full SHA256: `f9fcde33367e3183e7abf1e8515e1050a9a14a1ad19eb28a49f5a5b9cd659867`
- Patch ZIP: `Collect-TCG-Dev-2026-11-02-v03-to-2026-11-03-v01-patch.zip`
- Patch SHA256: `728a8e4fb80cdfdadc702e0fb64ee8d187cd959e0e76c7e1b69a8382e6024e2e`

Current Development behavior:
- Owner Inventory Tools has a dedicated `eBay` category consolidating `eBay Messages`, `eBay Ban List`, and `eBay Listing Status`.
- eBay Messages contains separate `After Purchase` and `After Shipped` templates. The After Shipped template asks a satisfied buyer to leave positive feedback for the store.
- The legacy Buyer Messages Activity link is removed from the rendered Inventory Tools navigation by the consolidated eBay tools module.
- The existing eBay Ban List remains Owner-only and Supabase/RLS protected; its old route redirects into `Inventory Tools > eBay > eBay Ban List`.
- Existing Listed on eBay status, optional eBay URL, public On eBay badge and Owner `On eBay only` inventory filter remain retained.
- MYR below RM400 continues current-rate USD/SGD conversion rounded to the nearest whole amount; RM400+ retains the established upward pricing rule.
- Development SEO refresh remains release-agnostic, was regenerated/validated for this release, and retains `noindex,nofollow,noarchive`.
- Owner-only AI Card Scanner, QR Generator, generators, private analytics and established Owner Inventory Tools remain retained.
- SQL/schema/RLS/Edge Function change required by `2026-11-03-v01`: No.

Development v01 validation completed:
- feature regression tests passed;
- all Development JavaScript syntax checks passed;
- eBay tools/messages/ban-list/listing-status contracts passed;
- retained FX and HEIC contracts passed;
- repository/CSS/release contracts passed;
- SEO self-test, generation and output validation passed;
- full/patch ZIPs created and integrity-checked;
- immutable manifest/checksums recorded.

Development validation limitations:
- Interactive desktop/mobile/Safari browser testing was not performed for v01.

## Historical Production release record (2026-11-03-v01)
Production release at time of this record: `2026-11-03-v01`
Previous Production: `2026-11-02-v03`
Development promoted from: `2026-11-03-v01` source `8d7a606445ce485a484235136902efdc4a0d7147`
Production release manifest: `release-manifests/2026-11-03-v01.txt`
Production v01 package source commit: `d5b23f2448bf4b8af35d8bff9d58099fe9531b9a`
Production v01 manifest commit / validated rollback anchor: `c907d0c685ef0e0b6f3b36d82dc997855c44c0ba`

### Production package record — 2026-11-03-v01
- Full ZIP: `Collect-TCG-Production-2026-11-03-v01-full.zip`
- Full SHA256: `97f2c93f24aad47f67943fb85f6ad7069bbb4f03c1804a506aa9214b29ad9636`
- Patch ZIP: `Collect-TCG-Production-2026-11-02-v03-to-2026-11-03-v01-patch.zip`
- Patch SHA256: `272ffed4f7800cc198028d902a954c0dd3def361e8878a20c6a863eb391bcf08`

### Production 2026-11-03-v01
Purpose: consolidate Owner eBay tools under Inventory Tools > eBay, add a separate After Shipped feedback message, and refresh Production SEO output.

Current Production behavior:
- Owner Inventory Tools now exposes a dedicated `eBay` category with `eBay Messages`, `eBay Ban List`, and `eBay Listing Status`.
- eBay Messages contains separate After Purchase and After Shipped copyable templates; After Shipped asks satisfied buyers for positive store feedback.
- eBay Ban List remains Owner-only and protected by existing Supabase RLS; the former standalone route redirects into the consolidated eBay tools area.
- Existing eBay listing-status controls and public On eBay behavior are retained.
- Production-specific QR Generator, scanner endpoint, analytics/privacy boundaries, generators, Contact to Buy, giveaways and stable public URLs remain retained.
- Production SEO was regenerated and validated with index/follow card metadata, sitemap/robots checks and UUID exclusion.
- Below RM400 FX whole-number conversion and RM400+ upward pricing behavior remain unchanged.
- SQL/database/RLS/Edge Function change required by v01: No.

Production v01 validation completed:
- rollback anchor validated;
- all Production JavaScript syntax checks passed;
- Production/retained and consolidated eBay tools contracts passed;
- SEO workflow guard, SEO self-test, regeneration and output validation passed;
- full/patch ZIPs created and integrity-checked;
- immutable `2026-11-03-v01` manifest/checksums recorded;
- GitHub Pages deployment for the release manifest commit completed successfully;
- `production-last-known-good` advanced to `c907d0c685ef0e0b6f3b36d82dc997855c44c0ba` after Pages success.

Production validation limitations:
- Live Production was not manually opened to avoid contaminating Insights.
- Interactive desktop/mobile/Safari browser testing was not performed.

## Historical immutable state retained
- Production `2026-11-02-v03` / Development `2026-11-02-v03` remain immutable and introduced whole-number current-rate FX conversion below RM400.
- Production `2026-11-02-v02` / Development `2026-11-02-v02` remain immutable and introduced normal current-rate FX conversion below RM400 with two-decimal output before v03 changed that low-price output to whole numbers.
- Production `2026-11-02-v01` remains immutable and contains the validated eBay import-duty refusal notice and Buyer Message `Collect TCG` signature promotion.
- Development `2026-11-02-v01` remains immutable as an earlier Development release.
- Production `2026-11-01-v03` remains immutable and contains the release-agnostic SEO/release infrastructure update.
- Production `2026-11-01-v02` remains immutable and contains earlier Buyer Messages/eBay generator messaging promotion.
- Production `2026-11-01-v01` / Development `2026-11-01-v01` remain immutable prior releases containing eBay listing-status and quick-action viewport preservation.
- Production `2026-10-31-v02` / Development `2026-10-31-v02` remain immutable prior releases containing Inventory sorting and responsive toolbar improvements.
- Production `2026-10-31-v01` / Development `2026-10-31-v01` remain immutable prior releases containing Owner image workflow and PSA POP improvements.
- Production `2026-10-30-v04` / Development `2026-10-30-v06` remain immutable prior releases and retain the modern HEIC decoder path.
- Production `2026-10-25-v03` added the Owner eBay Ban List and `migrations/2026/2026-10-25-v03-EBAY-BANLIST.sql`, applied and verified on Supabase project `cbzytysxtdcqxuckspye`.

## Canonical retained behavior
Preserve public card pages/SEO/stable URLs/SPA history; Related Cards/Trending/discovery attribution; Inventory/Collection/Sold/Reserved/Favorites; Inventory sorting and custom ordering; Owner Mode and Owner-only tools; JPEG/PNG/WebP/HEIC/HEIF listing photos; compact Owner Inventory Tools; Owner categories/Unassigned Owners; inventory value; eBay Messages; private analytics/Buyer Preview; Owner-only AI Card Scanner; eBay Ban List and listing status; QR Generator; Post Generators/giveaways; Contact to Buy; Malaysia/Singapore messaging; Supabase/RLS and analytics boundaries; Safari-safe layout; Development analytics-test exclusion in Development only.

## Intentionally removed / excluded
Do not restore Download Share Preview; V200 inquiry basket; V201 custom Share menu/grid; V202 share-menu experiment; V203/V204 compact-layout experiments; abandoned/superseded scanner/layout experiments; old Beta runtime dependencies; Development-only analytics-test behavior in Production; post-v09 duplicate Inventory Manager/dashboard renderer.

## SQL / database baseline
- Latest relevant Production migration remains `migrations/2026/2026-10-25-v03-EBAY-BANLIST.sql`.
- `public.ebay_banlist` remains Owner-only through RLS.
- Card Owner assignment uses existing private `card_owner_private` metadata and authorization.
- Production `2026-11-03-v01` required no SQL/database/RLS/Edge Function change.

## Release contract
A release is complete only after applicable implementation, validation, regression review, committed-file inspection, package integrity checks, immutable manifest, Pages deployment and rollback protection are confirmed. **Tested** means executed; **Statically verified** means repository/code inspection only; **Not tested** means unavailable/not performed. Do not live-open Production for routine testing without explicit authorization.

## Baseline maintenance
Reconcile this file in both Development and Production repositories after every accepted release or meaningful state change. Preserve historical release facts and retained/removed behavior; never rewrite immutable manifests from assumptions.


## Current working baseline — 2026-11-13 (post-release maintenance; not an immutable release)

This section records subsequent GitHub commits and does **not** supersede the last validated immutable release manifest, change the protected rollback anchor, or imply a successful browser-test matrix.

### Production and Development state
- Card-detail purchase-area Safari mitigation: constrain desktop Contact to Buy / eBay purchase action heights and avoid percentage-height stretching of the right column. Development commits `ad868cec` (CSS) and `1ded49da` (stylesheet cache); Production commits `d4d24f0b` (CSS) and `5c0b0d9b` (stylesheet cache).
- eBay Post Generator **Prepare eBay Listing** now downloads the selected card's image ZIP **without copying** the title, item specifics or description to the clipboard. The separate Copy Title, Copy Item Specifics, Copy Description and Copy All controls retain explicit clipboard behavior. Both repositories received the marketplace module update and import-chain cache refresh on 2026-11-13.
- Production eBay generator final code/cache commit: `151003ef591ec570ea11285edf8f7d60b9ae1989`; Development final code/cache commit: `ced0d43f456f3aa2c2ff4d251b3fb8768d1fb063`.
- Existing eBay image ZIP download behavior, Owner access checks, card selection and listing text fields remain retained.
- The 2026-11-13 maintenance changes require no known SQL, Supabase RLS or Edge Function migration.
- **Verification scope:** GitHub write operations succeeded and source behavior was inspected. No interactive Safari/Chrome/Firefox/Edge/mobile regression run, release-package checksum, new immutable release manifest, Pages deployment confirmation or rollback-anchor advancement is claimed for these maintenance commits.

### Forward maintenance rules
- Do not reintroduce automatic clipboard writes in Prepare eBay Listing. Copying must remain an explicit action on a dedicated Copy button.
- Do not restore the desktop percentage-height purchase CTA behavior that caused Safari's tall yellow panel.
- Preserve Development and Production separation; promote only explicitly approved changes. Keep immutable historical release records and last-known-good rollback anchors unchanged until the full release validation contract is satisfied.


## Production promotion — 2026-11-13 (Development to Production)

- Promoted Facebook Post Generator sold-card behavior: replace **only** the price/details card URL with a single line `💰 SOLD PRICE: USD [recorded price]` for Sold cards; keep Available card price/details URLs unchanged. Missing sold prices display `Price unavailable`. Production commit `092e2a7b`.
- Preserve saved **eBay Listing URL** for both Sold and Available cards, independent of whether the website card URL appears in the post. Production commit `0d6af7cb`. Never remove this URL while changing price display.
- Promoted latest qualified-view country and Mobile/PC context in Owner Insights, with graceful `Country unknown` / `Device unknown` fallbacks, and coarse device recording for new qualified views. Production commits `903f9f22`, `2bba9d69`. Existing historical records may lack device data. The shared Supabase migration had previously been applied; end-to-end live device capture is not separately verified.
- Updated Production module import versions and browser entry cache keys in `2766780a`, `8c32fd05`, `c722134b`.
- **Production SEO refresh validated:** GitHub Actions run `43411254815` completed successfully with Production repository checks, generator self-test, generated SEO page checks and refreshed-page commit. This is SEO workflow validation, not an interactive multi-browser release regression or immutable release manifest.
- Preserve the existing Production rollback anchor, historical release manifests, Safari purchase-button sizing, eBay ZIP download behavior and explicit-only clipboard copying.


## Production promotion candidate — 2026-11-14

- Production release `2026-11-14-v01` is sourced from Development `2026-11-14-v01` (`a9e2d7fd08aedd9c9b45596a5481be2b1d18b635`). The release manifest records completed packaging. Pages served the release assets. Rollback-anchor advancement was not confirmed.
- Desktop inventory sort and filter controls use 11px type and 40px height at widths of 992px and above, with an 18 × 18px eBay checkbox. About Us lists the five official eBay accounts.
- The November 13 sold-post and Insights updates were already present. Development eBay feedback and its separate SQL migration are excluded. This promotion requires no SQL.
