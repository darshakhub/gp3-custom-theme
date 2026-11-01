# GP3 Responsive Specification

## Source of truth

The approved Figma file contains desktop and mobile compositions, but no tablet frames. The implementation therefore preserves the designed desktop/mobile endpoints and uses one practical intermediate breakpoint without inventing tablet-specific design tokens.

Observed frames include the 1,920px desktop product detail and home layouts, and 440px mobile product detail and home layouts. The desktop product hero uses a 1,326px content width with two 648px columns and a 30px gap. The mobile content width is 400px inside 20px gutters.

## Breakpoints

| Range | Behavior |
| --- | --- |
| 0–767px | Mobile composition. Stack content, use 20px side gutters, full-width actions. |
| 768–1199px | Tablet/intermediate behavior. Keep the same semantic type and tokens, reduce available columns, and stack only where two columns would become cramped. |
| 1200px and above | Desktop composition. Center a maximum 1,326px content container. |

The breakpoint values are implementation guidance, not values represented by Figma frames.

## Global rules

- Use `.page-width` as the shared container; do not introduce page-specific fixed widths.
- Desktop uses a centered maximum content width of 1,326px.
- Tablet uses fluid width with 24px gutters; mobile uses 20px gutters.
- Reuse existing GP3 spacing, radius, and typography tokens. Do not create tablet-only type styles unless implementation testing proves an existing desktop/mobile style cannot work.
- Preserve keyboard focus and minimum practical hit areas at every width.

## Component behavior

| Component | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Announcement bar | Single horizontal row | Allow text to wrap or truncate safely | Centered/wrapped text; preserve readable height |
| Header/navigation | Native Dawn full navigation with search/account/cart | Native Dawn collapse when navigation no longer fits | Native Dawn menu drawer and icon controls |
| Buttons | Pill buttons at the approved standard size | Same component, available width may become fluid | Full-width within content where used as primary actions |
| Forms | Fluid controls in their parent grid | One column by default; preserve control height/radius | Full-width controls; labels remain explicit |
| Cards | Three-column grids where designed | Two columns only when cards retain comfortable width | Single-column stack |
| Accordions | Full-width rows with desktop spacing | Same component, text wraps naturally | Mobile row sizing and mobile gaps |
| Media/text split | Side-by-side | Stack when either column becomes too narrow | Media first, text second |
| Footer | Native Dawn multi-column footer | Wrap columns or reduce columns | Stack groups; preserve native disclosure behavior if enabled |
| Containers | 1,326px max content width | Fluid with 24px gutters | Fluid with 20px gutters |
| Grids | 3/4 columns where designed | 2 columns where viable | 1 column |

## Layout-specific evidence

- Product hero: desktop gallery and information columns are 648px each with a 30px gap; mobile media and information are separate stacked frames.
- Science/media splits: desktop is a 50/50 split; mobile is media followed by content.
- Formula/card grids: desktop uses three equal cards with a 30px gap; mobile stacks cards.
- FAQ: desktop list width is 1,326px with 20px row gaps; mobile uses 400px width with 12px gaps.
- Footer: desktop and mobile compositions are both present; tablet should reflow native Dawn columns rather than introduce a new footer design.

## Unresolved responsive decisions

- No approved tablet frames exist.
- Exact tablet column thresholds and typography sizes should be verified during page implementation at 768–1199px.
- No tablet-specific visual variants are required at foundation stage.
