# Card build contract

## Provenance

Card and ImageCard are user-requested derived web components, not extracted
patterns from the selected InclusionWorks mockup. They use the existing Inclusion
surface, border, type, radius, and spacing tokens and do not add design tokens.

## Public API

Import from `@purplenimbus/inclusion-design-system/components/ui/card`.

- `Card` renders a noninteractive semantic `article` and forwards article
  attributes and an `HTMLElement` ref.
- `CardHeader`, `CardContent`, and `CardFooter` are layout wrappers forwarding
  native div attributes and refs. `CardTitle` renders an h3 and
  `CardDescription` a paragraph; each forwards its native attributes and ref.
- `ImageCard` renders an article and requires `src` and `alt`. It accepts
  `orientation="landscape" | "portrait"` (default `landscape`),
  `imageClassName`, `contentClassName`, native article attributes, and an
  `HTMLElement` ref. Its image media ratio is 16:9 for landscape and 3:4 for
  portrait. Images use `object-fit: cover` without distortion.

## Example

```tsx
import { Button } from "@purplenimbus/inclusion-design-system/components/ui/button";
import {
  Card, CardDescription, CardFooter, CardHeader, CardTitle, ImageCard,
} from "@purplenimbus/inclusion-design-system/components/ui/card";

<Card aria-labelledby="note-title">
  <CardHeader>
    <CardTitle id="note-title">A note for new neighbors</CardTitle>
    <CardDescription>There is room for everyone to join in.</CardDescription>
  </CardHeader>
  <CardFooter>
    <Button onClick={showLocalDetails}>Read the note</Button>
  </CardFooter>
</Card>

<ImageCard
  src="/community-room.jpg"
  alt="A softly lit room set up for a small gathering"
  orientation="portrait"
>
  <CardTitle>A place to meet</CardTitle>
</ImageCard>
```

## Semantics and composition

Cards remain noninteractive articles. Use package Buttons as separately
focusable actions and keep links, buttons, and other interactive elements
separate—do not make an entire card a fake button or nest interactive controls.
Use descriptive alt text for informative images; use `alt=""` only when the
image is purely decorative. Media is fluid and crops to the selected ratio, so
the original photo is not stretched. The portrait ratio remains responsive
within the card width.

The living guide uses local illustrative photos. They are not claims about real
venues, and the components do not fetch images or add a domain model.

In the Cards preview, sample-note and gathering-detail actions reveal local text.
The save toggle is temporary preview state (`aria-pressed`) and does not persist
across reloads; image-card actions report local sample feedback rather than
claiming navigation or a booking.
