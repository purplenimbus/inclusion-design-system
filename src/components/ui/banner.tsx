import { X } from 'lucide-react';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export type BannerSize = 'sm' | 'lg';

export interface BannerProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  size?: BannerSize;
  leadingIcon?: ReactNode;
  onDismiss?: () => void;
  primaryAction?: ReactNode;
  secondaryAction?: ReactNode;
  role?: 'status' | 'alert' | 'region';
}

/** A calm, semantic message surface with optional icon, dismissal, and actions. */
export const Banner = forwardRef<HTMLElement, BannerProps>(
  (
    {
      title,
      size = 'sm',
      leadingIcon,
      onDismiss,
      primaryAction,
      secondaryAction,
      role = 'status',
      children,
      className,
      ...props
    },
    ref,
  ) => (
    <section
      ref={ref}
      role={role}
      className={cn(
        'relative flex min-w-0 gap-3 rounded-2xl border bg-card/60 text-card-foreground shadow-sm',
        size === 'lg' ? 'items-start p-5 sm:gap-4 sm:p-6' : 'items-start p-4',
        className,
      )}
      {...props}
    >
      {leadingIcon ? (
        <span
          aria-hidden="true"
          className={cn('mt-0.5 inline-flex shrink-0 text-muted-foreground', size === 'lg' ? 'size-6' : 'size-5')}
        >
          {leadingIcon}
        </span>
      ) : null}
      <div className="min-w-0 flex-1 space-y-1">
        <h3 className={cn('font-semibold leading-snug', size === 'lg' ? 'text-lg' : 'text-sm')}>
          {title}
        </h3>
        {children ? (
          <div className={cn('break-words text-muted-foreground', size === 'lg' ? 'text-base leading-relaxed' : 'text-sm leading-relaxed')}>
            {children}
          </div>
        ) : null}
        {primaryAction || secondaryAction ? (
          <div className={cn('flex flex-wrap items-center gap-2 pt-2', size === 'lg' && 'pt-3')}>
            {primaryAction}
            {secondaryAction}
          </div>
        ) : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          className="-mr-2 -mt-2 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      ) : null}
    </section>
  ),
);
Banner.displayName = 'Banner';
