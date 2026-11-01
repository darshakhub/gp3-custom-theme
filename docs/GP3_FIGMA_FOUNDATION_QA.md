# GP3 Figma Foundation QA

## Scope

QA was performed against the approved GP3 Figma file after the foundation work. The review covered colors, typography, spacing, radii, buttons, text links, accordions, forms, raw values, and duplicate/inconsistent styles.

## Foundation status

| Area | Result | Notes |
| --- | --- | --- |
| Colors | PASS | Primitive and Light semantic collections exist. Approved brand, UI, phase, action, status, announcement, and promotional values are bound where roles are unambiguous. |
| Typography | PASS WITH NOTES | Nunito Sans is the active UI family. The unique 66px Roboto display treatment was normalized to Nunito Sans while preserving hierarchy. Mobile FAQ uses the repeated 15/22 treatment because a separate mobile FAQ style is not needed. |
| Spacing | PASS | Repeated values are represented in the GP3 spacing collection. Section-specific geometry remains local. |
| Radii | PASS | Card desktop/mobile, FAQ, pill, circle, badge, and small radii are represented. Input radius uses the approved 12px small radius. |
| Buttons | PASS WITH NOTES | Primary, secondary, outline, icon, link, and interaction variants exist. Final production icon assets and motion are implementation concerns. |
| Links | PASS | Reusable text-link states exist. |
| Accordions | PASS WITH NOTES | Shared desktop/mobile plus accordion family exists. Chevron, disabled, and animation variants were not added because they are not required by the approved designs. |
| Forms | PASS WITH NOTES | Text/select/checkbox/radio review components and states exist. Purchase controls remain separate because their commerce behavior is not foundation UI. |

## Raw values and migration notes

The following are intentionally not promoted to semantic GP3 tokens: legacy `#EC0C7E`, `#151515`, `#000000`, and `#2B2A2A`; they require a confirmed role before migration. The announcement orange remains separate from Morning orange. Content-specific image dimensions, 30px grid gaps, and accordion row geometry remain section-specific rather than global tokens.

No additional Figma layout redesign was made during this QA pass. No remaining raw value was migrated where its semantic role was uncertain.

## Remaining gaps

- Tablet frames are not present in the file.
- Button loading visuals are represented but do not define motion timing.
- Forms for password/search and validation-heavy flows are not represented in the approved page designs.
- Final production icon assets should replace review glyphs during implementation.

## QA conclusion

The approved foundation is sufficiently stable for Shopify global foundation implementation. The gaps above are explicit implementation or later design-system work, not blockers for native Dawn header/footer and token wiring.
