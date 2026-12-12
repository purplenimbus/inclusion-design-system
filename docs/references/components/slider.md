# Slider build contract

## Provenance

SliderField is a user-requested derived extension. There is no slider in the
source webinar mockup; this is not an extracted source family. The implementation
composes the already-installed `@radix-ui/react-slider` with Inclusion tokens.

## Public API

Import `SliderField` and the shared `FieldSize` type from
`@purplenimbus/inclusion-design-system/components/ui/slider` and
`.../input` respectively. SliderField supports native Radix slider attributes
and refs, plus required `label`, `size="sm" | "md" | "lg"` (default `md`),
`helperText`, `error`, `invalid`, and `containerClassName`.

It is a single-value control: `value?: number`, `defaultValue?: number`, and
`onValueChange?: (value: number) => void`. `min`, `max`, and `step` use Radix's
native numeric range behavior and default to 0, 100, and 1. It also forwards
Radix `onValueCommit`, which receives its native `number[]` value.

## Example

```tsx
import { SliderField } from
  "@purplenimbus/inclusion-design-system/components/ui/slider";

<SliderField
  label="Capacity"
  min={0}
  max={20}
  step={2}
  value={capacity}
  onValueChange={setCapacity}
  helperText="Choose an even number from zero to twenty."
/>
```

The persistent, always-elevated label sits in a rounded floating-field frame
and is connected to the slider thumb with `aria-labelledby`; helper/error
descriptions and invalid state are attached to the thumb. Radix provides pointer
interaction, keyboard arrows, Home/End, and disabled handling. The preview's
values are local only; no domain or backend behavior is included.
