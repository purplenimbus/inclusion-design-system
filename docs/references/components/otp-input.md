# OTP code input build contract

## Provenance

OTPCodeInput is a user-requested derived extension. The source webinar mockup
contains no code entry control; it is not an extracted family. It composes the
already-installed `input-otp` package with Inclusion's visual language.

## Public API

Import `OTPCodeInput` and the shared `FieldSize` type from
`@purplenimbus/inclusion-design-system/components/ui/otp-input` and
`.../input` respectively. The component forwards native input attributes and
an `HTMLInputElement` ref. It requires an associated `label`; `length` defaults
to 6 and `size="sm" | "md" | "lg"` defaults to `md`. It supports `value` /
`onValueChange` or `defaultValue`, plus native `disabled`, `required`,
`autoComplete`, `inputMode`, `pattern`, and accessible description attributes.

## Example

```tsx
import { OTPCodeInput } from
  "@purplenimbus/inclusion-design-system/components/ui/otp-input";

<OTPCodeInput
  label="Six digit code"
  length={6}
  value={code}
  onValueChange={setCode}
  helperText="Enter the code provided to you."
/>
```

The always-elevated label sits in a rounded floating-field frame and remains
associated with the actual input. The digit group and individual cells flex to
the available inline width, retaining size-specific maximum cell dimensions so
long codes fit narrow screens without page overflow. The library manages typing,
paste, one-time-code autofill, focus, arrow-key navigation, and backspace. The
visible digit slots are decorative; the labeled input remains the accessible
focus target. Helper/error content is connected with `aria-describedby`; error
and invalid props set `aria-invalid`.

This is only digit-entry UI. It does not send, authenticate, or verify codes;
preview values are local and never treated as a successful verification.
