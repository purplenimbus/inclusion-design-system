# Table build contract

## Provenance

Table is a user-requested derived extension to the Inclusion Design System. It
was not present in the selected InclusionWorks webinar mockup and is not claimed
as extracted source evidence. It follows the package's semantic tokens, soft
rounded panel treatment, and clear typographic hierarchy.

## Public API

Import from
`@purplenimbus/inclusion-design-system/components/ui/table`.

Exports: `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`,
`TableHead`, `TableCell`, and `TableCaption`. They compose native table
elements, including `tfoot`. Each primitive forwards the native attributes and
corresponding element ref.

`Table` wraps the native table in a horizontally scrollable rounded surface,
keeps the native table semantics, and accepts `density="comfortable" |
"compact"` (default `comfortable`). The scroll surface is a named, keyboard
focusable region (`tabIndex={0}`) with visible keyboard focus. It uses the
supplied table `aria-label` as its name, or “Scrollable table” if none was
provided; the table itself retains that native attribute and its ref. Use
`TableHead` for column headers; it defaults to `scope="col"`. Explicitly set
`scope="row"` on row headers. Caption text remains a native `<caption>`.

## Example

```tsx
import {
  Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow,
} from "@purplenimbus/inclusion-design-system/components/ui/table";

<Table density="compact" aria-label="Upcoming programs">
  <TableCaption>Upcoming community programs</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead scope="col">Program</TableHead>
      <TableHead scope="col">Schedule</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableHead scope="row">Welcome circle</TableHead>
      <TableCell>Thursday afternoon</TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={2}>1 upcoming program</TableCell>
    </TableRow>
  </TableFooter>
</Table>
```

## Supported states and accessibility

- Comfortable and compact density use the same native structure.
- Long content may wrap within cells. The surrounding surface scrolls
  horizontally when intrinsic content needs more width.
- Render a meaningful empty-state message in a `<TableRow>` / `<TableCell
  colSpan={...}>`; the family does not guess a domain-specific empty state.
- Disabled or selected rows are not implicitly interactive. If a product has
  selection behavior, expose a real control in a cell and give it an accessible
  label rather than making the row a false button.
- Preserve column and row header scopes, accessible table naming, visible focus
  on the keyboard-scrollable region and any interactive controls, and
  reduced-motion preferences in consumer behavior. These are accessibility
  conventions, not source-extraction claims.

There is no data model, sorting behavior, backend integration, or native
counterpart implied by this visual family. The preview story's sort and details
controls update local sample state only.
