import * as Tooltip from '@radix-ui/react-tooltip';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { forwardRef, useId, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface MenuCountIndicatorProps {
  count: number;
  label?: string;
}

export function MenuCountIndicator({ count, label = 'items' }: MenuCountIndicatorProps) {
  return (
    <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-foreground">
      <span className="sr-only">{`${count} ${label}`}</span>
      <span aria-hidden="true">{count}</span>
    </span>
  );
}

export interface MenuDotIndicatorProps {
  label: string;
  className?: string;
}

export function MenuDotIndicator({ label, className }: MenuDotIndicatorProps) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs text-muted-foreground', className)}>
      <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
      <span>{label}</span>
    </span>
  );
}

export interface MenuNavigationItemData {
  id: string;
  label: string;
  icon: ReactNode;
  disabled?: boolean;
  count?: number;
  countLabel?: string;
  status?: string;
}

export interface MenuNavigationSectionProps {
  id: string;
  label: string;
  icon: ReactNode;
  children: MenuNavigationItemData[];
  defaultExpanded?: boolean;
  disabled?: boolean;
}

export interface MenuNavigationProps {
  label: string;
  items: MenuNavigationItemData[];
  sections?: MenuNavigationSectionProps[];
  value: string;
  onValueChange: (value: string) => void;
  compact?: boolean;
  onCompactChange?: (compact: boolean) => void;
  className?: string;
}

type NavigationButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: ReactNode;
  label: string;
  compact: boolean;
  selected?: boolean;
  count?: number;
  countLabel?: string;
  status?: string;
};

const NavigationButton = forwardRef<HTMLButtonElement, NavigationButtonProps>(
  ({ icon, label, compact, selected, count, countLabel, status, className, ...props }, ref) => {
    const button = (
      <button
        ref={ref}
        type="button"
        aria-label={compact ? label : undefined}
        aria-description={compact ? [count !== undefined ? `${count} ${countLabel ?? 'items'}` : '', status ?? ''].filter(Boolean).join(', ') || undefined : undefined}
        aria-current={selected ? 'page' : undefined}
        title={compact ? label : undefined}
        className={cn(
          'relative flex min-h-10 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium text-muted-foreground outline-none transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40',
          compact && 'justify-center px-2',
          selected && 'bg-card text-foreground shadow-sm ring-1 ring-border',
          className,
        )}
        {...props}
      >
        <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center">{icon}</span>
        {!compact && <span className="min-w-0 flex-1 truncate">{label}</span>}
        {count !== undefined && !compact && <MenuCountIndicator count={count} label={countLabel} />}
        {status && !compact && (
          <span className="inline-flex shrink-0 items-center" title={status}>
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-primary" />
            <span className="sr-only">{status}</span>
          </span>
        )}
        {status && compact && (
          <span aria-hidden="true" className="absolute bottom-1 right-1 size-2 rounded-full bg-primary ring-2 ring-card" />
        )}
        {selected && <span className="sr-only">Current selection</span>}
        {compact && count !== undefined && (
          <span aria-hidden="true" className="absolute -right-2 -top-1 inline-flex min-w-5 items-center justify-center rounded-full border border-background bg-primary px-1 text-xs font-semibold text-primary-foreground">
            {count}
          </span>
        )}
      </button>
    );
    if (!compact) return button;
    return (
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{button}</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content side="right" sideOffset={8} className="z-50 rounded-lg bg-popover px-3 py-2 text-sm text-popover-foreground shadow-lg">
            {label}
            {count !== undefined ? `, ${count} ${countLabel ?? 'items'}` : ''}
            {status ? `, ${status}` : ''}
            <Tooltip.Arrow className="fill-popover" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    );
  },
);
NavigationButton.displayName = 'NavigationButton';

interface NavigationDisclosureProps {
  label: string;
  icon: ReactNode;
  compact: boolean;
  expanded: boolean;
  disabled?: boolean;
  controls: string;
  onClick: () => void;
  testId: string;
}

const NavigationDisclosure = forwardRef<HTMLButtonElement, NavigationDisclosureProps>(
  ({ label, icon, compact, expanded, disabled, controls, onClick, testId }, ref) => {
    const button = (
      <button
        ref={ref}
        type="button"
        aria-label={compact ? label : undefined}
        aria-expanded={expanded}
        aria-controls={controls}
        title={compact ? label : undefined}
        disabled={disabled}
        className={cn(
          'flex min-h-10 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium text-muted-foreground outline-none hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40',
          compact && 'justify-center px-2',
        )}
        onClick={onClick}
        data-testid={testId}
      >
        <span aria-hidden="true" className="inline-flex shrink-0">{icon}</span>
        {!compact && <span className="min-w-0 flex-1 truncate">{label}</span>}
        {!compact && (expanded
          ? <ChevronDown aria-hidden="true" className="size-4" />
          : <ChevronRight aria-hidden="true" className="size-4" />)}
      </button>
    );
    if (!compact) return button;
    return (
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{button}</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content side="right" sideOffset={8} className="z-50 rounded-lg bg-popover px-3 py-2 text-sm text-popover-foreground shadow-lg">
            {label}
            <Tooltip.Arrow className="fill-popover" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    );
  },
);
NavigationDisclosure.displayName = 'NavigationDisclosure';

/** Semantic navigation with normal Tab order, compact rail, and nested disclosures. */
export function MenuNavigation({
  label,
  items,
  sections = [],
  value,
  onValueChange,
  compact = false,
  onCompactChange,
  className,
}: MenuNavigationProps) {
  const [internalCompact, setInternalCompact] = useState(compact);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(
    () => Object.fromEntries(sections.map((section) => [section.id, section.defaultExpanded ?? false])),
  );
  const compactMode = onCompactChange ? compact : internalCompact;
  const toggleId = useId();
  const sectionButtons = useRef<Record<string, HTMLButtonElement | null>>({});
  const listId = useId();

  const changeCompact = (next: boolean) => {
    if (next) {
      const focusedChild = document.activeElement instanceof HTMLElement
        ? document.activeElement.closest<HTMLElement>('[data-menu-section]')
        : null;
      if (focusedChild) {
        const sectionId = focusedChild.dataset.menuSection;
        if (sectionId) sectionButtons.current[sectionId]?.focus();
      }
    }
    onCompactChange?.(next);
    if (!onCompactChange) setInternalCompact(next);
  };

  const select = (id: string, disabled?: boolean) => {
    if (!disabled) onValueChange(id);
  };

  return (
    <Tooltip.Provider delayDuration={250}>
      <nav aria-label={label} className={cn('w-fit rounded-2xl border bg-card/50 p-2', compactMode ? 'w-16' : 'w-64', className)}>
        <div className={cn('mb-2 flex', compactMode ? 'justify-center' : 'justify-end')}>
          <button
            type="button"
            aria-label={compactMode ? 'Expand navigation' : 'Collapse navigation'}
            aria-controls={listId}
            aria-expanded={!compactMode}
            id={toggleId}
            onClick={() => changeCompact(!compactMode)}
            className="inline-flex size-10 items-center justify-center rounded-xl text-muted-foreground outline-none hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
          >
            {compactMode ? <ChevronDown aria-hidden="true" className="size-4 rotate-[-90deg]" /> : <ChevronLeft aria-hidden="true" className="size-4" />}
          </button>
        </div>
        <ul id={listId} className="space-y-1">
          {items.map((item) => (
            <li key={item.id}>
              <NavigationButton
                icon={item.icon}
                label={item.label}
                compact={compactMode}
                selected={value === item.id}
                count={item.count}
                countLabel={item.countLabel}
                status={item.status}
                disabled={item.disabled}
                onClick={() => select(item.id, item.disabled)}
                data-testid={`menu-navigation-item-${item.id}`}
              />
            </li>
          ))}
          {sections.map((section) => {
            const expanded = expandedSections[section.id] ?? false;
            const contentId = `${listId}-${section.id}`;
            return (
              <li key={section.id}>
                <NavigationDisclosure
                  ref={(node) => { sectionButtons.current[section.id] = node; }}
                  label={section.label}
                  icon={section.icon}
                  compact={compactMode}
                  expanded={expanded}
                  disabled={section.disabled}
                  controls={contentId}
                  onClick={() => setExpandedSections((current) => ({ ...current, [section.id]: !expanded }))}
                  testId={`menu-navigation-disclosure-${section.id}`}
                />
                <ul id={contentId} hidden={!expanded} className="mt-1 space-y-1 pl-2">
                  {section.children.map((child) => (
                    <li key={child.id} data-menu-section={section.id}>
                      <NavigationButton
                        icon={child.icon}
                        label={child.label}
                        compact={compactMode}
                        selected={value === child.id}
                        count={child.count}
                        countLabel={child.countLabel}
                        status={child.status}
                        disabled={child.disabled}
                        onClick={() => select(child.id, child.disabled)}
                        data-testid={`menu-navigation-item-${child.id}`}
                      />
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </nav>
    </Tooltip.Provider>
  );
}
