# InputGroup build contract

## Provenance

InputGroup is a user-requested derived extension. The selected InclusionWorks
webinar mockup contains no form-control group or segmented fields; this is not an
extracted source family. It uses Inclusion semantic colors, restrained type, a
reduced-radius continuous outline, and shared dividers.

## Public API

Import from
`@purplenimbus/inclusion-design-system/components/ui/input-group`.

Exports:

- `InputGroup` — group root with required floating-field `label`, shared
  `size="sm" | "md" | "lg"` (default `md`), optional `id`, helper/error copy,
  `invalid`, and group-wide `disabled`.
- `InputGroupInput` — editable native input with a forwarded
  `HTMLInputElement` ref, string/number controlled or uncontrolled value,
  floating associated label, and native input props.
- `InputGroupAddon` — static text or icon segment with native span props/ref.
- `InputGroupSelect` — native select segment with native props and forwarded
  `HTMLSelectElement` ref. It requires its own `aria-label`.
- `InputGroupButton` — compact flush action segment with native button props and
  forwarded `HTMLButtonElement` ref; its default type is `button`.

The root `id` controls the editable input ID and associated label target. A
single primary editable input is expected per group. Addons are noninteractive;
never place an input, select, or button inside an addon or another interactive
segment.

## Example

```tsx
import {
  InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupSelect,
} from "@purplenimbus/inclusion-design-system/components/ui/input-group";

<InputGroup label="Sample amount" size="md" helperText="Local example only.">
  <InputGroupSelect aria-label="Currency code" defaultValue="USD">
    <option value="USD">USD</option>
    <option value="EUR">EUR</option>
  </InputGroupSelect>
  <InputGroupAddon>Approx.</InputGroupAddon>
  <InputGroupInput inputMode="decimal" defaultValue="12.50" />
  <InputGroupButton onClick={showLocalPreview}>Preview</InputGroupButton>
</InputGroup>
```

## Layout, behavior, and accessibility

- Segments have zero gaps, one continuous `rounded-md` outline, shared heights,
  and restrained internal dividers. There are no nested pill outlines or
  separately rounded controls.
- The input label floats on focus, when filled (including numeric zero), when a
  placeholder is present, or when `forceFloatingLabel` is set. It remains
  associated to the actual input.
- Helper and error IDs are included in the input's `aria-describedby`; errors
  and invalid state set `aria-invalid`. Group-level disabled state disables the
  input, select, and action button rather than merely fading them. A disabled
  `<option>` remains natively disabled.
- Native focus, keyboard select behavior, validation attributes, input/select/
  button attributes, and refs are retained. Selects have their own accessible
  name; icon-only action buttons must provide an accessible name. Do not nest
  interactive controls.
- Static addon content wraps only when the consumer supplies wrapping content;
  long input text remains shrinkable and the group remains usable on narrow
  screens. Three sizes use the Input family's sizing scale.
- The component owns no domain state, conversion, submit behavior, or backend.
  Consumer actions and selected values remain consumer-owned.

The preview is local-only and demonstrates text addons, native selection,
action feedback, disabled/error states, and all three sizes.
