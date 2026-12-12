# AuroraBackground build reference

Source: artifacts/mockup-sandbox/src/components/mockups/templates/BuildingBelongingWebinar-cVm8cM/Inclusion.tsx; retained snapshot: ../source-mockup.tsx.
Provenance: user-selected workspace mockup; no external repository or third-party component implementation. No separate license document or published library exists in this source. Native DOM + React + Tailwind; no headless/private behavior runtime.
Public export: @purplenimbus/inclusion-design-system/components/ui/aurora-background
Variants and sizes: single three-layer atmospheric background with grain
Usage evidence: Whole-page background signature; 1 prominent usage.
Dependencies: React, package cn helper and generated token stylesheet. No other extracted component dependencies.
States: source defines hover transitions where relevant; disabled and visible keyboard focus are native/accessibility additions. Source is static and has no controlled-state API, stories or tests. Preserve source silhouettes, surfaces, geometry and layering; dark mode is derived.

Source lines 6–18

```tsx
    <div className="relative w-full h-full bg-[#FAF9F6] overflow-hidden flex flex-col font-['Outfit']">
      {/* Background Aurora */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[10%] w-[600px] h-[600px] bg-[#E2C2FF] rounded-full mix-blend-multiply filter blur-[120px] opacity-60 animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute top-[20%] right-[-5%] w-[500px] h-[500px] bg-[#FFD1B3] rounded-full mix-blend-multiply filter blur-[140px] opacity-70 animate-pulse" style={{ animationDuration: '10s' }}></div>
        <div className="absolute bottom-[-20%] left-[10%] w-[700px] h-[700px] bg-[#B5EAD7] rounded-full mix-blend-multiply filter blur-[150px] opacity-60 animate-pulse" style={{ animationDuration: '12s' }}></div>
        
        {/* Grain overlay */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-16 py-10">
```

Adaptation: inline source visual patterns lifted into reusable props. Literal source colors map to generated semantic token variables. Native button behavior retained; reduced-motion and accessible labels added. No application content or navigation ported.
Validation: compare to retained source capture; exercise states, both themes, click and keyboard behavior in package stories.
