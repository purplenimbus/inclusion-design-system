# CardCarousel build contract

## Provenance

CardCarousel is a user-requested derived extension, not an extracted source
pattern. It composes the package's native Button with Inclusion card surfaces
and does not add dependencies, tokens, or backend behavior.

## Public API

Import `CardCarousel` and `CardCarouselItem` from
`@purplenimbus/inclusion-design-system/components/ui/card-carousel`.

```ts
interface CardCarouselItem {
  /** Unique and stable within this item collection. */
  id: string;
  label: string;
  content: ReactNode;
}
```

`CardCarousel` requires `items` and an accessible `label`. It optionally accepts
`emptyMessage` and `className`. The consumer chooses an image-slide's
`landscape` or `portrait` media ratio through `ImageCard`'s `orientation`
property.

## Behavior and accessibility

- Exactly one slide is rendered at a time. Inactive content is not mounted,
  focusable, or exposed to assistive technology.
- The component renders a named carousel region and a slide group whose
  accessible label includes its position and item label.
- Previous/next controls are package Buttons and stop at the ends (no
  wraparound); each is disabled when no further item exists in that direction.
- A live current-position indicator reports `N of total`, or `0 of 0` when
  empty. Every current item has a separately named position Button; the active
  position is marked with `aria-current="step"`.
- The region supports Left/Right to move one position and Home/End to select
  the first/last item. Keyboard handling does not intercept native text-entry
  fields or nested card actions. The previous/next and position controls
  support those same keys while focused.
- A horizontal-dominant touch swipe of at least 48px moves one position.
  Vertical- and non-horizontal-dominant scrolling, multi-touch gestures,
  cancellations, and gestures beginning in inputs, editable content, links, or
  buttons do not change slides. The component does not prevent native scrolling.
  There is no autoplay or animated transition, so reduced-motion preferences
  are honored without additional motion styles.
- Empty lists show the supplied empty message and a `0 of 0` position. A
  single item has both navigation buttons disabled. When a list shrinks, the
  active position is safely clamped to the last available slide; empty/replaced
  lists never yield invalid or undefined indexes.

## Example

```tsx
import { CardCarousel, type CardCarouselItem } from
  "@purplenimbus/inclusion-design-system/components/ui/card-carousel";
import { ImageCard } from
  "@purplenimbus/inclusion-design-system/components/ui/card";

const items: CardCarouselItem[] = [
  {
    id: "room",
    label: "A room for neighbors",
    content: (
      <ImageCard src="/room.jpg" alt="A welcoming room arranged for neighbors" orientation="landscape">
        <h3>A room for neighbors</h3>
      </ImageCard>
    ),
  },
];

<CardCarousel label="Community spaces" items={items} />;
```

The component owns only its current position. Item data and card actions remain
consumer-owned; preview controls use local sample state.
