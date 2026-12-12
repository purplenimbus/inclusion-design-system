# Inclusion Design System

## Extraction scope and approval boundary

This system began with the selected InclusionWorks webinar mockup, not the
Roomkeeper venue screens. Its light palette and original five visual families
are source-backed. Tables, lists, and form controls are user-requested derived
extensions; they are not represented in or extracted from that mockup. Dark
mode, unspecified semantic roles, keyboard focus styles, and reduced-motion
handling are documented derivations or accessibility additions. No existing
mockup has been migrated.

The original extracted set is Button, Badge, GlassPanel, AuroraBackground, and
AvatarGroup. The source is a single static React composition, with native DOM
buttons and CSS/Tailwind styling, not a larger component library. The Button
family also has explicitly user-requested derived options for ghost, square
corners, icon slots, icon-only layout, and loading/error states; the original
styles, defaults, sizes, and behavior remain backward compatible. The current
web package additionally ships requested, product-agnostic Table, List, Input,
InputGroup, Slider, OTP input, Dialog, SearchInput, Menus & Filters (including
semantic compact/nested navigation and text-alternative indicators), Banner,
Selection controls, Stepper, OnboardingLayout, Breadcrumbs, PageHeader, and
DashboardLayout as derived extensions.

- `docs/references/component-inventory.md` — original extraction history and
  complete current web-family catalog with provenance.
- `docs/references/components/` — source evidence and build contracts; the
  Button contract distinguishes the original extraction from its explicitly
  requested derived options. The Table, List, form-control, menu/filter, dialog,
  search-input, banner, Stepper, and OnboardingLayout contracts also describe
  user-requested derivations.
- `docs/references/source-mockup.tsx` and `source-fonts.css` — retained source.
- `docs/references/source-mockup.jpg` — rendered source reference.
- `docs/references/logos/` — original rendered mark cropped from that capture.

Read the family build contract before modifying any extracted component.

- `docs/visual-language.md` — preserved style guidance for template reuse.
- `docs/template-reuse.md` — self-contained package and preview setup.

This package defines the visual language for the project. Use it whenever you
build or restyle UI so every surface looks like the same product. It is a real
workspace package (`@purplenimbus/inclusion-design-system`): other artifacts depend
on it and import its theme and components directly.

## What's here

- `tokens.json` — the single source of truth (DTCG format): colors (full light
  and dark sets), typography, spacing, and radius.
- `scripts/build-tokens.mjs` — generates the outputs below from `tokens.json`.
- `src/index.css` — GENERATED token theme (web), exported as `./styles.css`.
- `src/generated/tokens.tsx` — GENERATED hex token object, the package's `.` and
  `./tokens` entry. Mobile (Expo) and other platforms import this.
- `public/favicon.svg` — GENERATED app icon from `tokens.json` + the title.
- `src/components/ui/` — five source-derived visual families (with the Button's
  specifically approved derived options) and requested
  derived Card, CardCarousel, Table, List, Input, InputGroup, Slider, OTP input,
  Dialog, SearchInput, Menus & Filters, Banner, Selection controls, Stepper,
  Breadcrumbs, and PageHeader extensions, plus DashboardLayout, SettingsLayout,
  WeeklyAvailability, and TeamMemberRow exported as `./components/*` and
  `./components/ui/*`. The unrelated stock scaffold was
  removed.
- `src/components/onboarding-layout.tsx` — the composable, product-agnostic
  onboarding page layout exported as `./components/*`.
- `src/components/dashboard-layout.tsx` — the responsive composable dashboard
  shell exported as `./components/*`.
- `src/lib/` (`cn`) — exported as `./lib/*`. No application hooks, toast API or
  React Native components are shipped.
- `src/App.tsx` — the entry point for the living style guide.
- `src/preview/DesignSystemBrowser.tsx` — the persistent grouped navigation,
  branded header, search, deep links, and active page shell.
- `src/preview/registry.tsx` — preview metadata (`DESIGN_SYSTEM` title,
  description) and ordered navigation. Overview comes first; Brand, Colors,
  Fonts, and Layout precede the component groups. Each group is a nav section
  whose entries are its nested pages. Empty optional groups stay hidden. Keep
  component pages loaded with `lazy(() => import(...))` so opening the preview
  does not download every story.
- `src/preview/foundations.tsx` — token-driven Overview, Colors, Fonts, and Layout
  pages.
- `src/preview/parts.tsx` — shared page helpers, including `Guidelines` for design
  and composition do's/don'ts (colour/component usage, hierarchy, voice and tone,
  not technical implementation notes). Populate it only with guidance derived
  from the source; omit it when the source documents no usage rules.
- `src/preview/demos/<component>.tsx` — component stories. Keep these stories and
  the registry aligned with the final web component inventory.
- `docs/consuming-web.md`, `docs/consuming-expo.md`, and
  `docs/consuming-slides.md` — platform-specific usage.
- `docs/migrating-web.md` and `docs/migrating-expo.md` — replacing scaffolded or
  existing local design-system implementations.

Every source file in this package is a `.tsx` file, including token, utility,
and hook modules with no JSX, so every export below is a single `*.tsx` glob. Do
not add `.ts` files here.

## What this package exports

```jsonc
".":              "./src/generated/tokens.tsx",
"./tokens":       "./src/generated/tokens.tsx",
"./styles.css":   "./src/index.css",
"./components/*": "./src/components/*.tsx",
"./lib/*":        "./src/lib/*.tsx"
```

Components import each other with relative paths internally, so they resolve
correctly when another package imports them through
`@purplenimbus/inclusion-design-system/components/...`. Never use a `@/` alias inside
this package. Components may use this package's
`#components/*` and `#lib/*` imports from `package.json`; those are
consumer-safe because they resolve against this package.

## Editing and maintaining the design system

Edit `tokens.json` only, then run `pnpm tokens`; the dev server also regenerates
on change. Never hand-edit `src/index.css` or `src/generated/tokens.tsx`.

Every user-facing web component under `src/components/ui/` must have a family
story in `src/preview/demos/` covering its variants, sizes, and important states.
Register each family once in `src/preview/registry.tsx`. If a component changes,
update its story and registry entry in the same change and note meaningful
additions or customizations in "What's here" above. Register new component pages
with dynamic imports; do not eagerly import stories into the registry.

Cards and CardCarousel are user-requested derived families, not extracted
patterns. The Cards story documents the composable semantic surfaces and local
image-card orientation examples; CardCarousel covers active-slide-only
rendering, bounded navigation, position controls, empty/single/changed-item
states, keyboard behavior, and touch swipes. The Button story also demonstrates
only the locally requested ghost, square-corner, icon, loading, and error
extensions alongside unchanged original treatments and sizes.

The Card, CardCarousel, Table, List, Input, InputGroup, Slider, OTP, Dialog,
SearchInput, Menus & Filters, Banner, Selection controls, Stepper, Breadcrumbs,
PageHeader, OnboardingLayout, DashboardLayout, SettingsLayout,
WeeklyAvailability, and TeamMemberRow stories demonstrate requested derived
families with local-only preview behavior. The Menus story keeps horizontal and
vertical toggle groups, icon-only choices, compact and nested navigation,
indicators, dropdowns, and filters together; its counts are illustrative and
never imply live unread data. Cards
are noninteractive article surfaces with separately focusable actions. Carousel
slides render one at a time and its navigation is local. List rows are
noninteractive `li` elements; actions are separate package Buttons. OTP preview
entry is not verification. Dialog form edits, search/filter examples, menu
choices, filter results, banner dismissal, banner CTA feedback, and Stepper's
three-step onboarding sample are local preview behavior only. Stepper is
progress navigation and does not own application forms or panels. Do not
describe these families as extracted or imply
backend behavior.

SettingsLayout provides consumer-owned settings sections, navigation, and action
slots; its local sample demonstrates a reversible saved snapshot while
preserving the preview's hash route.
WeeklyAvailability is a controlled seven-day same-day time-range editor with a
pure exported validator; timezone policy and save blocking remain
consumer-owned. TeamMemberRow composes List primitives with consumer-owned
avatar, role, status, and action slots, with local confirmation/focus handling
and a separate empty-list example. These examples are local only and do not
imply product-specific venue behavior, invitation delivery, or authorization.

OnboardingLayout is a user-requested derived composition, not an extracted
source page. It accepts consumer-owned heading/help, progress, one active panel,
actions, and an optional class name; it owns no sample data, state, rules,
links, validation, or persistence. Its living example is local-only.
That example keeps one Stepper instance and adapts its orientation to the
available progress width; its restart action is available from each step.

DashboardLayout is a user-requested derived shell, not an extracted source page.
It composes existing MenuNavigation with a responsive Dialog drawer, consumer
brand/account/header/content slots, and compact controlled or uncontrolled
desktop state. Its local example has a deliberately spacious empty state and
fictional identity; its navigation and account panels do not route or persist.

Breadcrumbs and PageHeader are user-requested derived web families, not
source-extracted patterns. Breadcrumbs uses a semantic labeled navigation
landmark, ordered list, native links, and an announced current page. PageHeader
composes one page-level heading with optional description, breadcrumbs, metadata,
and consumer-owned actions. Their stories use local-only sample links and action
feedback; neither family owns routing, persistence, or backend behavior.

No native components are shipped. A future native component set requires
explicit implementation and documentation before use.

Selection controls are native HTML radio buttons and checkboxes, not React
Native components. Their family story covers standalone inputs, selectable
icon-and-text groups, disabled/error states, and local form submission/reset.
Read `references/components/selection-controls.md` before modifying them.

Keep `DESIGN_SYSTEM.title` and `DESIGN_SYSTEM.description` accurate. Update
`NAV_GROUPS` whenever the system gains or loses a foundation, content guideline,
chart, motion rule, or applied example.

## Keep it template-ready

This design system is a prime candidate to be saved to the workspace as a
reusable template, and a template is packaged as this one directory alone. Keep
it self-contained as you maintain it so that save works: use concrete dependency
versions (never `catalog:`), keep `tsconfig.json` standalone (never `extends` a
workspace-relative base), and never import from a sibling artifact or a shared
`@workspace/*` lib. A saved template is consumed as a read-only style donor
(re-authored from, not rebuilt), so keep the generated `src/index.css` and
`src/generated/tokens.tsx` committed so the template carries a readable theme
snapshot. If maintenance ever introduces a cross-artifact or workspace-lib
dependency, load the `prepare-artifact-template` skill and follow it to pull the
dependency back in before the user saves the template.

## Prototyping on the canvas

Use the mockup-sandbox skill's "Design systems" flow. It creates a sandbox entry
for `@purplenimbus/inclusion-design-system` and renders mockups using this package's
theme and components.

## Consuming this package

Never copy token values, component source, hooks, or these docs into a consuming
artifact. Add `@purplenimbus/inclusion-design-system` as a `workspace:*` dependency,
run `pnpm install`, and import directly from this package. Slide decks are the
one exception: SDM documents cannot import packages or CSS, so follow
`docs/consuming-slides.md` to translate tokens into each slide document's
`theme` instead.

Read only the guides required by the current task:

- Building or styling web UI: `artifacts/inclusion-design-system/docs/consuming-web.md`
- Building or styling Expo UI: `artifacts/inclusion-design-system/docs/consuming-expo.md`
- Building or styling a slide deck: `artifacts/inclusion-design-system/docs/consuming-slides.md`
- Replacing an existing or scaffolded web theme/component library:
  `artifacts/inclusion-design-system/docs/migrating-web.md`
- Replacing existing or scaffolded Expo theme/hooks/components:
  `artifacts/inclusion-design-system/docs/migrating-expo.md`

A freshly scaffolded app counts as a migration when it still contains local
theme, hook, or component copies that this package supersedes. Read the platform
consumption guide first, then its migration guide before authoring UI.

For web/static consumers, follow the workspace dependency placement rules from
the pnpm-workspace skill. Expo is a runtime consumer, so the package belongs in
`dependencies`.

Before migrating an entire app, render one platform-appropriate primitive from
the package and run the consumer's typecheck and dev server. Proceed only after
the import resolves and the primitive uses this design system's theme.

## Universal rules

- Match exact token values. Do not invent colors, fonts, spacing, or radii in a
  consuming app.
- Keep product data, navigation, application state, and product-specific
  compositions in the app. Product-agnostic visual primitives belong here.
- Read these docs in place. Do not copy them into another artifact.
