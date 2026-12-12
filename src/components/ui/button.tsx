import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export type ButtonVariant = 'primary' | 'glass' | 'subtle' | 'ghost';
export type ButtonSize = 'default' | 'large';
export type ButtonCorners = 'pill' | 'square';
export type ButtonState = 'default' | 'loading' | 'error';

type ButtonOptions = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  corners?: ButtonCorners;
  state?: ButtonState;
  /** Optional decorative icon slots; their contents are hidden from assistive technology. */
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  /** Supplemental accessible description shown in the error state. */
  errorMessage?: string;
};

export type ButtonProps = ButtonOptions & (
  | { iconOnly: true; 'aria-label': string }
  | { iconOnly?: false; 'aria-label'?: string }
);

function LoadingIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0 animate-spin motion-reduce:animate-none"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle className="opacity-25" cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" />
      <path className="opacity-90" d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  );
}

function DecorativeIcon({ children }: { children: ReactNode }) {
  return <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center">{children}</span>;
}

/** Source-derived native Button with explicitly requested, backward-compatible options. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    variant = 'primary',
    size = 'default',
    corners = 'pill',
    state = 'default',
    className,
    type = 'button',
    disabled = false,
    iconOnly = false,
    leadingIcon,
    trailingIcon,
    errorMessage,
    'aria-label': ariaLabel,
    'aria-busy': ariaBusy,
    'aria-description': ariaDescription,
    children,
    ...props
  }, ref) => {
    const loading = state === 'loading';
    const error = state === 'error';
    const isDisabled = disabled || loading;
    const untouchedChildren = state === 'default' && leadingIcon == null && trailingIcon == null;
    const statusIcon = loading ? <LoadingIcon /> : error ? <ErrorIcon /> : null;
    const statusReplacesLeadingIcon = (loading || error) && leadingIcon != null;

    if (iconOnly && !ariaLabel?.trim()) {
      throw new Error('Icon-only Buttons require a non-empty aria-label that describes the action.');
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-label={ariaLabel}
        aria-busy={loading ? true : ariaBusy}
        aria-description={error ? errorMessage ?? ariaDescription ?? 'This action did not complete. You can try again.' : ariaDescription}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-sans font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4 disabled:opacity-40 disabled:cursor-not-allowed',
          corners === 'square' ? 'rounded-none' : 'rounded-full',
          size === 'large' ? 'px-8 py-4 text-lg' : 'px-6 py-3 text-sm font-semibold',
          iconOnly && (size === 'large' ? 'p-4' : 'p-3'),
          iconOnly && variant === 'ghost' && (size === 'large'
            ? 'p-3 min-h-12 min-w-12 border border-transparent'
            : 'p-2.5 min-h-10 min-w-10 border border-transparent'),
          variant === 'primary'
            ? error
              ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-xl'
              : 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/20'
            : variant === 'glass'
              ? cn('bg-card/50 backdrop-blur-md border border-card/50 text-card-foreground hover:bg-card/70', error && 'border-destructive text-destructive')
              : variant === 'subtle'
                ? cn('bg-card/60 backdrop-blur-md border border-card/40 shadow-sm text-card-foreground hover:bg-card/80', error && 'border-destructive text-destructive')
                : cn('bg-transparent text-foreground hover:bg-muted', error && 'border border-destructive text-destructive'),
          className,
        )}
        {...props}
      >
        {untouchedChildren ? children : iconOnly && (loading || error) ? statusIcon : (
          <>
            {statusIcon && !statusReplacesLeadingIcon && statusIcon}
            {leadingIcon != null && !statusReplacesLeadingIcon && <DecorativeIcon>{leadingIcon}</DecorativeIcon>}
            {statusReplacesLeadingIcon && statusIcon}
            {children}
            {trailingIcon != null && <DecorativeIcon>{trailingIcon}</DecorativeIcon>}
          </>
        )}
      </button>
    );
  },
);
Button.displayName = 'Button';
