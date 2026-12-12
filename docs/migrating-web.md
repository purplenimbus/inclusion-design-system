# Migrating web UI to Inclusion

Read `docs/AGENTS.md` and `docs/consuming-web.md`. Migration requires explicit user
approval. No existing screen was migrated during extraction.

1. Inventory the target's UI families and behavior. Button, Badge, GlassPanel,
   AuroraBackground and AvatarGroup were extracted from the source; requested,
    derived web extensions now also include Card, CardCarousel, Table, List,
    Input, InputGroup, Slider, OTP input, Dialog, SearchInput, Menus & Filters,
    and Banner controls.
2. Wire the dependency and CSS. Render a packaged Button; check its import,
   appearance, keyboard focus, and the consumer's typecheck.
3. Replace only matching primitive families with direct package imports.
   Keep product-specific content, navigation and state in the target.
4. Retain unsupported local components until equivalent families are explicitly
   added and verified. The current Table, List, and control families are web
    primitives, not React Native counterparts or backend features. The input
    family covers basic, numeric, and currency entry; InputGroup adds flush,
    composed field segments; Dialog provides modal primitives without product
    state; SearchInput provides labeled native search text without suggestions
    or a search service.
    Menus & Filters provide Radix-powered dropdown interaction and local filter
    primitives; Banner provides semantic message surfaces and action slots. Their
    product-specific choices and dismiss/CTA state remain consumer-owned.
   Cards stay noninteractive surfaces with separate actions; CardCarousel
   provides visual navigation only and does not supply product data or behavior.
   Keep any unsupported functionality.
5. Confirm responsive layout, both themes, interactions and runtime logs.

For canvas content, use the mockup-sandbox design-system entry. Rebuild the approved
mockup under `src/ds/inclusion-design-system/mockups/`, update every referencing
frame, and remove the previous file only when no frame references it.
