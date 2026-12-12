# PhoneInput

Phone number with a country picker. Accepts what people type ("0803 123 4567", "803-123-4567",
a pasted "+234 803…") and always reports **E.164** ("+2348031234567"), the format to store.

```tsx
import { PhoneInput } from "@purplenimbus/inclusion-design-system/components/ui/phone-input";

<PhoneInput label="Business phone" value={phone} onChange={(e164, { complete }) => setPhone(e164)} name="phone" />
```

- `value` / `onChange(e164, { country, national, complete })`: controlled, E.164 in and out.
- `defaultCountry` (default `NG`) is used when the value is empty. `countries` replaces the short
  built-in list (`PHONE_COUNTRIES`: NG, GH, KE, ZA, GB, CA, US).
- A leading trunk 0 is dropped, digits beyond the country's length are ignored, and the number
  is grouped for reading (803 123 4567). `complete` tells you when it's full length.
- Helpers: `parsePhone(e164)` and `toE164(country, national)`.
- Still validate on the server; this is for entry, not proof the number exists.
