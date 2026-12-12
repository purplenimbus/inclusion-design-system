import { useState, type FormEvent } from 'react';
import { Button } from '../../components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';

type DemoDialog = 'basic' | 'form' | 'long' | null;

function readPreviewDialog(): DemoDialog {
  const requested = new URLSearchParams(window.location.search).get('dialog');
  return requested === 'basic' || requested === 'form' || requested === 'long' ? requested : null;
}

const longSections = [
  'A good gathering has room for quiet arrivals, friendly conversation, and the choice to take part at your own pace.',
  'Hosts can make a place feel welcoming with clear directions, thoughtful access notes, and a little time to settle in.',
  'Shared spaces work best when people can find the information they need without having to ask in front of a group.',
  'A small table, a comfortable chair, and an open invitation can help a new neighbor feel at home.',
  'People bring different routines and needs. A considerate space makes its expectations clear and leaves room for flexibility.',
  'Community is built through small moments of care: greeting someone, sharing what you know, and listening with patience.',
];

export default function DialogsDemo() {
  const [basicOpen, setBasicOpen] = useState(() => readPreviewDialog() === 'basic');
  const [formOpen, setFormOpen] = useState(() => readPreviewDialog() === 'form');
  const [longOpen, setLongOpen] = useState(() => readPreviewDialog() === 'long');
  const [savedName, setSavedName] = useState('A welcoming circle');
  const [draftName, setDraftName] = useState('A welcoming circle');
  const [formMessage, setFormMessage] = useState('The saved sample is “A welcoming circle”.');
  const setFormDialogOpen = (nextOpen: boolean) => {
    if (nextOpen) setDraftName(savedName);
    setFormOpen(nextOpen);
  };

  const saveDraft = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextName = draftName.trim();
    if (!nextName) return;
    setSavedName(nextName);
    setFormMessage(`Saved locally as “${nextName}”.`);
    setFormOpen(false);
  };

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Modal dialog foundations</h2>
          <p className="text-sm text-muted-foreground">
            Small, medium, and large modal examples with clear titles, descriptions, and familiar actions.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Dialog open={basicOpen} onOpenChange={setBasicOpen}>
            <DialogTrigger asChild>
              <Button variant="glass">Open an information dialog</Button>
            </DialogTrigger>
            <DialogContent size="sm">
              <DialogHeader>
                <DialogTitle>A place to gather</DialogTitle>
                <DialogDescription>
                  A small, welcoming moment can make it easier for everyone to feel part of the community.
                </DialogDescription>
              </DialogHeader>
              <p className="text-sm leading-relaxed">
                Dialogs keep a focused message and its next step together. Press Escape or choose close to return to the page.
              </p>
              <DialogFooter>
                <DialogClose asChild><Button variant="primary">That sounds good</Button></DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={formOpen} onOpenChange={setFormDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="glass">Edit a local sample</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit a sample gathering</DialogTitle>
                <DialogDescription>
                  Change the local title, then save or cancel. Reopening starts from the last saved sample.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={saveDraft} className="space-y-5">
                <Input
                  label="Gathering title"
                  value={draftName}
                  onChange={(event) => setDraftName(event.currentTarget.value)}
                  required
                />
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="subtle" type="button">Cancel</Button>
                  </DialogClose>
                  <Button type="submit">Save sample</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={longOpen} onOpenChange={setLongOpen}>
            <DialogTrigger asChild>
              <Button variant="glass">Open a longer dialog</Button>
            </DialogTrigger>
            <DialogContent size="lg">
              <DialogHeader>
                <DialogTitle>Making room for neighbors</DialogTitle>
                <DialogDescription>
                  A longer reading surface stays within the viewport and scrolls inside the dialog.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 text-sm leading-relaxed">
                {longSections.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <DialogFooter>
                <DialogClose asChild><Button variant="subtle">Close reading</Button></DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        <p role="status" className="text-sm text-muted-foreground">{formMessage}</p>
        <p className="text-xs text-muted-foreground">
          All content is local preview state. No gathering is created or changed outside this page.
        </p>
      </section>
      <p className="text-xs text-muted-foreground">
        For a first-frame preview, add <code>?dialog=basic</code>, <code>?dialog=form</code>, or <code>?dialog=long</code> while viewing this page.
      </p>
    </div>
  );
}
