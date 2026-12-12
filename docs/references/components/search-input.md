# SearchInput build contract

## Provenance

SearchInput is a user-requested derived web control, not a pattern extracted
from the selected InclusionWorks mockup. It composes `InputGroup`,
`InputGroupInput`, `InputGroupAddon`, and `InputGroupButton`, reusing the
existing floating-label behavior, `FIELD_RADIUS`, and shared input sizing. It
adds no tokens or dependencies.

## Public API

Import `SearchInput` and the shared `FieldSize` type from
`@purplenimbus/inclusion-design-system/components/ui/search-input`.

`SearchInput` requires an associated `label`, supports `size="sm" | "md" |
"lg"` (default `md`), native search-input attributes and a forwarded
`HTMLInputElement` ref, controlled `value` with required `onValueChange` or
uncontrolled `defaultValue`, optional native `onChange`, `helperText`, `error`,
`invalid`, and `containerClassName`. TypeScript disallows a controlled `value`
without `onValueChange`, ensuring the visible Clear action can update the
owner's value. The optional `onSearch(value)` callback runs on Enter and on the
optional `searchButton` action.

```tsx
import { SearchInput } from
  "@purplenimbus/inclusion-design-system/components/ui/search-input";

<SearchInput label="Find a gathering" value={query} onValueChange={setQuery} />
<SearchInput label="Search examples" onSearch={runLocalSearch} searchButton />
```

## Native behavior and accessibility

- The editable element is a native `input[type="search"]`; native `name`,
  `form`, `required`, `placeholder`, `disabled`, `readOnly`, validation,
  autocomplete, and other supported input attributes are forwarded.
- The persistent floating label remains associated with the input. Helper and
  error text use the InputGroup description IDs and invalid semantics.
- A named clear button appears only when an editable value is nonempty. It uses
  `type="button"`, updates the bound value once through `onValueChange("")`,
  and returns focus to the input. It is absent while disabled or read-only.
  Native `onChange` observes typing; it is not synthesized for programmatic
  clearing. For controlled fields, use `onValueChange` as the value update
  callback and `onChange` only when a native typing event is also needed.
- Optional appended Search uses `type="button"` and therefore does not
  accidentally submit a containing form. When `onSearch` exists, Enter invokes
  it and prevents the browser's default form submission so one keypress does
  not run both actions. Without `onSearch`, Enter retains native form submit
  behavior. Enter is not handled for a prevented key event, a disabled or
  read-only field, or an IME composition (`isComposing` or key code 229).
- The browser's WebKit search-cancel decoration is hidden so it does not
  duplicate the component's explicit Clear button.
- This is a text entry control, not a suggestions list, combobox, filtering
  service, or global search feature.

The preview demonstrates all sizes and representative states, local filtering
with a no-results state, reset/clear behavior, and a local form submit example.
