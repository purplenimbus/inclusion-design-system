import { useMemo, useState } from 'react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  ImageCard,
} from '../../components/ui/card';
import { CardCarousel, type CardCarouselItem } from '../../components/ui/card-carousel';

const base = import.meta.env.BASE_URL;

export default function CardCarouselDemo() {
  const [empty, setEmpty] = useState(false);
  const [single, setSingle] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);

  const landscapeItems = useMemo<CardCarouselItem[]>(() => [
    {
      id: 'theater',
      label: 'Gather in a shared room',
      content: (
        <ImageCard src={`${base}card-theater.jpg`} alt="A welcoming theater room with rows of seats and a stage" orientation="landscape">
          <Badge>Shared stories</Badge>
          <CardTitle>Gather in a shared room</CardTitle>
          <CardDescription>A wide landscape image and a few lines of inviting, readable copy.</CardDescription>
        </ImageCard>
      ),
    },
    {
      id: 'gallery',
      label: 'Find inspiration together',
      content: (
        <ImageCard src={`${base}card-gallery.jpg`} alt="A community gallery space with artwork arranged along the walls" orientation="landscape">
          <Badge>Creative time</Badge>
          <CardTitle>Find inspiration together</CardTitle>
          <CardDescription>Each card stays independent, with only the active slide rendered and exposed.</CardDescription>
        </ImageCard>
      ),
    },
    {
      id: 'listening',
      label: 'Make space to listen',
      content: (
        <ImageCard src={`${base}card-listening.jpg`} alt="A quiet listening room arranged for a small group" orientation="landscape">
          <Badge>Room to listen</Badge>
          <CardTitle>Make space to listen</CardTitle>
          <CardDescription>These illustrative local photos do not claim to show actual venues.</CardDescription>
        </ImageCard>
      ),
    },
  ], []);

  const portraitItems = useMemo<CardCarouselItem[]>(() => landscapeItems.map((item) => {
    if (item.id === 'theater') {
      return {
        ...item,
        content: (
          <ImageCard src={`${base}card-theater.jpg`} alt="A welcoming theater room with rows of seats and a stage" orientation="portrait" className="mx-auto max-w-sm">
            <Badge>Portrait crop</Badge>
            <CardTitle>Gather in a shared room</CardTitle>
            <CardDescription>The taller crop brings a quieter, more personal focus to the same sample image.</CardDescription>
          </ImageCard>
        ),
      };
    }
    if (item.id === 'gallery') {
      return {
        ...item,
        content: (
          <ImageCard src={`${base}card-gallery.jpg`} alt="A community gallery space with artwork arranged along the walls" orientation="portrait" className="mx-auto max-w-sm">
            <Badge>Creative time</Badge>
            <CardTitle>Find inspiration together</CardTitle>
            <CardDescription>Portrait and landscape slides share the exact same navigation behavior.</CardDescription>
          </ImageCard>
        ),
      };
    }
    return {
      ...item,
      content: (
        <ImageCard src={`${base}card-listening.jpg`} alt="A quiet listening room arranged for a small group" orientation="portrait" className="mx-auto max-w-sm">
          <Badge>Room to listen</Badge>
          <CardTitle>Make space to listen</CardTitle>
          <CardDescription>Touch-swipe, the arrow keys, or the controls to move between slides.</CardDescription>
        </ImageCard>
      ),
    };
  }), [landscapeItems]);

  const visibleItems = empty ? [] : single ? landscapeItems.slice(0, 1) : landscapeItems.slice(0, visibleCount);
  const handleVisibleCount = () => setVisibleCount((current) => (current === 2 ? 3 : 2));

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">Landscape image-card carousel</h2>
          <p className="text-sm text-muted-foreground">Exactly one slide is rendered at a time. Previous/next stop at the first and last cards; dots select a position directly.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="glass" aria-pressed={single} onClick={() => { setSingle((value) => !value); setEmpty(false); }}>
            {single ? 'Show multiple cards' : 'Show one card'}
          </Button>
          <Button variant="glass" aria-pressed={empty} onClick={() => { setEmpty((value) => !value); setSingle(false); }}>
            {empty ? 'Show sample cards' : 'Show empty state'}
          </Button>
          <Button variant="glass" onClick={handleVisibleCount} disabled={empty || single}>Change item count</Button>
        </div>
        <CardCarousel
          label="Community spaces, landscape cards"
          items={visibleItems}
          emptyMessage="No sample cards are available. Show the sample cards to continue."
        />
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">Portrait image-card carousel</h2>
          <p className="text-sm text-muted-foreground">The same single-slide navigation supports a taller portrait image crop.</p>
        </div>
        <CardCarousel label="Community spaces, portrait cards" items={portraitItems} />
      </section>

      <Card className="bg-card/40">
        <CardHeader>
          <CardTitle>Keyboard and touch</CardTitle>
          <CardDescription>Focus the carousel region, then use Left/Right or Home/End. Navigation controls also accept those keys. Inputs and nested card actions are not intercepted. On touch screens, swipe horizontally to move between cards.</CardDescription>
        </CardHeader>
      </Card>
      <p className="text-xs text-muted-foreground">There is no autoplay or wraparound. Motion is limited to native interaction; reduced-motion preferences require no special animation override.</p>
    </div>
  );
}
