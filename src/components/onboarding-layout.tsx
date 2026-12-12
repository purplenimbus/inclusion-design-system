import { useId, type ReactNode } from 'react';
import { cn } from '../lib/utils';
import { GlassPanel } from './ui/glass-panel';

export interface OnboardingLayoutProps {
  /** Visible title for the current onboarding panel. */
  heading: ReactNode;
  /** Optional supporting instructions for the current panel. */
  help?: ReactNode;
  /** Consumer-owned progress indicator, such as the package Stepper. */
  progress?: ReactNode;
  /** The single currently active panel. */
  children: ReactNode;
  /** Consumer-owned navigation or completion actions. */
  actions?: ReactNode;
  className?: string;
}

/**
 * A product-agnostic onboarding surface. It does not own progress state,
 * validation, navigation, form values, or persistence.
 */
export function OnboardingLayout({
  heading,
  help,
  progress,
  children,
  actions,
  className,
}: OnboardingLayoutProps) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={cn('mx-auto w-full max-w-3xl min-w-0', className)}>
      <GlassPanel className="space-y-6 p-5 sm:space-y-8 sm:p-8">
        {progress ? <div className="min-w-0">{progress}</div> : null}
        <header className="space-y-2">
          <h2 id={headingId} className="text-xl font-semibold tracking-tight sm:text-2xl">{heading}</h2>
          {help ? <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{help}</p> : null}
        </header>
        <div className="min-w-0">{children}</div>
        {actions ? <div className="border-t pt-5">{actions}</div> : null}
      </GlassPanel>
    </section>
  );
}
