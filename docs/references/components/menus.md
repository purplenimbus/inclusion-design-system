# Menus & Filters build contract

## Provenance

Menus and filter chips are user-requested derived web families, not patterns
extracted from the selected InclusionWorks mockup. They use the installed Radix
Dropdown Menu and Toggle Group primitives, semantic Inclusion colors, compact
rounded controls, and optional decorative Lucide icons. They add no tokens.

## Public API

Import from `@purplenimbus/inclusion-design-system/components/ui/menus`.

Exports include `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuPortal`,
`DropdownMenuGroup`, `DropdownMenuContent`, `DropdownMenuItem`,
`DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`,
`DropdownMenuRadioItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`,
`MenuToggleGroup`, `MenuToggleItem`, `MenuCountIndicator`,
`MenuDotIndicator`, `MenuNavigation`, `FilterChip`, and `DropdownFilterChip`.
The dropdown parts are Radix-compatible primitives. `DropdownMenuContent`
provides portal placement, collision padding, semantic popover colors, and
viewport-bounded scrolling. Compose triggers with `Button` and
`DropdownMenuTrigger asChild`.

`MenuToggleGroup` forwards Radix Toggle Group props and ref. Set
`orientation="horizontal" | "vertical"` (defaults to horizontal) and the group
automatically applies a matching row/column layout. A caller `className` can
override those layout utilities when needed. Use `type="single"`, a useful
`aria-label`, and a controlled `value` / `onValueChange` pair.
`MenuToggleItem` accepts its Radix item props and optional decorative
`leadingIcon`. Vertical groups align icon and label content to consistent
leading edges while horizontal items retain centered alignment. Set
`iconOnly` for a vertical glyph-only choice and provide its required,
non-empty `aria-label`; the installed Radix Tooltip reveals its
label on hover and keyboard focus. Roving focus and the checked state are
unchanged. `MenuToggleGroup` provides the required Tooltip Provider internally.
Tooltip open/closed state does not replace selection: selected styling follows
the item's `aria-checked`, which remains controlled by Toggle Group.

`MenuCountIndicator` accepts a numeric `count` (including zero) and optional
`label` for its accessible count description. `MenuDotIndicator` takes a
required text `label`; the dot is decorative and the status is never conveyed by
color alone.

`MenuNavigation` is a separate semantic `nav`/`ul` navigation primitive,
not a Toggle Group. It accepts `label`, `items`, controlled `value` and
`onValueChange`, optional nested `sections`, `compact`, `onCompactChange`, and
`className`. Items contain unique `id`, `label`, decorative `icon`, optional
`disabled`, numeric `count`/`countLabel`, and text `status`. Sections contain
unique `id`, `label`, decorative `icon`, child items, optional
`defaultExpanded`, and `disabled`. The built-in compact toggle switches the
full labeled rail to icon-only mode; optional controlled compact state is
available through `compact` and `onCompactChange`. Icon-only controls retain
accessible labels and show Radix tooltips on hover/focus. Nested section buttons
use native Enter/Space activation and `aria-expanded`/`aria-controls`; hidden
children are removed from keyboard navigation but their selected value is
retained when collapsed. The navigation keeps normal Tab behavior and does not
turn disclosure children into roving toggle items. Disabled destinations and
sections do not activate. `aria-current="page"` plus a visible selected surface
and a text alternative mark the current item.

`FilterChip` is a controlled native toggle button with `selected`,
`onClick`, optional decorative `leadingIcon` / `trailingIcon`, and native button
props. Its label truncates between non-shrinking decorative icons.
`DropdownFilterChip` accepts `label`, `options: { value, label, icon?,
disabled? }[]`, `selectedValues`, `onSelectedValuesChange`, optional
`leadingIcon`, and optional `open` / `onOpenChange`. Values are checkbox
selections and may be multi-selected; menu remains open while toggling.

## Accessibility and behavior

- Radix Dropdown Menu provides arrow-key movement, typeahead, Escape handling,
  disabled items, selection semantics, and trigger focus restoration.
- Toggle Group supplies a single-choice checked-state pattern with roving focus
  and orientation-aware arrow keys; use it for local choices, not fake links.
- The semantic `MenuNavigation` is intended for real navigation-like content;
  keep every destination label meaningful and use distinct stable item IDs.
- FilterChip exposes `aria-pressed`; each filter owns its selected state.
- Icons are decorative. Menu item text and trigger names remain accessible.
- No service, product navigation, or result data is provided by these
  primitives.

The menus preview uses local illustrative values only; example counts are not
live unread data and selection callbacks do not perform product navigation.

The `?dropdown=open#page=menus` preview query initializes the icon dropdown open
for a first-frame popup capture. Without it the menu begins closed.
