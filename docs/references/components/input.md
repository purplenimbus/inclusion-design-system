# Input build contract

## Provenance

Input controls are user-requested derived extensions. The source webinar mockup
contains no form controls; these fields are not extracted source families. They
use Inclusion's semantic colors, rounded surfaces, readable typography, and
visible keyboard focus.

## Public API

Import from
`@purplenimbus/inclusion-design-system/components/ui/input`.

Exports: `Input`, `NumberInput`, `CurrencyInput`, and the `FieldSize` type.
Each field forwards native input attributes and `HTMLInputElement` refs.
`Input` supports native `text`, `email`, and `password` types. Each field
requires a persistent associated `label` and supports `size="sm" | "md" | "lg"`
(default `md`), `helperText`, `error`, `invalid`, `containerClassName`, and
native `disabled` / `required` properties.

## Examples

```tsx
import { CurrencyInput, Input, NumberInput } from
  "@purplenimbus/inclusion-design-system/components/ui/input";

<Input label="Email address" type="email" size="md" required />
<NumberInput label="Quantity" min={0} max={20} step={1} />
<CurrencyInput label="Contribution" currencyCode="USD" value={amount} onChange={handleAmountChange} />
```

## Value semantics and supported states

- `Input` is controlled with `value` / `onChange` or uncontrolled with
  `defaultValue` / `onChange`. Labels float while focused, when nonempty, or
  when a placeholder is present. A numeric zero is considered filled. For a
  native number input, browser `validity.badInput` also keeps the label elevated
  through blur so invalid editing text does not collide with the label.
- `NumberInput` is a native `input[type=number]`. It preserves native
  `min`/`max`/`step` validity and does not coerce values. Read
  `event.currentTarget.value` as a string; clearing yields `""`, not zero or
  `NaN`. Parse only in consumer-owned domain logic.
- `CurrencyInput` requires an explicit ISO currency code such as `"USD"`.
  Values/defaults and native change events retain the raw decimal string. The
  adornment is a single fixed currency-code segment without a repeated symbol;
  the editable string is never reformatted, grouped, rounded, converted through
  floating-point, or rewritten on paste, so the caret and fractional precision
  remain stable. The code segment aligns with the editable value at every size.
  Currency fields use reduced `rounded-md` corners; the code matches the
  editable value's text size in `sm`, `md`, and `lg`.
  Accepted complete decimal syntax is optional leading `-`, one or more
  digits, and an optional `.` followed by one or more fractional digits.
  Empty is allowed; grouping commas, pasted symbols/codes, and incomplete
  decimals remain visible and are marked invalid after blur rather than being
  silently normalized. This is intentionally not a locale-aware money parser
  or financial calculation engine.
- Helper and error copy is associated using `aria-describedby`; error content
  and `invalid` set `aria-invalid`. Native validation, labels, disabled and
  required states, and visible focus are preserved.

The preview's state is local only. No form submission or backend behavior is
provided.
