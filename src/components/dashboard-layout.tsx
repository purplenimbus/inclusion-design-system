import { Menu } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import {
  MenuNavigation,
  type MenuNavigationItemData,
  type MenuNavigationSectionProps,
} from './ui/menu-navigation';
import { cn } from '../lib/utils';

export interface DashboardLayoutProps {
  /** Consumer-owned identity area shown above the primary destinations. */
  brand: ReactNode | ((context: DashboardLayoutSlotContext) => ReactNode);
  /** Consumer-owned account or footer controls, pinned to the sidebar bottom. */
  account: ReactNode | ((context: DashboardLayoutSlotContext) => ReactNode);
  navigationLabel?: string;
  navigationItems: MenuNavigationItemData[];
  navigationSections?: MenuNavigationSectionProps[];
  activeNavigation: string;
  onNavigationChange: (value: string) => void;
  /** PageHeader or another consumer-owned header; the shell adds no main landmark. */
  header: ReactNode;
  /** Content is deliberately a slot: empty states and real product views remain consumer-owned. */
  children: ReactNode;
  contentLabel?: string;
  /** Controlled desktop compact state. Pair with onCompactChange. */
  compact?: boolean;
  /** Initial compact state when compact is uncontrolled. */
  defaultCompact?: boolean;
  onCompactChange?: (compact: boolean) => void;
  className?: string;
}

export interface DashboardLayoutSlotContext {
  compact: boolean;
  mobile: boolean;
}

/**
 * Responsive application shell with MenuNavigation-owned compact behavior.
 * Desktop compact state may be controlled with compact/onCompactChange or
 * uncontrolled with defaultCompact. Mobile uses a dismissible Radix Dialog drawer.
 */
export function DashboardLayout({
  brand,
  account,
  navigationLabel = 'Primary navigation',
  navigationItems,
  navigationSections,
  activeNavigation,
  onNavigationChange,
  header,
  children,
  contentLabel = 'Dashboard content',
  compact,
  defaultCompact = false,
  onCompactChange,
  className,
}: DashboardLayoutProps) {
  const [internalCompact, setInternalCompact] = useState(defaultCompact);
  const [mobileCompact, setMobileCompact] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileOpenRef = useRef(mobileOpen);
  mobileOpenRef.current = mobileOpen;
  const desktopNavigationRef = useRef<HTMLElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const compactMode = compact !== undefined ? compact : internalCompact;

  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const focusDesktopNavigation = () => {
      desktopNavigationRef.current?.querySelector<HTMLButtonElement>(
        'button[aria-label="Collapse navigation"], button[aria-label="Expand navigation"]',
      )?.focus();
    };
    const updateViewport = () => {
      if (query.matches) {
        if (mobileOpenRef.current) {
          setMobileOpen(false);
        } else if (document.activeElement === mobileTriggerRef.current) {
          focusDesktopNavigation();
        }
      } else if (desktopNavigationRef.current?.contains(document.activeElement)) {
        mobileTriggerRef.current?.focus();
      }
    };
    updateViewport();
    query.addEventListener('change', updateViewport);
    return () => query.removeEventListener('change', updateViewport);
  }, []);

  const changeCompact = (next: boolean) => {
    onCompactChange?.(next);
    if (compact === undefined) setInternalCompact(next);
  };

  const navigation = (isMobile = false) => (
    <MenuNavigation
      label={navigationLabel}
      items={navigationItems}
      sections={navigationSections}
      value={activeNavigation}
      onValueChange={(value) => {
        onNavigationChange(value);
        if (isMobile) setMobileOpen(false);
      }}
      compact={isMobile ? mobileCompact : compactMode}
      onCompactChange={isMobile ? setMobileCompact : changeCompact}
      className="w-full rounded-none border-0 bg-transparent p-0"
    />
  );

  const renderSlot = (slot: ReactNode | ((context: DashboardLayoutSlotContext) => ReactNode), isMobile: boolean) =>
    typeof slot === 'function'
      ? slot({ compact: isMobile ? mobileCompact : compactMode, mobile: isMobile })
      : slot;

  const sidebarContents = (isMobile = false) => (
    <div className="flex h-full min-h-0 flex-col">
      <div className={cn('shrink-0 px-3 pb-3', isMobile ? 'pt-12' : 'pt-4')}>{renderSlot(brand, isMobile)}</div>
      <div className="min-h-0 flex-1 overflow-y-auto px-2 py-2">{navigation(isMobile)}</div>
      <div className="shrink-0 border-t border-border/70 p-3">{renderSlot(account, isMobile)}</div>
    </div>
  );

  return (
    <div
      data-testid="dashboard-layout-shell"
      className={cn('flex min-h-dvh w-full flex-col bg-background md:h-dvh md:min-h-0 md:flex-row md:overflow-hidden', className)}
    >
      <aside
        ref={desktopNavigationRef}
        aria-label="Dashboard sidebar"
        data-dashboard-desktop-nav
        className={cn(
          'hidden h-full shrink-0 border-r border-border/70 bg-card/40 md:block',
          compactMode ? 'w-20' : 'w-72',
        )}
      >
        {sidebarContents()}
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col md:overflow-y-auto">
        <div className="flex min-w-0 items-start gap-3 px-4 pt-4 md:hidden">
          <Button
            ref={mobileTriggerRef}
            variant="subtle"
            iconOnly
            aria-label="Open navigation"
            data-testid="dashboard-mobile-open"
            onClick={() => setMobileOpen(true)}
          >
            <Menu aria-hidden="true" className="size-5" />
          </Button>
          <div className="min-w-0 flex-1">{renderSlot(brand, true)}</div>
        </div>
        <div className="min-w-0 px-4 py-5 sm:px-6 md:px-8 md:pt-8">{header}</div>
        <section
          aria-label={contentLabel}
          className="min-w-0 flex-1 px-4 pb-8 sm:px-6 md:px-8"
        >
          {children}
        </section>
      </div>

      <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
        <DialogContent
          size="sm"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (window.matchMedia('(min-width: 768px)').matches) {
              desktopNavigationRef.current?.querySelector<HTMLButtonElement>(
                'button[aria-label="Collapse navigation"], button[aria-label="Expand navigation"]',
              )?.focus();
            } else {
              mobileTriggerRef.current?.focus();
            }
          }}
          className="fixed left-0 top-0 h-dvh max-h-dvh w-64 max-w-full translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-none p-0 sm:p-0 md:hidden"
          data-testid="dashboard-mobile-drawer"
        >
          <DialogHeader className="sr-only">
            <DialogTitle>Navigation menu</DialogTitle>
            <DialogDescription>Choose a destination or account option.</DialogDescription>
          </DialogHeader>
          {sidebarContents(true)}
        </DialogContent>
      </Dialog>
    </div>
  );
}
