import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

export type StepperOrientation = 'horizontal' | 'vertical';

export interface StepperStep {
  /** Stable identifier for this step. */
  id: string;
  /** Visible step title and part of its accessible name. */
  title: string;
  /** Optional short supporting text. */
  description?: string;
  /** Optional decorative icon, hidden from assistive technology. */
  icon?: ReactNode;
  /** Prevents this step from being selected, even in non-linear mode. */
  disabled?: boolean;
  /** Displays an error marker and announces the error status. */
  error?: boolean;
}

export interface StepperProps {
  /** Ordered steps; `currentStep` is a zero-based array index. */
  steps: StepperStep[];
  currentStep: number;
  /** Marks the whole sequence complete; clears current-step semantics and disables navigation. */
  completed?: boolean;
  /** When provided, renders native step buttons and reports allowed selections. */
  onStepChange?: (stepIndex: number, step: StepperStep) => void;
  /** Defaults to horizontal. */
  orientation?: StepperOrientation;
  /** Allows navigation to enabled future steps. Defaults to linear progression. */
  allowNonLinear?: boolean;
  /** Accessible name for the ordered step list. */
  label?: string;
  className?: string;
}

function CheckMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
      <path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ErrorMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 6.5v4.25M10 13.5h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Product-agnostic progress navigation. It renders no panels or form state.
 * In linear mode, the current and previous (completed) enabled steps are
 * selectable; future steps require `allowNonLinear`.
 */
export function Stepper({
  steps,
  currentStep,
  completed = false,
  onStepChange,
  orientation = 'horizontal',
  allowNonLinear = false,
  label = 'Progress',
  className,
}: StepperProps) {
  const isVertical = orientation === 'vertical';

  return (
    <nav aria-label={label} className={cn('min-w-0', className)}>
      <ol className={cn(
        'm-0 list-none p-0',
        isVertical ? 'flex flex-col gap-0' : 'flex items-start',
      )}>
        {steps.map((step, index) => {
          const isCurrent = !completed && index === currentStep;
          const isComplete = completed || index < currentStep;
          const isDisabled = Boolean(step.disabled);
          const canNavigate = Boolean(onStepChange)
            && !completed
            && !isDisabled
            && (index <= currentStep || allowNonLinear);
          const hasNavigation = Boolean(onStepChange) && !completed;
          const isError = !completed && Boolean(step.error);
          const unavailable = isDisabled
            || (hasNavigation && !completed && index > currentStep && !allowNonLinear);
          const statusText = isError ? 'Error' : isComplete ? 'Completed' : isCurrent ? 'Current step' : 'Upcoming';
          const markerStyle = isError
            ? 'border-destructive text-destructive'
            : isComplete
              ? 'border-primary bg-primary text-primary-foreground'
              : isCurrent
                ? 'border-primary text-foreground'
                : 'border-input text-muted-foreground';
          const connectorComplete = completed || (index < currentStep && !isError);
          const connectorStyle = connectorComplete
            ? 'bg-primary'
            : isVertical
              ? 'border-l-2 border-dashed border-border'
              : 'border-t-2 border-dashed border-border';
          const MarkerContent = isError
            ? <ErrorMark />
            : isComplete
              ? <CheckMark />
              : <span>{index + 1}</span>;
          const content = (
            <>
              <span className={cn(
                'relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 bg-card text-sm font-semibold',
                markerStyle,
                isDisabled && 'border-dashed opacity-60',
              )}>
                {MarkerContent}
              </span>
              <span className={cn(
                'min-w-0 text-sm leading-snug',
                isVertical ? 'pt-1' : 'text-center',
              )}>
                <span className={cn(
                  'flex min-w-0 items-center gap-1.5 break-words font-medium',
                  isVertical ? 'justify-start' : 'justify-center',
                  isCurrent ? 'text-foreground' : 'text-muted-foreground',
                )}>
                  {step.icon ? <span aria-hidden="true" className="shrink-0">{step.icon}</span> : null}
                  <span className="min-w-0">{step.title}</span>
                </span>
                {step.description ? (
                  <span className="mt-1 block break-words text-xs leading-relaxed text-muted-foreground">
                    {step.description}
                  </span>
                ) : null}
                <span className="sr-only">
                  {statusText}.{unavailable ? ' Unavailable.' : ''}
                </span>
              </span>
            </>
          );

          return (
            <li
              key={step.id}
              className={cn(
                'relative min-w-0',
                isVertical ? 'pb-6 last:pb-0' : 'flex-1',
              )}
              aria-disabled={unavailable || undefined}
            >
              {index < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute',
                    isVertical
                      ? 'left-4 top-8 -bottom-4 w-0.5'
                      : 'left-1/2 top-4 h-0.5 w-full',
                    connectorStyle,
                  )}
                />
              ) : null}
              {hasNavigation ? (
                <button
                  type="button"
                  className={cn(
                    'relative z-10 flex min-w-0 cursor-pointer items-center gap-3 rounded-md text-left focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2',
                    isVertical ? 'w-full' : 'w-full flex-col px-1',
                    'disabled:cursor-not-allowed',
                  )}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`${step.title}${step.description ? `: ${step.description}` : ''}. ${statusText}${unavailable ? ', unavailable' : ''}.`}
                  disabled={!canNavigate}
                  onClick={() => {
                    if (canNavigate) onStepChange?.(index, step);
                  }}
                  data-testid={`stepper-step-${step.id}`}
                >
                  {content}
                </button>
              ) : (
                <div
                  className={cn(
                    'relative z-10 flex min-w-0 items-center gap-3',
                    isVertical ? 'w-full' : 'w-full flex-col px-1',
                  )}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
