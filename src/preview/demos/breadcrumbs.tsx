import { useEffect, useState } from 'react';
import { Home, UsersRound } from 'lucide-react';
import { Breadcrumbs, type BreadcrumbItem } from '../../components/ui/breadcrumbs';

const destinations: Record<string, string> = {
  'community-home': 'Community home',
  gatherings: 'Gatherings',
  'garden-morning': 'Shared garden morning',
  'all-gatherings': 'All gatherings',
};

function readDestination() {
  return new URLSearchParams(window.location.hash.slice(1)).get('destination') ?? '';
}

const gatheringTrail: BreadcrumbItem[] = [
  { label: 'Community home', href: '#page=breadcrumbs&destination=community-home', icon: <Home className="size-4" /> },
  { label: 'Gatherings', href: '#page=breadcrumbs&destination=gatherings', icon: <UsersRound className="size-4" /> },
  { label: 'Shared garden morning', href: '#page=breadcrumbs&destination=garden-morning' },
  { label: 'Getting ready for a relaxed garden morning together' },
];

export default function BreadcrumbsDemo() {
  const [destination, setDestination] = useState(readDestination);

  useEffect(() => {
    const syncDestination = () => setDestination(readDestination());
    window.addEventListener('hashchange', syncDestination);
    return () => window.removeEventListener('hashchange', syncDestination);
  }, []);

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold">A trail that leaves room to breathe</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Each ancestor is a normal link. The final location is readable as the current page, not another destination.
          </p>
        </div>
        <div className="max-w-2xl rounded-xl border bg-card/60 p-4 sm:p-5">
          <Breadcrumbs items={gatheringTrail} label="Gathering location" />
        </div>
        <p role="status" aria-live="polite" className="text-sm text-muted-foreground" data-testid="status-breadcrumbs-visit">
          {destination
            ? `Local preview destination: ${destinations[destination] ?? destination}.`
            : 'Choose a breadcrumb link to preview its local destination.'}
        </p>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold">A simpler return path</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Short trails work well when the destination is already easy to identify.
          </p>
        </div>
        <Breadcrumbs
          label="Community navigation"
          items={[
            { label: 'All gatherings', href: '#page=breadcrumbs&destination=all-gatherings', icon: <UsersRound className="size-4" /> },
            { label: 'Quiet conversation circle' },
          ]}
        />
      </section>

      <p className="text-xs leading-relaxed text-muted-foreground">
        Links preserve this preview page and update its local destination indicator. The component does not provide product routing or backend behavior.
      </p>
    </div>
  );
}
