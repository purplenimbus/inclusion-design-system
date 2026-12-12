# Dialog build contract

## Provenance

Dialog is a user-requested derived web family, not a pattern extracted from the
selected InclusionWorks mockup. It composes the already-installed Radix Dialog
primitives with Inclusion's semantic colors, rounded surfaces, readable type,
and package Button. It adds no tokens or backend behavior.

## Public API

Import from
`@purplenimbus/inclusion-design-system/components/ui/dialog`.

Exports: `Dialog`, `DialogTrigger`, `DialogPortal`, `DialogOverlay`,
`DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`,
`DialogFooter`, and `DialogClose`. `DialogContent` supports the optional
`size="sm" | "md" | "lg"` (default `md`) and native Radix content props.
`DialogSize` is also exported as a type.

```tsx
import { Button } from "@purplenimbus/inclusion-design-system/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from "@purplenimbus/inclusion-design-system/components/ui/dialog";

<Dialog>
  <DialogTrigger asChild><Button>Read more</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>A welcoming place</DialogTitle>
      <DialogDescription>A clear supporting sentence for the dialog.</DialogDescription>
    </DialogHeader>
    <p>Dialog content.</p>
    <DialogFooter>
      <DialogClose asChild><Button variant="subtle">Close</Button></DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

## Semantics and behavior

- Radix supplies modal semantics, focus trapping and restoration, Escape
  dismissal, outside-click dismissal, and controlled/uncontrolled open state.
- Give each dialog a `DialogTitle` and `DialogDescription` inside its content.
  The content includes a visible close icon whose accessible name is “Close
  dialog”; other close controls should compose `DialogClose asChild` with the
  package Button.
- The content is viewport-bounded, scrolls internally, and uses responsive
  `sm`, `md`, or `lg` widths. No motion is required, so reduced-motion users
  receive the same behavior.
- Use native form elements and the package Input/Button inside dialogs. Submit,
  cancel, and persistence behavior remains consumer-owned.

The preview's informational, local draft form, and long-reading dialogs use
local-only state. Open the Dialogs preview with
`?dialog=basic#page=dialogs`, `?dialog=form#page=dialogs`, or
`?dialog=long#page=dialogs` for a first-frame preview; ordinary triggers remain
closed by default.
