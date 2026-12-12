# Badge build reference

Source: artifacts/mockup-sandbox/src/components/mockups/templates/BuildingBelongingWebinar-cVm8cM/Inclusion.tsx; retained snapshot: ../source-mockup.tsx.
Provenance: user-selected workspace mockup; no external repository or third-party component implementation. No separate license document or published library exists in this source. Native DOM + React + Tailwind; no headless/private behavior runtime.
Public export: @purplenimbus/inclusion-design-system/components/ui/badge
Variants and sizes: plain / live with pulsing emerald dot
Usage evidence: Prominent live-webinar metadata pill; 1 usage.
Dependencies: React, package cn helper and generated token stylesheet. No other extracted component dependencies.
States: source defines hover transitions where relevant; disabled and visible keyboard focus are native/accessibility additions. Source is static and has no controlled-state API, stories or tests. Preserve source silhouettes, surfaces, geometry and layering; dark mode is derived.

Source lines 42–45

```tsx
        
        <h1 className="text-[96px] leading-[1.05] tracking-tight font-medium text-zinc-900 max-w-[1000px] mb-8">
          Building belonging <br/> in remote teams.
        </h1>
```

Adaptation: inline source visual patterns lifted into reusable props. Literal source colors map to generated semantic token variables. Native button behavior retained; reduced-motion and accessible labels added. No application content or navigation ported.
Validation: compare to retained source capture; exercise states, both themes, click and keyboard behavior in package stories.
