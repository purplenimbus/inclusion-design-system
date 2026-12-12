# Radio & checkboxes build contract

## Provenance

Radio and checkbox controls are a user-requested derived web family. The
InclusionWorks source mockup contains no form controls, so these patterns are
not source-extracted. They use real native inputs for form participation,
required/disabled semantics, and browser keyboard behavior, with the package's
semantic colors, Outfit typography, visible focus, and rounded choice-card
surfaces. No tokens or dependencies are added.

## Public API

Import from
`@purplenimbus/inclusion-design-system/components/ui/selection-controls`.

Exports: `Checkbox`, `Radio`, `RadioGroup`, `CheckboxGroup`, and the
`SelectionOption`, `CheckboxProps`, `RadioProps`, `RadioGroupProps`, and
`CheckboxGroupProps` types.

- `Checkbox` and `Radio` render native input controls with a visible associated
  `label`. They accept native input attributes and forward an
  `HTMLInputElement` ref, including `id`, `name`, `value`, `form`, `required`,
  `disabled`, `aria-*`, and native event handlers. `checked` / `onChange` provide
  controlled use; `defaultChecked` / `onChange` provide uncontrolled use.
- Both standalone controls accept `helperText`, `error`, `invalid`, and
  `containerClassName`. Helper and error copy are associated with
  `aria-describedby`; errors and `invalid` set `aria-invalid`.
- `Checkbox` additionally accepts `indeterminate`. This sets the real input's
  native `indeterminate` property and exposes `aria-checked="mixed"`; it does
  not replace the native control with a visual imitation. `indeterminate` is
  controlled by this prop and is reapplied after native activation; keep it
  true to retain the mixed state or set it false in response to a click to
  return to ordinary checked/unchecked presentation. The native `checked`
  state remains separate.
- `RadioGroup` and `CheckboxGroup` require `legend` and `options`.
  `SelectionOption` has a unique `value`, visible `title`, optional
  `description`, optional decorative `leadingIcon`, and optional `disabled`.
- Both groups accept `name`, `form`, `required`, `disabled`, `helperText`,
  `error`, `invalid`, `layout="vertical" | "horizontal" | "responsive"` (default
  `vertical`), `id`, native fieldset attributes, and `className`.
- Radio groups support controlled `value` / `onValueChange` or uncontrolled
  `defaultValue`. Each group generates a unique native radio `name` when none is
  provided. Checkbox groups support controlled `values` / `onValuesChange` or
  uncontrolled `defaultValues`.
- Group `onChange` is the native input change-event callback. It is distinct
  from the value callback: on a change, `onChange(event)` runs first, followed
  by `onValueChange(value)` or `onValuesChange(values)`. In controlled mode, the
  consumer must update the controlled value in the value callback; the rendered
  native `checked` states and submitted form values then reflect that state.
- Group reset behavior follows native form reset for uncontrolled groups,
  explicitly restoring each group's original `defaultValue` /
  `defaultValues` after a non-prevented reset, including when associated to an
  external form with `form`. A prevented form reset does not change local group
  state. Uncontrolled reset does not synthesize a change callback. In controlled
  mode, reset the state in the consumer's form `onReset` handler.
- Group option values should be unique within each group. Native inputs remain
  in the document and named inputs participate in ordinary `FormData`
  submission. A radio group selects one value; checkbox choices can be toggled
  independently. Disabled options and disabled groups cannot be selected.
- For `RadioGroup`, `required` uses native radio-group required semantics. For
  `CheckboxGroup`, `required` means at least one enabled option must be selected.
  The component applies native custom validity to an enabled checkbox rather
  than marking every checkbox required; a checked disabled option never
  satisfies the group requirement. Selecting any enabled choice clears the
  custom validity. If every option is disabled, the requirement cannot be
  satisfied and there is no enabled control to receive native focus/validation.

## Examples

```tsx
import {
  Checkbox,
  CheckboxGroup,
  Radio,
  RadioGroup,
  type SelectionOption,
} from "@purplenimbus/inclusion-design-system/components/ui/selection-controls";

<Checkbox label="Send community updates" name="updates" value="yes" />
<Radio label="Morning" name="time" value="morning" defaultChecked />

const formats: SelectionOption[] = [
  {
    value: "circle",
    title: "Conversation circle",
    description: "A relaxed small-group discussion.",
    leadingIcon: <Users aria-hidden="true" />,
  },
  {
    value: "workshop",
    title: "Hands-on workshop",
    description: "Try a creative activity together.",
  },
];

<RadioGroup
  legend="How would you like to gather?"
  name="session_format"
  options={formats}
  value={format}
  onValueChange={setFormat}
  helperText="Choose one session format."
/>

<CheckboxGroup
  legend="Community interests"
  name="interests"
  options={formats}
  values={interests}
  onValuesChange={setInterests}
  layout="responsive"
/>
```

## Accessibility and semantics

- Controls remain native, associated labels activate the inputs, and all
  standard browser keyboard behavior is retained. Native radios with the same
  name provide single selection and browser arrow-key movement; Space toggles
  checkboxes and selects the focused radio.
- Groups use `fieldset` and `legend`; each choice card is a label containing one
  input and descriptive text. Choice icons are hidden from assistive technology
  because titles and descriptions carry the meaning.
- Selected cards change both outline and background while retaining the native
  checked mark/dot, so selection is not communicated by color alone.
- Long labels and descriptions wrap. A disabled fieldset or option disables its
  actual native input, not only its visual surface.
- Helper/error descriptions are attached to both the fieldset and its native
  choices. Radio-group `required` is forwarded to its native choices; radio
  alternatives share one native group requirement. Checkbox-group required
  validity is an at-least-one rule, not a requirement on every checkbox.

## Preview integration handoff

Registry entry for the preview owner to add:

```tsx
{
  id: 'selection-controls',
  name: 'Radio & checkboxes',
  Page: lazy(() => import('./demos/selection-controls')),
}
```

Consumer import snippet:

```tsx
import {
  Checkbox,
  CheckboxGroup,
  Radio,
  RadioGroup,
  type SelectionOption,
} from "@purplenimbus/inclusion-design-system/components/ui/selection-controls";
```

Provenance paragraph for shared documentation: “Radio and checkbox controls
are a user-requested derived web family, not extracted from the source mockup.
They preserve native form semantics and use Inclusion's existing semantic
colors, typography, focus treatment, and rounded surfaces without adding
tokens or dependencies.”

The family preview uses local examples only; it does not call a service or
persist values.
