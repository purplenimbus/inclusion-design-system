import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface BreadcrumbItem {
  /** Visible name of this destination. */
  label: string;
  /** Destination URL; omit this for the current page. */
  href?: string;
  /** Optional icon shown beside the visible label. */
  icon?: ReactNode;
  /** Optional accessible name for an icon that conveys information of its own. */
  iconLabel?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  /** Accessible name for the navigation landmark. */
  label?: string;
  className?: string;
}

/** Semantic breadcrumb navigation with native links and a non-linked current page. */
export function Breadcrumbs({
  items,
  label = 'Breadcrumb',
  className,
}: BreadcrumbsProps) {
  return (
    <nav aria-label={label} className={cn('min-w-0', className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1 || !item.href;
          const content = (
            <>
              {item.icon ? (
                <span
                  aria-hidden={item.iconLabel ? undefined : true}
                  aria-label={item.iconLabel}
                  role={item.iconLabel ? 'img' : undefined}
                  className="inline-flex shrink-0 items-center justify-center"
                >
                  {item.icon}
                </span>
              ) : null}
              <span className="break-words">{item.label}</span>
            </>
          );

          return (
            <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-2">
              {index > 0 ? (
                <span aria-hidden="true" className="select-none text-muted-foreground/70">/</span>
              ) : null}
              {isCurrent ? (
                <span
                  aria-current={index === items.length - 1 ? 'page' : undefined}
                  className="inline-flex min-w-0 items-center gap-2 font-medium text-foreground"
                  data-testid={`breadcrumb-current-${index}`}
                >
                  {content}
                </span>
              ) : (
                <a
                  href={item.href}
                  className="inline-flex min-w-0 items-center gap-2 rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
                  data-testid={`breadcrumb-link-${index}`}
                >
                  {content}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
