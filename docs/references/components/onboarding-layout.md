# OnboardingLayout build contract

## Provenance

OnboardingLayout is a user-requested derived web composition, not an extracted
page pattern from the selected InclusionWorks mockup. It composes the package's
GlassPanel surface and existing semantic tokens. It adds no tokens, dependencies,
or application behavior.

## Public API

Import `OnboardingLayout` and `OnboardingLayoutProps` from
`@purplenimbus/inclusion-design-system/components/onboarding-layout`.

```tsx
interface OnboardingLayoutProps {
  heading: ReactNode;
  help?: ReactNode;
  progress?: ReactNode;
  children: ReactNode;
  actions?: ReactNode;
  className?: string;
}
```

- `heading` is the visible title for the active panel.
- `help` is optional supporting copy.
- `progress` accepts consumer-owned progress navigation such as `Stepper`.
- `children` contains only the current active panel.
- `actions` accepts consumer-owned navigation or completion actions.
- `className` customizes the outer section surface.

## Composition and behavior

The component renders a responsive, max-width section with a frosted GlassPanel
surface, progress slot, heading/help, content, and an optional separated actions
area. It does not render a `main` landmark and can be used within an existing
page shell. Product data, step state, validation, navigation rules, forms,
completion, links, and persistence remain consumer-owned.

Use package primitives inside the slots. Keep only the actual current panel
mounted; do not use hidden placeholder panels or fake tab semantics. The preview
demonstrates a local-only three-step flow and does not create an account, send,
verify, or save information. Its single Stepper instance uses vertical
orientation while its measured progress slot is narrower than 640px and
horizontal orientation when it fits. Restart is available from every active
step and clears the local sample state.
