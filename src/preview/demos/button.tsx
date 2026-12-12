import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Heart, Users } from 'lucide-react';
import { AuroraBackground } from '../../components/ui/aurora-background';
import { Button, type ButtonCorners, type ButtonState, type ButtonVariant } from '../../components/ui/button';

const variants: ButtonVariant[] = ['primary', 'glass', 'subtle', 'ghost'];

interface StateMatrixProps {
  corners: ButtonCorners;
  onActivate: () => void;
}

function TextStateMatrix({ corners, onActivate }: StateMatrixProps) {
  return (
    <div className="space-y-4">
      {variants.map((variant) => (
        <div key={`${corners}-${variant}`} className="grid gap-3 border-b border-border pb-4 last:border-0 sm:grid-cols-[6rem_1fr] sm:items-center">
          <h4 className="text-sm font-semibold capitalize">{variant}</h4>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant={variant} corners={corners} onClick={onActivate} data-testid={`button-${corners}-${variant}-normal`}>
              Normal
            </Button>
            <Button variant={variant} corners={corners} disabled data-testid={`button-${corners}-${variant}-disabled`}>
              Disabled
            </Button>
            <Button variant={variant} corners={corners} state="loading" data-testid={`button-${corners}-${variant}-loading`}>
              Loading
            </Button>
            <Button variant={variant} corners={corners} state="error" onClick={onActivate} data-testid={`button-${corners}-${variant}-error`}>
              Try again
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

interface IconTextMatrixProps extends StateMatrixProps {}

function IconTextMatrix({ corners, onActivate }: IconTextMatrixProps) {
  return (
    <div className="space-y-4">
      {variants.map((variant) => (
        <div key={`icon-${corners}-${variant}`} className="grid gap-3 border-b border-border pb-4 last:border-0 sm:grid-cols-[6rem_1fr] sm:items-center">
          <h4 className="text-sm font-semibold capitalize">{variant}</h4>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant={variant} corners={corners} leadingIcon={<Users className="size-4" />} trailingIcon={<ArrowRight className="size-4" />} onClick={onActivate}>
              Join the circle
            </Button>
            <Button variant={variant} corners={corners} leadingIcon={<Users className="size-4" />} disabled>
              Disabled
            </Button>
            <Button variant={variant} corners={corners} leadingIcon={<Users className="size-4" />} state="loading">
              Joining
            </Button>
            <Button variant={variant} corners={corners} leadingIcon={<Users className="size-4" />} state="error" errorMessage="Joining did not work. Please try again." onClick={onActivate}>
              Try again
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

function IconOnlyMatrix({ onActivate }: { onActivate: () => void }) {
  const label = 'Save this gathering';
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="ghost" iconOnly aria-label={label} corners="pill" onClick={onActivate} data-testid="button-ghost-icon-normal">
        <Heart className="size-4" />
      </Button>
      <Button variant="ghost" iconOnly aria-label={label} corners="pill" disabled data-testid="button-ghost-icon-disabled">
        <Heart className="size-4" />
      </Button>
      <Button variant="ghost" iconOnly aria-label={label} corners="pill" state="loading" data-testid="button-ghost-icon-loading">
        <Heart className="size-4" />
      </Button>
      <Button variant="ghost" iconOnly aria-label={label} corners="pill" state="error" errorMessage="Saving did not work. You can try again." onClick={onActivate} data-testid="button-ghost-icon-error">
        <Heart className="size-4" />
      </Button>
      <Button variant="primary" iconOnly aria-label="Find people to gather with" size="large" corners="square" onClick={onActivate}>
        <Users className="size-5" />
      </Button>
    </div>
  );
}

type DemoAction = 'idle' | 'success-loading' | 'failure-loading' | 'error' | 'retry-loading' | 'success';

export default function ButtonDemo() {
  const [activations, setActivations] = useState(0);
  const [demoAction, setDemoAction] = useState<DemoAction>('idle');
  const [feedback, setFeedback] = useState('No simulated action has run yet.');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const working = demoAction === 'success-loading' || demoAction === 'failure-loading' || demoAction === 'retry-loading';

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const activateSample = () => setActivations((count) => count + 1);
  const beginSimulation = (kind: 'success' | 'failure' | 'retry') => {
    if (timer.current) clearTimeout(timer.current);
    setFeedback(kind === 'failure' ? 'Running a local failure simulation…' : 'Running a local success simulation…');
    setDemoAction(kind === 'failure' ? 'failure-loading' : kind === 'retry' ? 'retry-loading' : 'success-loading');
    timer.current = setTimeout(() => {
      if (kind === 'failure') {
        setDemoAction('error');
        setFeedback('The local simulation failed. Choose “Retry local action” to try again.');
      } else {
        setDemoAction('success');
        setFeedback(kind === 'retry' ? 'Retry succeeded locally. No network request was made.' : 'Action completed locally. No network request was made.');
      }
      timer.current = null;
    }, 900);
  };
  const resetSimulation = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setDemoAction('idle');
    setFeedback('Local simulation reset.');
  };

  return (
    <div className="space-y-8">
      <AuroraBackground className="rounded-2xl p-6 sm:p-8">
        <div className="relative z-10 space-y-4">
          <div>
            <h3 className="text-lg font-semibold">Original sizes, plus a larger gathering action</h3>
            <p className="mt-1 text-sm text-muted-foreground">Default and large preserve the original button sizing. Square changes only the corner shape.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {variants.map((variant) => (
              <Button key={`pill-large-${variant}`} variant={variant} size="large" onClick={activateSample}>
                {variant} large
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {variants.map((variant) => (
              <Button key={`square-default-${variant}`} variant={variant} corners="square" onClick={activateSample}>
                {variant} square
              </Button>
            ))}
          </div>
        </div>
      </AuroraBackground>

      <section className="space-y-4" aria-labelledby="button-text-states">
        <div>
          <h3 id="button-text-states" className="text-lg font-semibold">Text buttons · pill corners</h3>
          <p className="text-sm text-muted-foreground">Each state is shown for all four variants. Loading is disabled; disabled is native disabled; error remains available to retry.</p>
        </div>
        <TextStateMatrix corners="pill" onActivate={activateSample} />
      </section>

      <section className="space-y-4" aria-labelledby="button-square-states">
        <div>
          <h3 id="button-square-states" className="text-lg font-semibold">Text buttons · square corners</h3>
          <p className="text-sm text-muted-foreground">Square refers only to the corners; each variant keeps its original surface treatment.</p>
        </div>
        <TextStateMatrix corners="square" onActivate={activateSample} />
      </section>

      <section className="space-y-4" aria-labelledby="button-icon-text-states">
        <div>
          <h3 id="button-icon-text-states" className="text-lg font-semibold">Icon and text · square corners</h3>
          <p className="text-sm text-muted-foreground">Leading and trailing icon slots are decorative and do not replace the readable label.</p>
        </div>
        <IconTextMatrix corners="square" onActivate={activateSample} />
      </section>

      <section className="space-y-4" aria-labelledby="button-icon-only-states">
        <div>
          <h3 id="button-icon-only-states" className="text-lg font-semibold">Icon-only controls</h3>
          <p className="text-sm text-muted-foreground">Every icon-only example has a meaningful accessible name. The ghost treatment includes normal, disabled, loading, and retryable error states.</p>
        </div>
        <IconOnlyMatrix onActivate={activateSample} />
      </section>

      <section className="space-y-4 rounded-2xl border border-border bg-card/70 p-5 sm:p-6" aria-labelledby="button-live-demo">
        <div>
          <h3 id="button-live-demo" className="text-lg font-semibold">Local async action demonstration</h3>
          <p className="text-sm text-muted-foreground">Local simulation only — no network request or backend save. Reset remains available to cancel a pending action.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            leadingIcon={<Users className="size-4" />}
            state={demoAction === 'success-loading' ? 'loading' : 'default'}
            disabled={working}
            onClick={() => beginSimulation('success')}
            data-testid="button-simulate-success"
          >
            Simulate success
          </Button>
          <Button
            variant="ghost"
            corners="square"
            leadingIcon={<Heart className="size-4" />}
            state={demoAction === 'failure-loading' || demoAction === 'retry-loading' ? 'loading' : demoAction === 'error' ? 'error' : 'default'}
            disabled={working && demoAction !== 'failure-loading'}
            onClick={() => demoAction === 'error' ? beginSimulation('retry') : beginSimulation('failure')}
            data-testid="button-simulate-failure"
          >
            {demoAction === 'error' ? 'Retry local action' : 'Simulate failure'}
          </Button>
          <Button variant="subtle" onClick={resetSimulation} data-testid="button-reset-simulation">
            Reset simulation
          </Button>
        </div>
        <p role="status" aria-live="polite" aria-atomic="true" className="text-sm text-muted-foreground" data-testid="status-button-simulation">
          {feedback}
        </p>
      </section>

      <p role="status" className="text-sm text-muted-foreground" data-testid="status-button-activations">
        Sample button activations: {activations}. State-matrix actions update this local counter only.
      </p>
    </div>
  );
}
