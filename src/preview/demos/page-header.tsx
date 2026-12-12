import { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, Check, Share2 } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Breadcrumbs } from '../../components/ui/breadcrumbs';
import { PageHeader } from '../../components/ui/page-header';

export default function PageHeaderDemo() {
  const [saved, setSaved] = useState(false);
  const [shareDetailsOpen, setShareDetailsOpen] = useState(false);
  const [showSamples, setShowSamples] = useState(false);
  const [destination, setDestination] = useState('');

  useEffect(() => {
    const syncDestination = () => {
      setDestination(new URLSearchParams(window.location.hash.slice(1)).get('destination') ?? '');
    };
    syncDestination();
    window.addEventListener('hashchange', syncDestination);
    return () => window.removeEventListener('hashchange', syncDestination);
  }, []);

  return (
    <div className="space-y-8">
      <section className="space-y-5 rounded-2xl border bg-card/40 p-4 sm:p-6">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Full page heading</p>
        <PageHeader
          headingLevel={2}
          breadcrumbs={(
            <Breadcrumbs
              label="Gathering page location"
              items={[
                { label: 'Gatherings', href: '#page=page-header&destination=all-gatherings' },
                { label: 'Seasonal workshops', href: '#page=page-header&destination=seasonal-workshops' },
                { label: 'A welcoming afternoon of shared planting and stories' },
              ]}
            />
          )}
          title="A welcoming afternoon of shared planting and stories"
          description="Bring a small idea, a bit of curiosity, or simply yourself. We will make space for different ways of joining in."
          meta={(
            <>
              <Badge>Gathering</Badge>
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarDays aria-hidden="true" className="size-4" />
                Saturday · 10:30 a.m.
              </span>
            </>
          )}
          actions={(
            <>
              <Button
                variant="subtle"
                leadingIcon={<Share2 className="size-4" />}
                onClick={() => setShareDetailsOpen((open) => !open)}
                data-testid="button-page-header-share"
              >
                {shareDetailsOpen ? 'Hide local share details' : 'Show local share details'}
              </Button>
              <Button
                leadingIcon={saved ? <Check className="size-4" /> : undefined}
                onClick={() => setSaved((value) => !value)}
                data-testid="button-page-header-save"
              >
                {saved ? 'Remove local mark' : 'Mark in this preview'}
              </Button>
            </>
          )}
          data-testid="header-page-gathering"
        />
        <p role="status" aria-live="polite" className="text-sm text-muted-foreground" data-testid="status-page-header-actions">
          {destination
            ? `Local preview destination: ${destination === 'all-gatherings' ? 'Gatherings' : 'Seasonal workshops'}.`
            : saved
              ? 'This gathering is marked in the local preview only. No place has been reserved.'
              : 'Actions change this preview only; nothing is sent or reserved.'}
        </p>
        {shareDetailsOpen ? (
          <div role="status" className="rounded-lg border bg-card/60 p-4 text-sm" data-testid="panel-page-header-share-details">
            <p className="font-medium">Local share preview</p>
            <p className="mt-1 text-muted-foreground">A welcoming afternoon of shared planting and stories · Saturday at 10:30 a.m.</p>
            <p className="mt-2 break-all font-mono text-xs text-muted-foreground">inclusion.example/gatherings/shared-planting</p>
            <p className="mt-2 text-xs text-muted-foreground">This is sample text only; no link was copied or shared.</p>
          </div>
        ) : null}
      </section>

      <section className="space-y-5 rounded-2xl border bg-card/40 p-4 sm:p-6">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">A compact title with secondary action</p>
          <p className="text-sm leading-relaxed text-muted-foreground">Optional description, metadata, and breadcrumbs can be left out. Actions remain consumer-owned controls.</p>
        </div>
        <PageHeader
          headingLevel={2}
          title="Gatherings that feel like yours"
          actions={(
            <>
              <Button variant="ghost" disabled={!saved} onClick={() => setSaved(false)} data-testid="button-page-header-clear">
                Clear local mark
              </Button>
              <Button trailingIcon={<ArrowRight className="size-4" />} onClick={() => setShowSamples((visible) => !visible)} data-testid="button-page-header-browse">
                {showSamples ? 'Hide sample gatherings' : 'Show sample gatherings'}
              </Button>
            </>
          )}
        />
        {showSamples ? (
          <ul className="grid min-w-0 gap-3 sm:grid-cols-2" data-testid="list-page-header-samples">
            <li className="min-w-0 rounded-lg border bg-card/60 p-3 text-sm">Shared garden morning <span className="block text-muted-foreground">A gentle start with neighbors</span></li>
            <li className="min-w-0 rounded-lg border bg-card/60 p-3 text-sm">Quiet conversation circle <span className="block text-muted-foreground">A calm space to meet</span></li>
          </ul>
        ) : null}
      </section>

      <section className="space-y-2 rounded-xl border border-primary/40 bg-primary/5 p-4">
        <h3 className="font-semibold">A narrow layout, by design</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          On a small screen, long headings wrap and actions flow onto their own rows rather than crowding the page title.
        </p>
      </section>
      <p className="text-xs leading-relaxed text-muted-foreground">
        The preview browser already provides an h1, so these compositions use heading level 2. Actions provide persistent local feedback only.
      </p>
    </div>
  );
}
