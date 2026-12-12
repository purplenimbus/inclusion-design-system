import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  headingLevel?: 1 | 2 | 3;
  description?: ReactNode;
  breadcrumbs?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
}

/** Responsive page-heading composition; consumers own navigation and action behavior. */
export function PageHeader({
  title,
  headingLevel = 1,
  description,
  breadcrumbs,
  meta,
  actions,
  className,
  ...props
}: PageHeaderProps) {
  const Heading = `h${headingLevel}` as 'h1' | 'h2' | 'h3';

  return (
    <header
      className={cn('space-y-4', className)}
      {...props}
    >
      {breadcrumbs ? <div className="min-w-0">{breadcrumbs}</div> : null}
      <div className="flex min-w-0 flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <Heading className="break-words text-2xl font-medium leading-tight tracking-tight text-foreground sm:text-3xl">
            {title}
          </Heading>
          {description ? (
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          ) : null}
          {meta ? <div className="flex min-w-0 flex-wrap items-center gap-2 pt-1">{meta}</div> : null}
        </div>
        {actions ? (
          <div className="flex w-full min-w-0 max-w-full flex-wrap items-center gap-2 md:w-auto md:shrink-0 md:justify-end">
            {actions}
          </div>
        ) : null}
      </div>
    </header>
  );
}
