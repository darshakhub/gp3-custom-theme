# GP3 Implementation Status

## Global brand assets

Figma audit of the approved header and footer found two deliberate lockups:

- **Header / dark lockup:** combined GP3 + Nutraceuticals + Powered by GevRx artwork. Desktop reference is 254 × 31px; mobile reference is 162 × 19.77px. The desktop and mobile nodes use the same Figma image hash, `fcf4fd6ea3ae41cd9ee82232f392051f4a9d879a`.
- **Footer / light lockup:** combined white GP3 + Nutraceuticals + Powered by GevRx artwork for the dark footer. Desktop reference is 250 × 32.41px; mobile reference is 240 × 30.35px. The footer artwork is a separate light treatment, not the header source.

No standalone GevRx artwork was used in the approved global header/footer. GevRx is part of the approved combined lockups; no separate invented logo variant was created.

## Shopify architecture

- The header uses Dawn's native global `settings.logo` image picker and `settings.logo_width` setting.
- The footer uses Dawn's existing `settings.brand_image` image picker and `settings.brand_image_width` setting as the separate light-logo source required by Figma.
- Logo alt text remains merchant/image metadata driven, with Dawn's `shop.name` fallback.
- Header logo width defaults to 250px, with a 254px Figma reference cap, and scales to a 162px maximum on mobile.
- Footer logo width defaults to 250px and scales to a 240px maximum on mobile.
- Local upload-ready source files are [gp3-logo-dark.png](../assets/gp3-logo-dark.png) and [gp3-logo-light.png](../assets/gp3-logo-light.png). Upload the dark source to the global Logo setting and the light source to Footer → Brand information → Image in the Shopify Theme Editor.

## Reused global infrastructure

- Dawn's native announcement bar, header/navigation, account, cart, search, menu, close, and arrow icon infrastructure is retained.
- Dawn's native favicon setting and `<link rel="icon">` output are retained.
- No duplicate hard-coded logo markup or duplicate GP3 icon system was added.

## Assets added

- `assets/gp3-logo-dark.png` — Figma-exported header lockup, 254 × 31px.
- `assets/gp3-logo-light.png` — original Figma footer light lockup, 671 × 87px source ratio preserved and downscaled through Shopify image handling.

## Files changed for brand setup

- `config/settings_schema.json`
- `config/settings_data.json`
- `assets/gp3-foundation.css`
- `docs/GP3_IMPLEMENTATION_STATUS.md`

No page sections were started or modified.

## Missing / unresolved

- The local theme settings snapshot does not contain uploaded image-picker values. The Theme Editor must receive the two source files before the storefront can render the approved logos.
- Figma does not define a separate standalone GevRx logo asset or a favicon artwork. Dawn's existing favicon picker remains the correct path; no GP3 favicon was invented.

## GP3 product detail page

- Added the modular product template [product.gp3.json](../templates/product.gp3.json), which composes the product hero, ingredient/content grid, daily rhythm, media/text, process, testimonials, and FAQ sections.
- The product hero uses Shopify's native product media, selected variant, price, availability, and product form. Its one-time Add to Cart path is functional.
- Subscription options are intentionally presentation-only until Recharge, Skio, or another approved integration is selected; no fake selling-plan behavior was added.
- New sections: `gp3-product-hero`, `gp3-content-grid`, `gp3-process-steps`, `gp3-media-text`, `gp3-testimonials`, and `gp3-faq`.
- Expanded PDP sections now include the six-family interactive ingredient explorer, four-card Daily Rhythm, three configured science splits, Open/Pour/Mix/Go content, What’s in the Box, Immediate Benefit rows, testimonial carousel structure, four-column benefits row, and ten-item FAQ.
- Downloaded local Figma-derived PDP imagery and SVG icon assets under `assets/gp3-*.png` and `assets/gp3-*.svg`; runtime markup does not use temporary Figma URLs.
- The experimental preorder files remain untouched and are not used as architecture precedent.
- Theme Check passes with no errors. The remaining nine warnings are pre-existing Dawn warnings in unrelated files.
