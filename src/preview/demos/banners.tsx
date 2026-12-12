import { useState } from 'react';
import { Bell, CalendarDays, HeartHandshake, Info, RotateCcw, Sparkles } from 'lucide-react';
import { Banner } from '../../components/ui/banner';
import { Button } from '../../components/ui/button';

export default function BannersDemo() {
  const [visible, setVisible] = useState<Record<string, boolean>>({
    smallDismiss: true,
    largeDismiss: true,
    primary: true,
    dual: true,
  });
  const [feedback, setFeedback] = useState('Choose a banner action to see local feedback.');
  const dismiss = (key: string) => {
    setVisible((current) => ({ ...current, [key]: false }));
    setFeedback('A sample banner was dismissed locally. Restore the examples below to show it again.');
  };
  const restore = () => {
    setVisible({ smallDismiss: true, largeDismiss: true, primary: true, dual: true });
    setFeedback('All dismissible banner examples have been restored.');
  };

  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Small banners</h2>
          <p className="text-sm text-muted-foreground">Compact information can be plain or icon-led, with optional dismissal and actions.</p>
        </div>
        <div className="space-y-3">
          <Banner title="A welcoming note · plain small banner">
            Share space, offer a little context, and help every neighbor feel included.
          </Banner>
          {visible.smallDismiss ? (
            <Banner
              title="A new gathering is on the calendar"
              leadingIcon={<CalendarDays className="size-5" />}
              onDismiss={() => dismiss('smallDismiss')}
              primaryAction={<Button size="default" onClick={() => setFeedback('Primary sample action callback ran locally; no gathering details were opened.')}>Primary sample action</Button>}
            >
              This icon-led banner can be dismissed. Its primary sample action only reports local callback feedback.
            </Banner>
          ) : null}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Large banners</h2>
          <p className="text-sm text-muted-foreground">Roomier surfaces keep longer messages readable; actions wrap naturally on narrow screens.</p>
        </div>
        <div className="space-y-3">
          <Banner
            size="lg"
            title="Make room for everyone"
            leadingIcon={<HeartHandshake className="size-6" />}
          >
            A little clarity makes a shared place easier to join. Let people know what to expect, and invite them to take part in their own way.
          </Banner>
          <Banner size="lg" title="A roomy plain banner">
            This large message has no leading icon or action, showing how longer information reads on its own.
          </Banner>
          {visible.largeDismiss ? (
            <Banner
              size="lg"
              title="Gatherings are better when everyone can join"
              leadingIcon={<Sparkles className="size-6" />}
              onDismiss={() => dismiss('largeDismiss')}
              secondaryAction={<Button variant="glass" onClick={() => setFeedback('Secondary sample action callback ran locally; no external action was taken.')}>Secondary sample action</Button>}
            >
              A dismissible, icon-led large banner with a secondary sample action. It only reports local callback feedback.
            </Banner>
          ) : null}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">CTA combinations and status</h2>
          <p className="text-sm text-muted-foreground">Primary and secondary package Buttons remain separate, focusable actions; both update local sample feedback.</p>
        </div>
        <div className="space-y-3">
          {visible.primary ? (
            <Banner
              title="A simple action"
              leadingIcon={<Info className="size-5" />}
              primaryAction={<Button onClick={() => setFeedback('Primary sample action callback ran locally; no external action was taken.')}>Primary sample action</Button>}
            >
              Small icon banner with one primary CTA and no close control.
            </Banner>
          ) : null}
          {visible.dual ? (
            <Banner
              size="lg"
              title="Find a comfortable way to take part"
              leadingIcon={<Bell className="size-6" />}
              onDismiss={() => dismiss('dual')}
              primaryAction={<Button onClick={() => setFeedback('Primary sample action callback ran locally; no external action was taken.')}>Primary sample action</Button>}
              secondaryAction={<Button variant="subtle" onClick={() => setFeedback('Secondary sample action callback ran locally; no preference was changed.')}>Secondary sample action</Button>}
            >
              Large icon banner with dismissal and primary plus secondary sample actions. Both buttons only report local callback feedback.
            </Banner>
          ) : null}
          <Banner
            title="Announcement role guidance"
            role="status"
            leadingIcon={<Info className="size-5" />}
          >
            Ordinary information uses a polite status announcement. Reserve the alert role for genuinely urgent information.
          </Banner>
        </div>
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border bg-card/40 p-4">
          <Button variant="subtle" onClick={restore}><RotateCcw aria-hidden="true" className="size-4" /> Restore dismissed banners</Button>
          <p role="status" className="min-w-0 text-sm text-muted-foreground">{feedback}</p>
        </div>
      </section>
      <p className="text-xs text-muted-foreground">Banners are reusable message surfaces. Dismissal and CTA callbacks in this style guide are local-only; no external navigation, saved preference, or service is implied.</p>
    </div>
  );
}
