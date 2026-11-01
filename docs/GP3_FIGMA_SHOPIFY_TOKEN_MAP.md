# GP3 Figma → Shopify Token Map

## Token ownership

Merchant-editable presentation values belong in Shopify theme settings or section schema. Implementation-only values belong in the GP3 foundation stylesheet and should not be duplicated in individual sections.

## Color map

| Shopify token | Value/source | Ownership |
| --- | --- | --- |
| `--gp3-color-brand-black` | `#101010` / `brand.black` | Theme setting primitive |
| `--gp3-color-brand-pink` | `#ED168C` / `brand.pink` | Theme setting primitive |
| `--gp3-color-brand-gold` | `#C9A44C` / `brand.gold` | Theme setting primitive |
| `--gp3-color-brand-morning` | `#F58220` | Theme setting primitive |
| `--gp3-color-brand-afternoon` | `#1675D1` | Theme setting primitive |
| `--gp3-color-brand-evening` | `#7434A4` | Theme setting primitive |
| `--gp3-color-ui-black` | `#111111` | Theme setting primitive |
| `--gp3-color-bg-primary` | `#FFFFFF` | Dawn color scheme / foundation default |
| `--gp3-color-bg-secondary` | `#FBFAF8` | Theme setting primitive |
| `--gp3-color-bg-promotional` | `#F6EECB` | Theme setting primitive |
| `--gp3-color-text-primary` | alias to UI black | Implementation semantic |
| `--gp3-color-text-secondary` | alias to gray secondary `#626262` | Implementation semantic |
| `--gp3-color-border-default` | `#EBEBEB` | Theme setting primitive |
| `--gp3-color-border-strong` | `#D9D9D5` | Theme setting primitive |
| `--gp3-color-focus` | `#ED168C` | Theme setting primitive |
| `--gp3-color-status-success` | `#198754` | Theme setting primitive |
| `--gp3-color-status-warning` | `#B7791F` | Theme setting primitive |
| `--gp3-color-status-error` | `#C62828` | Theme setting primitive |
| `--gp3-color-status-info` | `#1675D1` | Semantic alias |
| `--gp3-color-announcement-background` | `#F38120`, separate from Morning | Theme setting primitive |

Action state values are `#ED168C` default, `#D5137E` hover, `#BD126B` pressed, and `#EBEBEB` disabled. Primary text/icon is white in active states and gray secondary when disabled. Secondary action is white/default, `#F3F1F0` hover, strong border pressed, and default border disabled.

## Typography map

Use Dawn font pickers for merchant control, with Nunito Sans selected as the GP3 UI family. Existing approved values map to Dawn heading/body/button classes. The semantic family remains the same across breakpoints; only the mobile sizes already defined in Figma may change.

| Token | Desktop | Mobile |
| --- | --- | --- |
| Display | Nunito Sans, 66px, preserved 66px line-height treatment | Not defined |
| H1 | Nunito Sans, 48px/58px | Use approved mobile layer value where present |
| H2 | Nunito Sans, 40px/48px | Use approved mobile layer value where present |
| Body Large | 18px/28px | 15px/20px |
| Body | 16px/26px | 15px/22px |
| Body Small | 14px/10.5px existing Figma treatment | Not defined |
| Button | 16px/36px bold | 15px/22px bold |
| FAQ | 20px/30px bold | 15px/22px bold |

## Spacing and radii

Spacing tokens are 4, 8, 12, 16, 20, 24, 40, 52, 60, and 95px where their Figma usage is repeated. Radius tokens are 12px small, 17px badge, 18px medium/FAQ, 24px mobile card, 30px desktop card, 100px circle, and 999px pill. Section-specific values remain local.

## Components and states

- Buttons map to `.button` and existing Dawn button modifiers; GP3 state variables drive primary/secondary/outline focus, hover, pressed, disabled, and loading presentation.
- Forms map to existing Dawn `.field__input`, `.select__select`, checkbox, and radio structures. The GP3 foundation supplies sizing, borders, radius, labels, and focus-visible styling without changing purchase-option behavior.
- Accordions map to existing Dawn disclosure/accordion markup when available; content-specific purchase controls remain separate.

## Responsive map

Use 0–767px mobile, 768–1199px tablet/intermediate, and 1200px+ desktop. Desktop uses a 1,326px maximum container; tablet uses fluid 24px gutters; mobile uses 20px gutters. Media/text splits stack when constrained, grids reduce from 3/4 columns to 2 and then 1, and native Dawn navigation collapses at the same practical breakpoint.
