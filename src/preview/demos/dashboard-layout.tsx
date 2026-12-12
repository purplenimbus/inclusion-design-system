import { useRef, useState, type RefObject } from 'react';
import {
  ArrowRight,
  CalendarDays,
  HeartHandshake,
  Home,
  MessageCircle,
  MoreHorizontal,
  Settings2,
  UsersRound,
} from 'lucide-react';
import { DashboardLayout } from '../../components/dashboard-layout';
import { Button } from '../../components/ui/button';
import { Breadcrumbs } from '../../components/ui/breadcrumbs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import { PageHeader } from '../../components/ui/page-header';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../components/ui/menus';
import type { MenuNavigationItemData } from '../../components/ui/menu-navigation';

const destinations = [
  { id: 'dashboard', label: 'Dashboard', icon: <Home className="size-4" />, description: 'A calm place to get your bearings.' },
  { id: 'gatherings', label: 'Gatherings', icon: <CalendarDays className="size-4" />, description: 'Your gatherings will have room to grow here.' },
  { id: 'community', label: 'Community', icon: <UsersRound className="size-4" />, description: 'A welcoming space for the people around your venue.' },
  { id: 'messages', label: 'Messages', icon: <MessageCircle className="size-4" />, description: 'Conversations can begin here when you are ready.' },
];

const navigationItems: MenuNavigationItemData[] = destinations.map(({ id, label, icon }) => ({ id, label, icon }));

export default function DashboardLayoutDemo() {
  const [active, setActive] = useState('dashboard');
  const [feedback, setFeedback] = useState('');
  const [dialog, setDialog] = useState<'profile' | 'preferences' | null>(null);
  const accountTriggerRef = useRef<HTMLButtonElement>(null);
  const activePage = destinations.find((item) => item.id === active) ?? destinations[0];

  return (
    <div id="dashboard-preview" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">Local-only example · fictional venue and account</p>
        <Button
          variant="subtle"
          trailingIcon={<ArrowRight aria-hidden="true" className="size-4" />}
          onClick={() => setFeedback('Your welcome guide is ready to explore whenever you are.')}
        >
          A gentle guide
        </Button>
      </div>
      <DashboardLayout
        className="h-160 min-h-128 md:h-160 md:min-h-0"
        brand={({ compact, mobile }) => <Brand compact={compact && !mobile} />}
        account={({ compact, mobile }) => (
          <AccountMenu compact={compact && !mobile} onChoose={setDialog} triggerRef={accountTriggerRef} />
        )}
        navigationItems={navigationItems}
        activeNavigation={active}
        onNavigationChange={(value) => {
          setActive(value);
          setFeedback(`${destinations.find((item) => item.id === value)?.label ?? 'Dashboard'} selected. This is a local preview.`);
        }}
        header={(
          <PageHeader
            title={activePage.label}
            headingLevel={2}
            description={activePage.description}
            breadcrumbs={<Breadcrumbs items={[{ label: 'Home', href: '#page=dashboard-layout' }, { label: activePage.label }]} />}
            actions={(
              <Button
                variant="subtle"
                leadingIcon={<HeartHandshake aria-hidden="true" className="size-4" />}
                onClick={() => setFeedback('We’ll keep this space simple and welcoming.')}
              >
                Your space
              </Button>
            )}
          />
        )}
        contentLabel={`${activePage.label} preview`}
      >
        <div data-testid="dashboard-empty-state" className="flex min-h-96 flex-col items-center justify-center px-2 py-12 text-center">
          <div aria-hidden="true" className="mb-6 flex size-16 items-center justify-center rounded-full border border-border bg-card/70 text-primary shadow-sm">
            <HeartHandshake className="size-8" />
          </div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">A fresh beginning</p>
          <h3 className="max-w-xl text-2xl font-medium leading-tight tracking-tight text-foreground sm:text-3xl">
            Your space is ready to take shape.
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            There’s nothing you need to manage yet. When you’re ready, start with one small gathering or simply take a look around.
          </p>
          <p data-testid="dashboard-feedback" role="status" aria-live="polite" className="mt-6 min-h-6 text-sm text-muted-foreground">
            {feedback}
          </p>
        </div>
      </DashboardLayout>
      <Dialog open={dialog !== null} onOpenChange={(open) => { if (!open) setDialog(null); }}>
        <DialogContent
          size="sm"
          data-testid="dashboard-account-dialog"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            accountTriggerRef.current?.focus();
          }}
        >
          <DialogHeader>
            <DialogTitle>{dialog === 'preferences' ? 'Preferences' : 'Profile'}</DialogTitle>
            <DialogDescription>
              This is a local preview panel. No account information is connected or changed.
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-xl border border-border bg-card/60 p-4">
            <p className="font-medium">Morgan Lee</p>
            <p className="mt-1 text-sm text-muted-foreground">Sample venue host · Common Ground Studio</p>
            {dialog === 'preferences' ? (
              <p className="mt-3 text-sm text-muted-foreground">A real account could keep communication and accessibility preferences here.</p>
            ) : null}
          </div>
          <DialogFooter>
            <Button variant="subtle" onClick={() => setDialog(null)}>Close preview</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Brand({ compact }: { compact: boolean }) {
  return (
    <div className={compact ? 'flex items-center justify-center' : 'flex min-w-0 items-center gap-3'}>
      <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <HeartHandshake className="size-5" />
      </span>
      {!compact ? (
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-foreground">Common Ground</span>
          <span className="block truncate text-xs text-muted-foreground">Venue toolkit</span>
        </span>
      ) : null}
    </div>
  );
}

function AccountMenu({
  compact,
  onChoose,
  triggerRef,
}: {
  compact: boolean;
  onChoose: (choice: 'profile' | 'preferences') => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
}) {
  const avatar = (
    <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-sm font-semibold text-foreground">
      ML
    </span>
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {compact ? (
          <Button
            variant="ghost"
            iconOnly
            ref={triggerRef}
            aria-label="Account menu for Morgan Lee"
            data-testid="dashboard-account-trigger"
            className="mx-auto flex size-10 items-center justify-center rounded-full p-0"
          >
            {avatar}
          </Button>
        ) : (
          <Button
            ref={triggerRef}
            variant="ghost"
            aria-label="Account menu for Morgan Lee"
            data-testid="dashboard-account-trigger"
            className="flex w-full items-center justify-start gap-3 rounded-xl px-2 py-2 text-left"
          >
            {avatar}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">Morgan Lee</span>
                <span className="block truncate text-xs text-muted-foreground">Sample host</span>
              </span>
              <MoreHorizontal aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" side="top" className="w-56">
        <DropdownMenuLabel>Sample account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem leadingIcon={<UsersRound className="size-4" />} onSelect={() => onChoose('profile')}>Profile</DropdownMenuItem>
        <DropdownMenuItem leadingIcon={<Settings2 className="size-4" />} onSelect={() => onChoose('preferences')}>Preferences</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
