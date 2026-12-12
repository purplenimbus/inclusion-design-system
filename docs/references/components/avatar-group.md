# AvatarGroup build reference

Source: artifacts/mockup-sandbox/src/components/mockups/templates/BuildingBelongingWebinar-cVm8cM/Inclusion.tsx; retained snapshot: ../source-mockup.tsx.
Provenance: user-selected workspace mockup; no external repository or third-party component implementation. No separate license document or published library exists in this source. Native DOM + React + Tailwind; no headless/private behavior runtime.
Public export: @purplenimbus/inclusion-design-system/components/ui/avatar-group
Variants and sizes: two overlapping source placeholder silhouettes
Usage evidence: One host panel consumer; 1 usage.
Dependencies: React, package cn helper and generated token stylesheet. No other extracted component dependencies.
States: source defines hover transitions where relevant; disabled and visible keyboard focus are native/accessibility additions. Source is static and has no controlled-state API, stories or tests. Preserve source silhouettes, surfaces, geometry and layering; dark mode is derived.

Source lines 69–76

```tsx
               <svg className="w-full h-full text-zinc-500 bg-zinc-200" fill="currentColor" viewBox="0 0 24 24"><path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-zinc-900">Hosted by Dr. Sarah Chen</span>
            <span className="font-['Space_Mono'] text-[10px] uppercase tracking-wider text-zinc-500 mt-0.5">Head of People, Acme Corp</span>
          </div>
        </div>
```

Adaptation: inline source visual patterns lifted into reusable props. Literal source colors map to generated semantic token variables. Native button behavior retained; reduced-motion and accessible labels added. No application content or navigation ported.
Validation: compare to retained source capture; exercise states, both themes, click and keyboard behavior in package stories.
