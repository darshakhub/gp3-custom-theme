# GP3 Homepage Architecture Audit

Date: 2026-11-04  
Scope: architecture review and preparation only. No storefront redesign or homepage migration was performed.

## 1. Executive summary

The theme is a Dawn-based Shopify theme with a GP3 design layer. The PDP has a structured section architecture in [`templates/product.gp3.json`](./templates/product.gp3.json), while the homepage is currently represented by one large `custom-liquid` section in [`templates/index.json`](./templates/index.json).

The PDP foundation is reusable enough to support homepage work. A dedicated `gp3-home-hero.liquid` section now provides the approved Figma hero on the separate `page.gp3-home` template, while the existing `templates/index.json` Custom Liquid homepage remains untouched until the new page is reviewed and selected for launch.

No existing sections were removed or visually changed during this audit.

### Separate GP3 homepage template

The approved homepage header is implemented as a controlled variant of the
existing Dawn header and is enabled only when a Shopify Page uses the `gp3-home`
template suffix. The template is [`templates/page.gp3-home.json`](./templates/page.gp3-home.json).
This preserves the current `templates/index.json` homepage and all PDP/header
behavior while providing a safe, editable homepage composition point in the
Theme Editor. The variant reuses the existing announcement bar, navigation
menu, cart/account behaviors, logo settings, and CTA link; it changes only the
Figma-approved homepage header presentation.

## 2. Theme architecture reviewed

Reviewed:

- [`assets/gp3-foundation.css`](./assets/gp3-foundation.css)
- [`layout/theme.liquid`](./layout/theme.liquid)
- [`templates/index.json`](./templates/index.json)
- [`templates/product.gp3.json`](./templates/product.gp3.json)
- [`templates/page.preorder.json`](./templates/page.preorder.json)
- All current `sections/gp3-*.liquid` files
- Header/footer group configuration
- Theme settings and theme data
- Dawn assets, snippets, sections, templates, and commerce scripts

The base theme remains Dawn infrastructure. GP3 additions are layered through Liquid sections, `gp3-foundation.css`, global CSS variables emitted by [`layout/theme.liquid`](./layout/theme.liquid), and GP3-specific assets.

## 3. Current homepage architecture

[`templates/index.json`](./templates/index.json) currently contains one top-level section:

- `custom-liquid`

That section contains the complete GP3 hero as a large JSON-escaped HTML/CSS payload. It currently owns:

- Hero markup
- Hero copy
- Morning/Afternoon/Evening phase markup
- CTA markup
- Inline `<style>` block
- Colors
- Typography values
- Container width
- Desktop/tablet/mobile spacing
- Responsive rules
- Hard-coded product URLs

This is valid Shopify content, but it is not a maintainable homepage architecture. It bypasses section schema settings, prevents clean content ownership in Theme Editor, duplicates design-system primitives, and makes future Figma comparison difficult.

The existing Custom Liquid hero must remain until its content, visual behavior, responsive behavior, and dynamic requirements are captured by a replacement section.

## 4. Existing GP3 section inventory

| Component | Existing file | Current use | Reusable? | Homepage use | Data source | Action |
|---|---|---|---|---|---|---|
| Product Hero | [`sections/gp3-product-hero.liquid`](./sections/gp3-product-hero.liquid) | `product.gp3.json` | No, PDP-specific | No | Shopify product, variants, media, selling plans, section settings | Keep as PDP section; do not generalize now |
| Ingredient Explorer | [`sections/gp3-content-grid.liquid`](./sections/gp3-content-grid.liquid) | `product.gp3.json` | Reusable with refactoring | Possible “system/science” use | Blocks now; metaobject recommended later | Keep; centralize ingredient data later |
| Daily Rhythm | [`sections/gp3-daily-rhythm.liquid`](./sections/gp3-daily-rhythm.liquid) | `product.gp3.json` | Reusable with small refactoring | Yes | Blocks and image pickers | Reuse for homepage after content review |
| Science Media/Text | [`sections/gp3-media-text.liquid`](./sections/gp3-media-text.liquid) | Three instances in `product.gp3.json` | Yes, with controlled variants | Yes | Section settings and image picker | Reuse; avoid duplicate science sections |
| Process Steps | [`sections/gp3-process-steps.liquid`](./sections/gp3-process-steps.liquid) | `product.gp3.json` | Reusable with small refactoring | Yes | Blocks, section CTA settings | Reuse for Open / Pour / Mix / Go |
| What's in the Box | [`sections/gp3-whats-in-box.liquid`](./sections/gp3-whats-in-box.liquid) | `product.gp3.json` | PDP/product-offer oriented | Maybe | Image pickers, blocks, section settings | Keep; adapt only if homepage requires it |
| Immediate Benefit | [`sections/gp3-immediate-benefit.liquid`](./sections/gp3-immediate-benefit.liquid) | `product.gp3.json` | Reusable with small refactoring | Yes | Image picker and blocks | Reuse for homepage benefits/trust |
| Testimonials | [`sections/gp3-testimonials.liquid`](./sections/gp3-testimonials.liquid) | `product.gp3.json` | Reusable | Yes | Blocks now; testimonial metaobject recommended | Reuse; migrate content source later |
| Benefits Row | [`sections/gp3-benefits-row.liquid`](./sections/gp3-benefits-row.liquid) | `product.gp3.json` | Reusable | Yes | Blocks and image pickers | Reuse for trust/value row |
| FAQ | [`sections/gp3-faq.liquid`](./sections/gp3-faq.liquid) | `product.gp3.json` | Reusable | Yes | Blocks now; FAQ metaobject recommended | Reuse; centralize content later |
| Product Preorder | [`sections/gp3-product-preorder.liquid`](./sections/gp3-product-preorder.liquid) | `page.preorder.json` | PDP/preorder-specific | No | Product data plus section settings | Legacy/transitional candidate; do not use for homepage |

## 5. Section-by-section findings

### `gp3-product-hero.liquid`

This is the primary PDP section. It correctly reads product title, media, selected variant price, availability, and selling-plan allocations. It also contains preorder and subscription presentation branches. It should remain PDP-specific. It includes section-level editorial settings and block-based trust/accordion content. It should not be reused as a homepage hero.

Commerce values are dynamically sourced in the implementation, but some CTA labels and explanatory defaults are editorial settings. That separation is appropriate.

### `gp3-content-grid.liquid`

This is the Ingredient Explorer. It is structurally reusable, but its current content is block-driven and the PDP template contains the ingredient families directly. The six-family pattern is a strong candidate for a `GP3 Science Topic` or `GP3 Ingredient Family` metaobject later. Current placeholder behavior includes a visible `ICON` fallback when no icon is uploaded.

### `gp3-daily-rhythm.liquid`

This is reusable for the Morning / Afternoon / Evening system. It supports background and icon image pickers and block copy. The section currently keeps legacy asset filenames as internal fallbacks. Those fallbacks are useful for backward compatibility but should not be exposed as merchant-facing filename fields.

### `gp3-media-text.liquid`

This is the best existing reusable section for science, brand philosophy, performance, and founder/trust narratives. It supports media-left/media-right layouts, background color, eyebrow, heading, body, and CTA. It still has legacy fallback asset handling and inline section CSS. A controlled theme variant model would be preferable to creating multiple near-identical sections.

### `gp3-process-steps.liquid`

This is structurally reusable for Open / Pour / Mix / Go. It has block-based steps and image picker support. Technical debt remains: its fallback primary CTA can include the static string `Start GP3 - $379 / Month`. It must not own commerce pricing. Future use should pass a product/resource link and use product data or editorial CTA copy.

### `gp3-testimonials.liquid`

This is reusable and already supports blocks, avatar image pickers, star display, drag behavior, auto-scroll, reduced-motion handling, and horizontal overflow. It currently uses fallback avatar assets and block content. Testimonials should eventually be sourced from a reusable metaobject if the same reviews appear on the homepage, PDP, and future landing pages.

### `gp3-faq.liquid`

This is reusable and uses accessible `details`/`summary` patterns with a single-open accordion behavior supplied by the section behavior. It is currently block-driven and contains PDP-specific questions in the product template. It should remain reusable while FAQ entries are eventually centralized in a metaobject library.

### `gp3-benefits-row.liquid`

This is reusable for four-column value/trust content. It supports uploaded icon images and internal legacy fallback assets. It should be reused on the homepage instead of creating a second benefits-row implementation.

### `gp3-immediate-benefit.liquid`

This is reusable with small refactoring. It supports a media image and benefit blocks with uploaded icons. Its one-line markup reduces maintainability and makes future accessibility review harder. It should not be rewritten as part of the initial homepage architecture audit, but it is a refactoring candidate.

### `gp3-whats-in-box.liquid`

This is strongly product-offer oriented and currently uses static GP3 asset fallbacks plus uploaded images. It should remain available for PDP/product landing pages. It should only be reused on the homepage if the homepage explicitly needs a product contents section.

### `gp3-product-preorder.liquid`

This is a separate, older preorder product presentation used by [`templates/page.preorder.json`](./templates/page.preorder.json). It contains static subscription-oriented defaults such as monthly subscription copy and price-like values. It is a legacy/transitional candidate and should not be introduced into new homepage composition.

## 6. Shared foundation and design-system findings

[`layout/theme.liquid`](./layout/theme.liquid) emits GP3 variables for:

- Brand colors: black, pink, gold, Morning orange, Afternoon blue, Evening purple
- Text colors, borders, backgrounds, focus color
- Nunito Sans font stack
- Container max width: `132.6rem` / 1326px
- Mobile gutter: `2rem`
- Tablet gutter: `2.4rem`
- Section spacing
- Radii
- Focus ring

[`assets/gp3-foundation.css`](./assets/gp3-foundation.css) provides:

- `.gp3-container`
- GP3 button and focus-state behavior
- Header/footer GP3 overrides
- PDP container alignment
- Desktop/tablet/mobile gutter behavior
- Shared color and typography usage

The homepage Custom Liquid does not use this system consistently. It defines its own `1180px` container, hard-coded colors, hard-coded typography, and duplicated button styles. Future homepage sections must use `.gp3-container`, GP3 tokens, and the existing button system.

There is currently no `assets/gp3-home.css`. It should only be introduced when at least two homepage sections genuinely share homepage-specific layout primitives. A dedicated file is likely appropriate after the first two homepage sections are designed, but it should not be created speculatively during this audit.

## 7. Container/grid findings

Canonical GP3 container:

```css
.gp3-container {
  width: min(calc(100% - (2 * var(--gp3-page-gutter))), var(--gp3-container-max));
  margin-inline: auto;
}
```

Current tokens:

- Desktop max: 1326px
- Tablet gutter: 24px
- Mobile gutter: 20px

The homepage currently uses `width: min(100% - 48px, 1180px)`, which is an independent and narrower grid. This is the primary structural mismatch to resolve during homepage implementation. It should be migrated to `.gp3-container` rather than copied into a new section.

## 8. Static content findings

Static editorial content is present in:

- Homepage Custom Liquid hero
- PDP template section settings and block settings
- Default values in GP3 section schemas
- Fallback assets and default CTA labels

Static editorial content is acceptable as a default, but future homepage sections should expose normal content through section settings and blocks so merchants can edit it in Theme Editor.

## 9. Static commerce findings

Commerce values are correctly dynamic in the current PDP hero where rendered:

- Product title comes from `product.title`
- Media comes from `product.media`
- Price comes from the selected variant
- Availability comes from `variant.available`
- Selling plan values come from product selling-plan allocations

Technical debt remains in non-primary/legacy surfaces:

- `gp3-process-steps.liquid` has a static fallback CTA containing `$379 / Month`.
- `gp3-product-preorder.liquid` has static subscription-like defaults and price-like copy.
- `templates/product.gp3.json` contains an editorial process CTA with `$379 / Month`.

These should be documented and removed or made dynamic during a later commerce/content cleanup, not during this architecture-only pass.

## 10. Placeholder-content findings

Current placeholder or transitional content includes:

- Ingredient Explorer visible `ICON` fallback
- Generic section defaults such as “Add supporting content here.”
- Legacy fallback image filenames
- Process-step fallback artwork/sprite behavior
- Default/placeholder testimonial and avatar content in section presets
- Product-specific educational copy embedded in the PDP template

No placeholder content was removed during this audit.

## 11. Hard-coded link findings

The following hard-coded URL patterns were found:

- Homepage hero links directly to `/products/gp3-complete-daily-nutraceutical-system`.
- Header group settings contain `https://gevrxs.myshopify.com/products/gp3-complete-daily-nutraceutical-system`.

Relative URLs are safer than hard-coded store domains, but new sections should prefer Shopify URL/resource settings or product/page references. Existing links should be migrated carefully because header and PDP behavior are explicitly out of scope for this audit.

## 12. Reusable primitive recommendations

Recommended primitives, in order of confidence:

1. Existing `.gp3-container`
2. Existing GP3 button classes and focus behavior
3. A small `snippets/gp3-section-header.liquid` only after confirming repeated semantic markup across the first homepage sections
4. A shared media/text configuration model through `gp3-media-text.liquid`
5. Shared testimonial and FAQ rendering after metaobject decisions are made

Do not create snippets merely to wrap one-off markup. The section-header snippet becomes worthwhile when the homepage uses the same eyebrow/heading/body structure in at least three sections.

## 13. Metaobject recommendations

### GP3 Formula

Recommended fields:

- `name`
- `phase`
- `short_title`
- `heading`
- `description`
- `color`
- `icon`
- `image`
- `benefit_summary`
- `cta_label`
- `cta_link`

Expected entries: Morning, Afternoon, Evening.

Use this for Daily Rhythm, Process Steps, system overview, and future formula-related sections. Do not implement it until the store’s Custom Data setup and connected theme tooling are confirmed.

### GP3 Testimonial

Recommended fields:

- `headline`
- `quote`
- `customer_name`
- `customer_role`
- `customer_image`
- `rating`
- `verified`
- `source`
- `featured`

Use this when testimonials are shared between homepage, PDP, and landing pages.

### GP3 FAQ

Recommended fields:

- `question`
- `answer`
- `category`
- `sort_order`
- `show_on_homepage`
- `show_on_pdp`

Suggested categories: Product, Usage, Ingredients, Science, Subscription, Shipping, Orders, and Account.

### GP3 Science Topic

Recommended fields:

- `title`
- `short_description`
- `icon`
- `image`
- `long_description`
- `benefit_summary`
- `cta`
- `reference_page`

This would centralize Ingredient Explorer and science-story content without duplicating it in multiple templates.

### GP3 Team Member

Recommended fields:

- `name`
- `role`
- `credentials`
- `photo`
- `short_bio`
- `full_bio`
- `profile_link`

Use this for founder/scientific leadership content if it appears in more than one location.

## 14. Metafield recommendations

Use product metafields for product-specific structured information such as:

- Product tagline
- Serving count
- Supplement facts reference
- Product-specific usage content
- Product-specific trust claims
- Product-specific educational content

Do not put product title, price, availability, media, variants, or selling plans into metafields; those belong to native Shopify product data.

## 15. Homepage sections genuinely required

Recommended new sections:

- `gp3-home-hero.liquid` — replacement for the current Custom Liquid hero
- `gp3-system-overview.liquid` — only if existing Daily Rhythm/Benefits cannot represent the approved system overview
- `gp3-comparison.liquid` — only if the approved design includes a real comparison table
- `gp3-science-overview.liquid` — only if existing `gp3-media-text` and Ingredient Explorer cannot cover it
- `gp3-brand-trust.liquid` — only if founder/trust content needs a distinct semantic layout
- `gp3-conversion.liquid` — only if the final CTA/value area is not adequately represented by existing reusable sections

Do not create all of these preemptively. Start with the exact Figma node and reuse existing sections first.

## 16. Existing sections suitable for homepage reuse

Strong candidates:

- `gp3-process-steps.liquid`
- `gp3-media-text.liquid`
- `gp3-benefits-row.liquid`
- `gp3-testimonials.liquid`
- `gp3-faq.liquid`
- `gp3-daily-rhythm.liquid`

Conditional candidates:

- `gp3-content-grid.liquid`
- `gp3-immediate-benefit.liquid`
- `gp3-whats-in-box.liquid`

Do not reuse:

- `gp3-product-hero.liquid`
- `gp3-product-preorder.liquid`

## 17. Proposed homepage composition

The future homepage should be reorderable in Theme Editor and should conceptually support:

1. Hero — new `gp3-home-hero`
2. System Overview — new or existing reusable section after Figma review
3. Why GP3 Is Different — `gp3-media-text` or a small new section
4. Daily Routine — `gp3-process-steps`
5. What’s Inside — `gp3-whats-in-box` or a product-specific adaptation
6. Science — `gp3-media-text` and/or Ingredient Explorer
7. Brand / Founder Trust — `gp3-media-text` or a dedicated trust section
8. Social Proof — `gp3-testimonials`
9. Value / Conversion — existing conversion pattern or a new focused section
10. FAQ — `gp3-faq`
11. Final CTA — only if required by the approved design

The exact order must be confirmed against the homepage Figma design before implementation.

## 18. Technical debt list

| Risk | Severity | Finding | Recommended action |
|---|---|---|---|
| Homepage Custom Liquid | HIGH | Entire hero markup and CSS live in `templates/index.json` | Replace with a schema-driven `gp3-home-hero` after visual parity validation |
| Static commerce CTA fallback | HIGH | Process section includes `$379 / Month` fallback text | Remove pricing from generic process content; use product/selling-plan data where commerce is intended |
| Legacy preorder section | HIGH | `gp3-product-preorder.liquid` contains static subscription-like defaults | Keep isolated; retire only after usage and page migration are confirmed |
| Narrow homepage grid | HIGH | Homepage uses 1180px instead of the GP3 1326px container | Migrate new homepage sections to `.gp3-container` |
| Hard-coded store-domain URL | MEDIUM | Header settings use `gevrxs.myshopify.com` | Migrate to resource/URL settings when editing header is in scope |
| Inline CSS duplication | MEDIUM | Many GP3 sections have inline `<style>` blocks | Refactor only repeated primitives; do not rewrite all sections now |
| Legacy filename fallbacks | MEDIUM | Several sections retain fallback asset filenames internally | Keep for compatibility; expose image pickers to merchants |
| Template-embedded structured copy | MEDIUM | Ingredient, FAQ, and testimonial content is duplicated in template JSON | Move reusable content to metaobjects after content model approval |
| Placeholder artwork/copy | LOW | Visible fallbacks and generic defaults remain | Replace during section implementation/content QA |
| Duplicate testimonial card | LOW | Testimonials section renders an additional static card after blocks | Review during testimonial component cleanup |

## 19. Migration risks

- Replacing `templates/index.json` directly could remove the current approved hero.
- Publishing a theme missing `product.gp3.json` or referenced GP3 sections previously caused the live PDP to fall back to Dawn; future pushes must verify remote template dependencies before publishing.
- Pulling live theme files can overwrite local uncommitted work; create a dated backup first.
- Moving content into metaobjects changes merchant editing workflows and requires Custom Data setup.
- Changing header/footer or global tokens while preparing the homepage can affect the PDP.
- Moving hard-coded content out of JSON may change Theme Editor section IDs and existing merchant settings.

## 20. Recommended implementation order

1. Receive the exact homepage Figma root and major child nodes.
2. Capture the current homepage Custom Liquid output as a reference.
3. Implement `gp3-home-hero.liquid` using existing GP3 tokens and `.gp3-container`.
4. Render the new hero beside the existing Custom Liquid hero at desktop and mobile widths.
5. Validate Theme Editor settings, accessibility, and responsive behavior.
6. Replace the Custom Liquid hero only after parity is confirmed.
7. Add or reuse one homepage section at a time.
8. Introduce `gp3-home.css` only when shared homepage patterns justify it.
9. Decide and document metaobject definitions before migrating shared content.
10. Create a dated live backup before each publish/sync cycle.

## 21. Items that should NOT be changed during this audit

- PDP visual design
- PDP product purchase flow
- Timesact behavior
- Shopify Subscriptions behavior
- Cart and checkout
- Header and footer appearance
- Global GP3 tokens
- Navigation
- Existing section removal
- Pricing or preorder business logic
- Client-approved copy

## 22. Validation

No storefront code or visual output was changed for this audit. Only this documentation file was added.

Validation targets for this audit:

- Theme Check: run before any future code publication.
- `git diff --check`: run after documentation/code changes.
- Live theme backup: available at [`backups/3rd November`](./backups/3rd%20November) and [`backups/3rd November.zip`](./backups/3rd%20November.zip).

## 23. Audit conclusion

The theme is ready for controlled homepage implementation, not for an uncontrolled homepage rebuild. The next implementation step should be the dedicated `gp3-home-hero.liquid` section, built from an exact Figma node and validated against the current Custom Liquid hero before migration.
