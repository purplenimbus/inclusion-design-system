# Stepper build contract

## Provenance

Stepper is a user-requested derived web family for onboarding progress
navigation. It is not a pattern extracted from the InclusionWorks mockup. It
uses existing semantic tokens and native list/button semantics and introduces
no tokens or dependencies. The generic component owns no forms, validation,
application values, or step panels.

## Public API

Import `Stepper`, `StepperStep`, `StepperProps`, and `StepperOrientation` from
`@purplenimbus/inclusion-design-system/components/ui/stepper`.

```tsx
import { Stepper, type StepperStep } from
  "@purplenimbus/inclusion-design-system/components/ui/stepper";

const steps: StepperStep[] = [
  { id: "about", title: "About you", description: "A little introduction" },
  { id: "interests", title: "Your interests", icon: <HeartHandshake /> },
  { id: "review", title: "Review" },
];

<Stepper
  label="Onboarding progress"
  steps={steps}
  currentStep={currentStep}
  onStepChange={(index) => setCurrentStep(index)}
  orientation="horizontal"
/>;
```

- `steps` is an ordered list with a unique stable `id` and visible `title`.
  Optional `description` is short supporting text; optional `icon` is
  decorative. A step's `disabled` flag blocks navigation in all modes.
  `error` displays an error marker and adds an announced status.
- `currentStep` is a zero-based index controlled by the consumer. Steps before
  it display completed checks; the matching step is current; following steps
  are upcoming.
- `completed` (default `false`) marks every step complete, removes the current
  step semantics, and makes the list display-only even if `onStepChange` is
  supplied. It represents completion of the sequence, not a current final step.
- `orientation` is `horizontal | vertical` and defaults to `horizontal`.
- `onStepChange` makes navigation interactive and receives the selected
  zero-based index and step. Without it, the ordered list is display-only.
- Linear navigation is the default: current and previous enabled steps can be
  selected; future steps are natively disabled. `allowNonLinear` explicitly
  enables navigation to future enabled steps. No selection is emitted for a
  disabled or otherwise unavailable step.
- `label` names the navigation landmark and defaults to “Progress”.
  `className` customizes the outer landmark surface.

## Accessibility and responsive behavior

The component uses an ordered list in a named `nav`. Interactive steps are
native buttons with clear names, `aria-current="step"` on the current item,
native disabled semantics for unavailable steps, and visible focus. Interactive
button names include the step title, optional description, and current status
(completed, current, upcoming, or error); unavailable items also say so. A completed
check, upcoming number, or error symbol accompanies text labels; state is not
communicated only by color. Icons are hidden from assistive technology because
the step title and status provide the meaning. Titles and descriptions wrap in
both orientations, and the horizontal layout remains within narrow containers.
Completed connectors use a solid line and upcoming connectors use a dashed
line, so progress is not distinguished by color alone.
Styles use semantic light/dark tokens and include no motion that needs to be
disabled.

The consumer owns each step's content, validation, completion rules, and data.
Do not render placeholder or hidden fake tabs: mount only the actual panel in
the consumer. The living story's three-step onboarding form and values are
local preview state only; Finish is not a save or service operation.
