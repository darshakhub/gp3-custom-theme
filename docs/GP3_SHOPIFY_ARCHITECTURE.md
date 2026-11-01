# GP3 Shopify Theme Architecture

## Purpose

This document defines the implementation architecture for the GP3™ custom Shopify theme. The theme is based on Shopify Dawn and should extend Dawn’s native structure wherever it already provides a strong solution.

Figma is the visual source of truth. Shopify remains the source of truth for commerce data, customer data, inventory, pricing, variants, selling plans, and cart behavior.

The architecture separates four concerns:

1. Global presentation and design foundations.
2. Modular page composition through section groups, sections, blocks, and snippets.
3. Shopify-native commerce and structured content data.
4. App-owned behavior and integrations.

## 1. Global theme settings

Global settings belong in the existing Dawn theme settings system when they affect the whole storefront. They should not be duplicated across individual sections.

Global settings should cover:

- Brand colors, including GP3 pink, near-black, white, neutral surfaces, muted text, borders, and semantic states.
- Typography families, weights, type scale, line heights, and letter spacing.
- Page width, content/container width, and full-width behavior.
- A spacing scale used consistently across sections and components.
- Border-radius scale for cards, inputs, buttons, pills, and media surfaces.
- Button variants, including primary, secondary, text, and disabled states.
- Form controls, including input heights, borders, radii, backgrounds, and validation states.
- Keyboard focus-visible treatment.
- Hover, active, selected, disabled, and loading states.
- Icon sizing, weight, stroke treatment, and alignment.
- Animation and motion defaults, including duration, easing, reveal behavior, and reduced-motion behavior.

Global settings should be represented as CSS custom properties or Dawn-compatible theme settings wherever possible. Section-specific settings may override presentation locally, but should consume global tokens rather than introduce new hard-coded brand values.

## 2. Header and footer section groups

Header and footer infrastructure belongs in Shopify section groups and the existing Dawn layout architecture.

The header group should own:

- Announcement bar.
- Brand/logo area.
- Main navigation.
- Mobile navigation and drawer behavior.
- Account, cart, and search controls.
- Header-specific app blocks where Shopify supports them.
- Sticky-header behavior and responsive navigation transitions.

The footer group should own:

- Footer navigation menus.
- Brand description and logo.
- Social links.
- Newsletter/email signup placement.
- Payment and trust messaging where appropriate.
- Legal links, privacy links, terms, subscription terms, shipping, returns, and accessibility links.

Use Dawn’s existing layout, section-group, drawer, disclosure, search, account, and cart behavior wherever possible. Do not duplicate global navigation, cart, search, or account infrastructure inside page-specific sections.

## 3. Reusable sections

Sections are full-width, merchant-configurable page modules. Create a section when a visual or content pattern is independently placeable, has a meaningful schema, and may be reused across templates.

Candidate reusable sections include:

- Media plus text split sections.
- Card grids.
- Benefit rows.
- Science split sections.
- Ingredient explorer sections.
- Testimonials and review summaries.
- FAQ accordions.
- Pricing and purchase presentation sections.
- CTA sections.

Each section should own its layout, schema, responsive behavior, and section-scoped styling. Sections should not own unrelated cart, customer, subscription, or app business logic.

Use section settings for merchant-editable presentation choices. Use blocks for repeated content inside the section. Use Shopify data objects or structured content for content that should be reusable across multiple pages.

## 4. Blocks

Blocks are appropriate when a section contains repeated, reorderable, removable, or independently configurable content.

Use blocks for:

- Repeated cards.
- Testimonials.
- FAQ items.
- Trust/value items.
- Benefits.
- Ingredient groups.
- Repeated navigation-like content that belongs only inside a specific section.
- Steps in a process or daily-rhythm sequence.

Blocks should have focused schemas and should not repeat settings that belong to the parent section. When a block is statically rendered or directly addressed through `content_for`, follow the theme’s LiquidDoc requirements.

Do not create a block merely to split a small amount of markup. Use a block when the merchant needs to add, remove, reorder, or configure repeated content.

## 5. Snippets

Snippets are for reusable markup and Liquid helpers that are not independently placed in the theme editor.

Appropriate snippets include:

- Reusable buttons.
- Icons and icon wrappers.
- Section headings and eyebrow/title combinations.
- Badges and status labels.
- Price display helpers.
- Product media helper markup.
- Repeated micro-components such as trust marks, rating stars, and small metadata rows.

Snippets should accept explicit parameters and include LiquidDoc documentation. They should not silently depend on variables created in a parent file. Avoid unnecessary over-componentization: keep one-off markup in its section, and extract only patterns that are genuinely reused or complex enough to benefit from isolation.

## 6. Templates

Templates should primarily compose sections and define page structure. They should contain as little UI logic as possible.

Template roles:

- Product templates compose the product media, product information, variants, pricing, purchase controls, selling-plan UI, recommendations, and product-specific content sections.
- Generic page templates compose reusable content sections for ordinary pages.
- The homepage composes the storefront’s primary section sequence and should remain merchant-editable through the theme editor.
- The preorder page template composes the GP3 preorder experience from modular sections.
- Science and ingredient page templates compose structured science, ingredient, reference, and educational content sections.
- Account, cart, and customer templates retain Dawn’s native routes and behavior unless a deliberate, scoped customization is required.

Templates should not hard-code large UI systems, duplicate header/footer infrastructure, or embed commerce rules that belong in product, cart, customer, or app data.

## 7. Shopify data model

Commerce values must come from Shopify rather than being hard-coded in theme markup.

Use Shopify-native data for:

- Product title.
- Product description.
- Product price and compare-at price.
- Product and variant identifiers.
- Variant options and availability.
- Product images and media.
- Inventory and selling availability.
- Selling plans and subscription pricing.
- Cart lines, quantities, totals, discounts, and cart attributes.
- Customer account state, profile, addresses, orders, and authentication status.

Presentation copy may be schema-editable, but commerce values must be bound to the appropriate Shopify object or app-owned data source. A design mockup price is not a safe substitute for the live product price.

## 8. Metafields and metaobjects

Use metafields for structured data attached to one specific Shopify resource, such as a product, collection, page, or article.

Use metafields for:

- Product-specific benefit summaries.
- Product-specific science notes.
- Product-specific ingredient references.
- Product-specific FAQ overrides.
- Product-specific supporting media or editorial labels.

Use metaobjects for reusable structured content with its own identity and lifecycle.

Use metaobjects for:

- Ingredients.
- Scientific references.
- FAQs reused across products or pages.
- Testimonials.
- Product benefits.
- Structured science content.
- Reusable brand content and educational modules.

Use a metafield when the content belongs only to one resource. Use a metaobject when the content should be authored once and referenced from multiple resources. Store references as typed references where Shopify supports them rather than duplicating text in theme settings.

## 9. App and integration data

Theme code should reserve clear integration points without assuming a specific app implementation until the app is selected and configured.

App-driven behavior may own:

- Recharge or Skio subscription plans and subscription lifecycle behavior.
- Reviews and ratings.
- Analytics and event tracking.
- Email and SMS capture or automation.
- Affiliate and referral logic.
- Future loyalty, personalization, fulfillment, or customer-data integrations.

Do not hard-code Recharge-, Skio-, review-provider-, analytics-provider-, email-provider-, or affiliate-specific assumptions into unrelated sections. Keep app blocks, app embeds, app-owned attributes, and integration-specific JavaScript isolated behind explicit integration boundaries.

## 10. CSS architecture

Use the global Dawn stylesheet and theme settings for shared foundations. Global tokens should be represented through CSS custom properties or the theme’s established token system.

Extend `assets/base.css` only when the change is genuinely global, such as:

- A new shared token.
- A global typography rule.
- A shared button or form-control variant.
- A site-wide accessibility or focus treatment.
- A foundational layout utility that is used by multiple independent sections.

Use section-scoped CSS when the styles belong only to one section, especially for:

- Section layout.
- Section-specific media treatment.
- Section-specific card geometry.
- Local responsive adjustments.
- Section-only states and transitions.

Naming conventions:

- Prefix GP3-specific classes with `gp3-`.
- Scope section styles with a section root containing `section.id` where appropriate.
- Use BEM-like descendants, such as `.gp3-science__heading` and `.gp3-science__card`.
- Do not use generic global class names for section-specific components.
- Do not duplicate brand values such as pink, black, white, or border colors throughout files; consume tokens instead.

Responsive strategy:

- Build desktop structure from the approved Figma frame.
- Define tablet behavior explicitly when columns need reduced gaps or typography.
- Stack content on mobile when horizontal density harms readability or interaction.
- Preserve content order: media first, then purchase/content details where appropriate.
- Prevent horizontal overflow and test long merchant-edited content.

## 11. JavaScript architecture

Use progressive enhancement. The server-rendered Liquid and HTML must remain useful without JavaScript whenever possible.

JavaScript should be:

- Minimal and section-specific.
- Loaded only when the section requires behavior.
- Compatible with Shopify Theme Editor lifecycle events.
- Safe when a section is re-rendered or dynamically replaced.
- Encapsulated through custom elements or scoped modules where that matches Dawn conventions.

Avoid introducing a frontend framework for theme behavior. Avoid global event listeners when a local section listener is sufficient. Do not use JavaScript to replace Liquid data that Shopify can render server-side.

Interactive behavior such as accordions, galleries, drawers, option selection, and progressive disclosure should preserve keyboard access, URL/state consistency where needed, and Theme Editor preview behavior.

## 12. Accessibility

Every section must meet the following baseline:

- Use semantic HTML and a logical heading hierarchy.
- Use real buttons for actions and links for navigation.
- Provide visible `:focus-visible` states.
- Provide meaningful image alt text, with decorative images marked appropriately.
- Associate form labels with their controls.
- Expose selected, expanded, disabled, and loading states to assistive technology.
- Maintain sufficient text/background and control/background contrast.
- Do not rely on color alone to communicate state.
- Ensure keyboard navigation works for menus, accordions, galleries, option cards, and dialogs.
- Respect `prefers-reduced-motion` and provide reduced-motion behavior.
- Keep touch targets large enough for comfortable interaction.

## 13. Figma MCP workflow

Figma is the visual source of truth for approved GP3 layouts and components.

The implementation workflow is:

1. Open the exact Figma file and target node through the connected Figma MCP server.
2. Inspect the selected node and relevant child nodes directly.
3. Record exact dimensions, hierarchy, tokens, assets, typography, Auto Layout, and component relationships from MCP data.
4. Use exact node IDs when referencing approved design decisions.
5. Implement one component or section at a time.
6. Reuse existing Dawn or mapped design-system components where they already solve the problem.
7. Use supplied assets in their intended design slots; do not substitute generic imagery.
8. Verify the local implementation visually against the Figma frame before moving to the next section.

Do not reconstruct the design from manually rewritten measurements when MCP can provide the actual node context. Do not redesign gaps, proportions, typography, or responsive behavior without an explicit design decision.

## 14. Git workflow

- Work on feature branches such as `gp3-theme-foundation`, `gp3-product-page`, or `gp3-science-content`.
- Keep commits small and focused.
- Use descriptive commit messages tied to one architectural or visual change.
- Do not work directly on a production or live branch.
- Create a checkpoint before risky refactors or broad Dawn changes.
- Review `git diff` and Theme Check output before committing.
- Never publish a theme, replace the live theme, or modify a client/production store without explicit approval.
- Keep local development, unpublished staging themes, and live themes clearly distinguished.

## 15. Existing experimental files

The following files are paused/experimental and must not be treated as architectural precedent:

- `sections/gp3-product-preorder.liquid`
- `templates/page.preorder.json`

Do not delete these files as part of foundation work. Do not use their current structure, styling, naming, or schema as the standard for future GP3 implementation. They may be reviewed, replaced, or retired later through a deliberate task.

## 16. Naming conventions

Sections:

- Use lowercase kebab-case.
- Prefix GP3-specific sections with `gp3-`.
- Name sections by role, such as `gp3-media-text`, `gp3-ingredient-explorer`, or `gp3-testimonials`.

Snippets:

- Use lowercase kebab-case.
- Prefix only when the snippet is GP3-specific and not a general theme primitive.
- Name snippets by rendered purpose, such as `button`, `section-heading`, or `gp3-trust-item`.

CSS classes:

- Use a `gp3-` prefix for GP3-specific classes.
- Use BEM-like block, element, and modifier naming.
- Include `section.id` in selectors for section-local styles where collision risk exists.

Schema IDs:

- Use lowercase snake_case.
- Name IDs after their semantic role, such as `heading`, `description`, `background_color`, or `option_1_price`.
- Avoid presentation-only IDs that do not describe the setting.

Metafields and metaobjects:

- Use stable, lowercase namespaces such as `gp3` for GP3-owned data.
- Use concise snake_case keys such as `benefits`, `science_summary`, `ingredient_groups`, and `faq_items`.
- Prefer typed references to metaobjects over duplicated text.

Git branches:

- Use lowercase kebab-case.
- Prefix by work type when useful, such as `gp3-theme-foundation`, `gp3-section-ingredient-explorer`, or `gp3-fix-mobile-header`.

## 17. Decision rules

1. Reuse Dawn when Dawn already solves the problem well.
2. Customize existing Dawn infrastructure before duplicating it.
3. Use Shopify-native data instead of hard-coded commerce values.
4. Use schema settings for merchant-editable presentation content.
5. Use metafields and metaobjects for structured, reusable content.
6. Use app data for app-owned behavior.
7. Keep visual design separate from commerce and business logic.
8. Keep global infrastructure global; do not rebuild header, footer, cart, search, or account systems inside page sections.
9. Create a section when a module is independently placeable and merchant-configurable.
10. Create a block when content repeats and needs to be added, removed, reordered, or edited independently.
11. Create a snippet only when markup is genuinely reusable or complex enough to isolate.
12. Keep templates focused on composition rather than large UI logic.
13. Keep CSS section-scoped unless a change is truly global.
14. Prefer server-rendered Liquid and progressive enhancement over unnecessary JavaScript.
15. Follow the exact approved Figma structure; label any deliberate deviation before implementation.
16. Do not hard-code app-specific behavior into theme components that should remain app-agnostic.
17. Validate accessibility, Theme Check, responsive behavior, and Theme Editor behavior for every new section.
18. Do not publish or push to a live theme without explicit approval.

## Proposed folder and file strategy

```text
assets/
  base.css                         # Dawn global foundation; extend sparingly
  global-tokens.css                # Only if the existing Dawn token model needs a dedicated layer

blocks/
  gp3-*.liquid                      # Reusable nested blocks when block architecture is appropriate

config/
  settings_schema.json              # Global GP3/Dawn theme settings
  settings_data.json                # Store-specific setting values

layout/
  theme.liquid                      # Global document shell and content injection

sections/
  header-group.json                 # Native section-group composition where applicable
  footer-group.json                 # Native section-group composition where applicable
  gp3-*.liquid                      # Reusable GP3 sections

snippets/
  button.liquid                     # Shared button primitive
  section-heading.liquid             # Shared heading primitive
  gp3-*.liquid                      # Reusable GP3 micro-components

templates/
  index.json                        # Homepage composition
  product.json                      # Product composition
  page.json                         # Generic page composition
  page.preorder.json                # Experimental/paused until deliberately rebuilt
  page.science.json                 # Science page composition when required
  page.ingredients.json             # Ingredient page composition when required

docs/
  GP3_SHOPIFY_ARCHITECTURE.md       # This architecture document
```

## Implementation order

1. Confirm Dawn baseline, branch strategy, Shopify CLI connection, and Theme Check.
2. Complete global theme settings and design tokens.
3. Align global typography, buttons, form controls, focus states, and motion defaults.
4. Confirm header, announcement bar, navigation, cart, search, account, and footer section groups.
5. Establish shared snippets for buttons, icons, headings, badges, prices, and media helpers.
6. Define Shopify data contracts, product data, selling-plan data, cart behavior, and app integration boundaries.
7. Define metafields and metaobjects for ingredients, science, FAQs, testimonials, and reusable brand content.
8. Implement and visually verify reusable sections one at a time from exact Figma nodes.
9. Compose templates from sections.
10. Add section-specific JavaScript only where progressive enhancement requires it.
11. Run Theme Check, accessibility checks, responsive checks, and Theme Editor checks.
12. Review the diff and obtain approval before any theme push or publish operation.

> Do not code pages before the global foundation is complete.

## GP3 PDP layout system

PDP section roots use a controlled `100vw` viewport frame so full-bleed
backgrounds and centered contained children are measured against the full design
surface even when the browser reserves scrollbar width. Header and footer remain
on Dawn's native global width system.

The approved PDP uses one structural grid for contained content:

- Desktop master container: `1326px` maximum width.
- At a `1920px` viewport this produces `297px` side margins.
- Product hero: `648px` + `30px` gap + `648px`.
- Tablet gutter: `24px`; mobile gutter: `20px`.
- The canonical implementation utility is `.gp3-container`, using a fluid width capped by `--gp3-container-max` and the active `--gp3-page-gutter`.

Contained PDP sections use that same width system: product hero, ingredient explorer, What’s in the Box, benefits row, testimonials, FAQ, and the Open / Pour / Mix / Go content layout. Their local inner-width declarations are overridden by the GP3 structural layer so Dawn’s `settings.page_width` cannot narrow them.

Full-width sections retain edge-to-edge backgrounds and media: the three science/media-text splits and Immediate Benefit are true `50% / 50%` viewport layouts. Their content halves retain their own Figma-derived internal inset and are not forced into the 1326px container.

Daily Rhythm intentionally uses the Figma’s wider `1600px` presentation frame for its three-card composition; it is not normalized to the narrower product-content grid.
