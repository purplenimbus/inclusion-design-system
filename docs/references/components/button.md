# Button build reference

Source: artifacts/mockup-sandbox/src/components/mockups/templates/BuildingBelongingWebinar-cVm8cM/Inclusion.tsx; retained snapshot: ../source-mockup.tsx.
Provenance: user-selected workspace mockup; no external repository or third-party component implementation. No separate license document or published library exists in this source. Native DOM + React + Tailwind; no headless/private behavior runtime.
Public export: @purplenimbus/inclusion-design-system/components/ui/button
Source-extracted variants and sizes: primary / glass / subtle; default (px-6 py-3) / large (px-8 py-4). User-approved derived additions: ghost variant; pill / square corners; default / loading / error states; decorative leading / trailing icon slots; explicitly requested icon-only layout.
Usage evidence: Three native button treatments across sign-in and primary/secondary CTAs; 3 usages in one consumer.
Dependencies: React, package cn helper and generated token stylesheet. No other extracted component dependencies.
States: source defines hover transitions where relevant; disabled and visible keyboard focus are native/accessibility additions. Source is static and has no controlled-state API, stories or tests. Preserve source silhouettes, surfaces, geometry and layering; dark mode is derived.

## Provenance and compatibility

The original primary, glass, and subtle styles; pill silhouette; default and
large dimensions; native button element; and direct children composition are
source-derived. The ghost variant, square corners, icon slots, icon-only layout,
loading and error states were explicitly requested later and are derived
extensions, not source-extracted patterns. No tokens or dependencies were
added.

All new props are optional. Omitting them retains the original primary / glass /
subtle, pill-corner, default / large API and rendering behavior, including direct
children composition (no wrapper is added around existing SVGs, arrays, empty
children, Radix `asChild` triggers, or native form actions). Native refs,
attributes, `type="button"` default, caller-selected submit/reset behavior, and
`className` overrides remain intact.

## Extended API

`Button` is exported from
`@purplenimbus/inclusion-design-system/components/ui/button`. It forwards
`ButtonHTMLAttributes<HTMLButtonElement>` and its ref, and additionally accepts:

- `variant="primary" | "glass" | "subtle" | "ghost"` (default `primary`).
  Ghost is a transparent, unbordered surface using existing semantic text and
  muted-hover roles.
- `size="default" | "large"` (default `default`); original dimensions remain
  unchanged.
- `corners="pill" | "square"` (default `pill`). Square changes only corner
  radius, not the fill palette.
- `state="default" | "loading" | "error"` (default `default`).
- `leadingIcon` and `trailingIcon` optional `ReactNode` decorative slots. Their
  contents are hidden from assistive technology; provide a meaningful visible
  text label separately.
- `iconOnly` explicitly opts into compact icon-only padding. TypeScript requires
  a non-optional `aria-label` whenever `iconOnly` is `true`; runtime also rejects
  an empty/whitespace-only label. Do not infer this layout from empty children
  or the presence of an SVG. The label must describe the action, such as
  `"Save this gathering"`.
- `errorMessage` optionally supplies the accessible description for `state="error"`.
  If omitted, a caller's native `aria-description` is preserved; otherwise the
  default description is `"This action did not complete. You can try again."`.

Loading adds a decorative spinner, sets `aria-busy="true"`, and natively disables
the button to prevent repeated activation. The spinner animation is suppressed
for reduced-motion preferences while the static busy icon and semantics remain.
An explicit `disabled` prop also disables in every state. Error state adds a
destructive-semantic error icon and accessible `aria-description` but stays
enabled by default so the action can be retried; pass `disabled` when retry is
not appropriate. Error content is not itself a live alert. For interactive flows,
announce changing feedback from one consumer-owned local live region rather than
rendering many static error samples as alerts.

For explicit `iconOnly`, loading and error replace the supplied glyph with one
status glyph; they never append a second visible icon. For a text button with a
`leadingIcon`, loading/error replace that leading slot, retaining any trailing
slot and the readable label. Legacy buttons with no new state or icon props keep
their exact direct-children composition. Error treatment uses only semantic
roles: primary buttons use destructive surface/foreground; glass and subtle use
destructive outline/text; ghost remains transparent with destructive
outline/text. Ghost icon-only controls reserve a transparent border and use
size-scaled minimum dimensions so normal, loading, and error maintain the same
square footprint.

```tsx
import { Button } from "@purplenimbus/inclusion-design-system/components/ui/button";
import { ArrowRight, Users } from "lucide-react";

<Button variant="ghost" corners="square" leadingIcon={<Users aria-hidden="true" />}>
  Join the circle
</Button>
<Button iconOnly aria-label="Continue to gathering" trailingIcon={<ArrowRight aria-hidden="true" />} />
<Button state="loading">Submitting</Button>
<Button state="error" errorMessage="Could not join. Please try again.">Try again</Button>
```

Replace example icons and action handlers with consumer-owned content and
behavior. Loading/error control does not make network calls or own async state.

Source lines 35–37

```tsx

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-16 text-center mt-[-40px]">
```

Source lines 56–63

```tsx
            View details
          </button>
        </div>
      </main>

      {/* Host/Speaker Line */}
      <footer className="relative z-10 flex items-center justify-between px-16 pb-12 mt-auto">
        <div className="flex items-center gap-4 bg-white/50 backdrop-blur-md border border-white/50 py-3 px-5 rounded-2xl shadow-sm">
```

Adaptation: inline source visual patterns lifted into reusable props. Literal source colors map to generated semantic token variables. Native button behavior retained; reduced-motion and accessible labels added. No application content or navigation ported.
Validation: compare to retained source capture; exercise states, both themes, click and keyboard behavior in package stories.
