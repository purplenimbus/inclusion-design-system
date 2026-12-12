# Combobox

A searchable single-select for long lists: banks, countries, products. Type to filter,
arrow keys to move, Enter to pick, Escape to close. Same floating label and sizes as `Input`.

```tsx
import { Combobox, type ComboboxOption } from "@purplenimbus/inclusion-design-system/components/ui/combobox";

const banks: ComboboxOption[] = [
  { value: "058", label: "Guaranty Trust Bank", keywords: ["GTB", "GTBank"] },
  { value: "033", label: "United Bank For Africa", keywords: ["UBA"] },
];

<Combobox label="Bank" options={banks} value={bank} onValueChange={(value) => setBank(value)} name="bank_code" />
```

| Prop | Type | Notes |
| --- | --- | --- |
| `label` | string | Required. Floating label and the listbox's accessible name. |
| `options` | `ComboboxOption[]` | `{ value, label, description?, keywords?, disabled? }`. `keywords` are searched but not shown. |
| `value` | string \| null | Controlled. |
| `onValueChange` | `(value, option) => void` | Called on pick. |
| `name` | string | Adds a hidden input so the value submits with a form. |
| `size` | `sm` \| `md` \| `lg` | Matches `Input`. |
| `loading` | boolean | Shows "Loading…" in the list. |
| `maxResults` | number | Rows rendered at once (default 50); typing narrows the rest. |
| `helperText`, `error`, `disabled`, `required`, `placeholder`, `emptyMessage` | | As in `Input`. |

Matching ignores case, accents and punctuation, and ranks label-starts-with first, then
word-starts-with, then anywhere in the label, description or keywords. `filterOptions` is
exported if you need the same ranking elsewhere.

Accessibility: ARIA 1.2 combobox with `aria-activedescendant`, so screen readers announce
the highlighted option while focus stays in the box.
