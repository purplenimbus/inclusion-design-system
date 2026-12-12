# List build contract

## Provenance

List is a user-requested derived extension to the Inclusion Design System. It
was not present in the selected InclusionWorks webinar mockup and is not claimed
as extracted source evidence. It follows the package's semantic tokens, soft
rounded panel treatment, and clear typographic hierarchy.

## Public API

Import from
`@purplenimbus/inclusion-design-system/components/ui/list`.

Exports: `List`, `ListItem`, `ListIcon`, `ListContent`, `ListTitle`,
`ListDescription`, `ListActions`, `ListEmpty`, and the convenience composition
`ListRowContent`. List and item elements forward their native attributes and
refs; the other layout primitives forward native element attributes and refs.

`List` renders a semantic `<ul>` and accepts `density="comfortable" |
"compact"` (default `comfortable`) and `divided` (default `true`). It provides
the density to its descendant rows. `ListItem` is a noninteractive `<li>` and
may override density or use `disabled` for a visually subdued row. `ListIcon`
is decorative and sets `aria-hidden`. Use `ListActions` for separately
focusable actions such as the package's Button. Action rows automatically stack
their action group under the icon/content on narrow screens and place it beside
the content at wider widths; consumers do not need to supply responsive layout
overrides.

## Example

```tsx
import { Button } from "@purplenimbus/inclusion-design-system/components/ui/button";
import {
  List, ListActions, ListDescription, ListIcon, ListItem, ListTitle,
} from "@purplenimbus/inclusion-design-system/components/ui/list";

<List aria-label="Community activities">
  <ListItem>
    <ListIcon><DecorativeIcon /></ListIcon>
    <div className="min-w-0 flex-1">
      <ListTitle>Shared garden hour</ListTitle>
      <ListDescription>Come by to exchange seeds and ideas.</ListDescription>
    </div>
    <ListActions>
      <Button onClick={handleView}>View details</Button>
    </ListActions>
  </ListItem>
</List>
```

Replace `DecorativeIcon` and `handleView` with consumer-owned code; no icon
package or application behavior is provided by this family.

## Supported variants and states

- Plain content rows, rows with optional leading decorative icons, and rows with
  optional trailing actions are composed from the same primitives.
- Optional descriptions, divided/undivided surfaces, comfortable/compact
  density, and wrapping content are supported.
- Use `ListEmpty` as the empty `<li>` when a consumer has no rows. It preserves
  the native list-item semantics and places `role="status"` on an inner element
  to announce the empty message. No domain-specific empty copy is assumed.
- `ListItem disabled` only communicates a subdued visual state via
  `aria-disabled`; it does not make arbitrary descendants disabled. Disable any
  action Button separately.

Rows remain noninteractive list items: do not attach row navigation handlers or
nest buttons. Put actions in `ListActions`, use package Buttons, and give
icon-only Buttons accessible labels. Keep long content wrappable with a
min-width-zero content region; action groups wrap within the default mobile
stack. Package focus styles on Button remain visible; the family adds no
motion and honors reduced-motion settings by avoiding animation.

There is no backend behavior or native counterpart implied. The preview's view,
remove, density, and reset actions change local sample state only.
