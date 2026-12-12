import { useState } from 'react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ImageCard,
} from '../../components/ui/card';

const base = import.meta.env.BASE_URL;

export default function CardsDemo() {
  const [showNote, setShowNote] = useState(false);
  const [isSavedForPreview, setIsSavedForPreview] = useState(false);
  const [showGatheringDetails, setShowGatheringDetails] = useState(false);
  const [message, setMessage] = useState('Image-card actions are local sample feedback only.');
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">Composed information cards</h2>
          <p className="text-sm text-muted-foreground">Semantic, noninteractive article surfaces with separate package Buttons for actions.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <Card aria-labelledby="welcome-card-title">
            <CardHeader>
              <Badge>Community note</Badge>
              <CardTitle id="welcome-card-title">There is room at the table</CardTitle>
              <CardDescription>A simple invitation to arrive as you are, meet a neighbor, and take part in the conversation.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">Card sections can be composed to make a clear hierarchy without turning the whole surface into a fake link.</p>
              {showNote ? (
                <p role="status" aria-live="polite" className="mt-4 rounded-2xl border bg-card/40 p-4 text-sm leading-relaxed">
                  When you arrive, there will be a place for you to listen, share a thought, or simply enjoy the company.
                </p>
              ) : null}
            </CardContent>
            <CardFooter>
              <Button aria-expanded={showNote} onClick={() => setShowNote((value) => !value)}>
                {showNote ? 'Hide sample note' : 'Show sample note'}
              </Button>
              <Button
                variant="subtle"
                aria-pressed={isSavedForPreview}
                onClick={() => setIsSavedForPreview((value) => !value)}
              >
                {isSavedForPreview ? 'Saved for this preview' : 'Save for this preview'}
              </Button>
            </CardFooter>
            <p className="px-5 pb-5 text-xs text-muted-foreground">Saved state is temporary and will not persist after reloading this preview.</p>
          </Card>
          <Card className="flex flex-col" aria-labelledby="gathering-card-title">
            <CardHeader>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">A small gathering</p>
              <CardTitle id="gathering-card-title">A shared afternoon</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <CardDescription>Bring a story, a question, or just yourself. The content stays comfortable to read at narrow widths.</CardDescription>
              {showGatheringDetails ? (
                <p role="status" aria-live="polite" className="mt-4 rounded-2xl border bg-card/40 p-4 text-sm leading-relaxed">
                  This sample gathering leaves space for conversation, a shared snack, and a quiet corner for anyone who needs a pause.
                </p>
              ) : null}
            </CardContent>
            <CardFooter className="border-t pt-4">
              <Button variant="glass" aria-expanded={showGatheringDetails} onClick={() => setShowGatheringDetails((value) => !value)}>
                {showGatheringDetails ? 'Hide sample details' : 'Show sample details'}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">Image cards</h2>
          <p className="text-sm text-muted-foreground">Local illustrative photos, not representations of specific venues. Landscape and portrait images keep their own crop proportions.</p>
        </div>
        <div className="grid items-start gap-5 md:grid-cols-2">
          <ImageCard
            src={`${base}card-theater.jpg`}
            alt="A welcoming theater room with rows of seats and a stage"
            orientation="landscape"
            aria-labelledby="landscape-image-card-title"
          >
            <Badge>Landscape</Badge>
            <CardTitle id="landscape-image-card-title">Gather around a shared story</CardTitle>
            <CardDescription>A wide crop gives the room context while preserving the natural proportions of the photograph.</CardDescription>
            <Button onClick={() => setMessage('The landscape image card action works locally.')}>Explore this idea</Button>
          </ImageCard>
          <ImageCard
            src={`${base}card-gallery.jpg`}
            alt="A community gallery space with artwork arranged along the walls"
            orientation="portrait"
            className="md:max-w-sm"
            aria-labelledby="portrait-image-card-title"
          >
            <Badge>Portrait</Badge>
            <CardTitle id="portrait-image-card-title">Make space for many voices</CardTitle>
            <CardDescription>A taller image can lead a more intimate, editorial card composition.</CardDescription>
            <Button variant="glass" onClick={() => setMessage('The portrait image card action works locally.')}>See the sample</Button>
          </ImageCard>
        </div>
      </section>

      <p role="status" aria-live="polite" className="rounded-2xl border bg-card/40 p-4 text-sm text-muted-foreground">{message}</p>
    </div>
  );
}
