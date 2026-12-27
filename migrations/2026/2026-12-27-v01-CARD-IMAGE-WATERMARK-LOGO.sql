-- Record of shared migration 20261227110553 2026_12_27_v01_card_image_watermark_logo.
-- Applied and verified on project cbzytysxtdcqxuckspye before this Production promotion.
-- Allows watermark_style 'logo' in addition to null, 'full' and 'website'.
-- RLS, policies, grants and existing rows were not changed.

alter table public.card_image_variants
  drop constraint if exists card_image_variants_watermark_style_check;

alter table public.card_image_variants
  add constraint card_image_variants_watermark_style_check
  check (
    watermark_style is null
    or watermark_style = any (array['full'::text, 'website'::text, 'logo'::text])
  );
