# Inclusion visual language

Source: retained `references/source-mockup.tsx`, the selected InclusionWorks
mockup. There is no source-authored design documentation; these composition rules
are inferred from the implementation, not invented brand policy.

- Warm ivory is the canvas; zinc is the text and primary-action color.
- Lavender, peach and mint are atmospheric background layers, not text colors.
- Outfit carries display and body type. Space Mono carries uppercase metadata.
- Display text uses medium weight, tight tracking and 1.05 line height.
- Actions and badges are pills. Information panels have 16px rounded corners.
- Panels use translucent white, backdrop blur, a light border and soft shadow.
- Aurora layers are behind content and pulse slowly. Reduced-motion handling
  and focus visibility are accessibility additions.
- Light mode matches the source. Dark mode and semantic roles absent from the
  source are derived, not source-authored.

The original five source-extracted families and the requested derived Card,
CardCarousel, Table, List, InputGroup, form-control, menu/filter, and banner extensions are cataloged in
`references/component-inventory.md`. The original source has no form controls
or data tables; these patterns are package additions, not extracted evidence.
Floating labels remain persistent, readable labels rather than source styling.
No React Native component set is shipped.
