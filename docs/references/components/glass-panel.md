# GlassPanel build reference

Source: artifacts/mockup-sandbox/src/components/mockups/templates/BuildingBelongingWebinar-cVm8cM/Inclusion.tsx; retained snapshot: ../source-mockup.tsx.
Provenance: user-selected workspace mockup; no external repository or third-party component implementation. No separate license document or published library exists in this source. Native DOM + React + Tailwind; no headless/private behavior runtime.
Public export: @purplenimbus/inclusion-design-system/components/ui/glass-panel
Variants and sizes: default white/50 with shadow / soft white/30 metadata panel
Usage evidence: Both footer information surfaces; 2 usages.
Dependencies: React, package cn helper and generated token stylesheet. No other extracted component dependencies.
States: source defines hover transitions where relevant; disabled and visible keyboard focus are native/accessibility additions. Source is static and has no controlled-state API, stories or tests. Preserve source silhouettes, surfaces, geometry and layering; dark mode is derived.

Source lines 68–69

```tsx
            <div className="w-12 h-12 rounded-full border-2 border-[#FAF9F6] bg-zinc-300 overflow-hidden shadow-sm">
               <svg className="w-full h-full text-zinc-500 bg-zinc-200" fill="currentColor" viewBox="0 0 24 24"><path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
```

Source lines 77–94

```tsx

        <div className="flex gap-16 font-['Space_Mono'] text-[11px] uppercase tracking-widest text-zinc-400 bg-white/30 backdrop-blur-md border border-white/40 py-4 px-8 rounded-2xl">
          <div className="flex flex-col gap-1.5">
            <span className="text-zinc-900 font-bold text-sm">10:00 AM</span>
            <span>Pacific Time</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-zinc-900 font-bold text-sm">60 Mins</span>
            <span>Duration</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-zinc-900 font-bold text-sm">Free</span>
            <span>Registration</span>
          </div>
        </div>
      </footer>
    </div>
  );
```

Adaptation: inline source visual patterns lifted into reusable props. Literal source colors map to generated semantic token variables. Native button behavior retained; reduced-motion and accessible labels added. No application content or navigation ported.
Validation: compare to retained source capture; exercise states, both themes, click and keyboard behavior in package stories.
