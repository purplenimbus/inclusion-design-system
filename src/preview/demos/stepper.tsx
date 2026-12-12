import { useEffect, useRef, useState, type FormEvent } from 'react';
import { BookOpen, HeartHandshake, UserRound } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { CheckboxGroup } from '../../components/ui/selection-controls';
import { Input } from '../../components/ui/input';
import { Stepper, type StepperStep } from '../../components/ui/stepper';

const onboardingSteps: StepperStep[] = [
  { id: 'about-you', title: 'About you', description: 'A little introduction', icon: <UserRound className="size-4" /> },
  { id: 'interests', title: 'Your interests', description: 'What sounds good?', icon: <HeartHandshake className="size-4" /> },
  { id: 'review', title: 'Review', description: 'Take a final look', icon: <BookOpen className="size-4" /> },
];

const interestOptions = [
  { value: 'conversation', title: 'Conversation', description: 'Meet people at an easy pace.' },
  { value: 'creative', title: 'Creative activities', description: 'Make, draw, or learn something together.' },
  { value: 'quiet', title: 'A quieter gathering', description: 'A calm space with room to settle in.' },
];

const displayInterest = (value: string) =>
  interestOptions.find((option) => option.value === value)?.title ?? value;

export default function StepperDemo() {
  const [exampleStep, setExampleStep] = useState(1);
  const [name, setName] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [attempted, setAttempted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const interestInputRef = useRef<HTMLDivElement>(null);
  const reviewHeadingRef = useRef<HTMLHeadingElement>(null);
  const finishedMessageRef = useRef<HTMLParagraphElement>(null);
  const [focusTarget, setFocusTarget] = useState<'name' | 'interests' | 'review' | 'finished' | null>(null);

  useEffect(() => {
    if (focusTarget === 'name') {
      nameInputRef.current?.focus();
    } else if (focusTarget === 'interests') {
      interestInputRef.current?.querySelector<HTMLInputElement>('input:not(:disabled)')?.focus();
    } else if (focusTarget === 'review') {
      reviewHeadingRef.current?.focus();
    } else if (focusTarget === 'finished') {
      finishedMessageRef.current?.focus();
    }
    if (focusTarget) setFocusTarget(null);
  }, [focusTarget]);

  const focusForStep = (step: number) => {
    setFocusTarget(step === 0 ? 'name' : step === 1 ? 'interests' : 'review');
  };

  const goToStep = (step: number) => {
    setActiveStep(step);
    setAttempted(false);
    focusForStep(step);
  };

  const resetPreview = () => {
    setName('');
    setInterests([]);
    setAttempted(false);
    setFinished(false);
    setActiveStep(0);
    setFocusTarget('name');
  };

  const submitCurrentStep = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    if (activeStep === 0 && !name.trim()) {
      nameInputRef.current?.focus();
      return;
    }
    if (activeStep === 1 && interests.length === 0) {
      interestInputRef.current?.querySelector<HTMLInputElement>('input:not(:disabled)')?.focus();
      return;
    }
    const nextStep = Math.min(activeStep + 1, onboardingSteps.length - 1);
    setAttempted(false);
    setActiveStep(nextStep);
    focusForStep(nextStep);
  };

  const hasStepError = activeStep === 0
    ? attempted && !name.trim()
    : activeStep === 1 && attempted && interests.length === 0;
  const statefulSteps = onboardingSteps.map((step, index) => ({
    ...step,
    error: hasStepError && index === activeStep,
  }));

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Horizontal progress</h2>
          <p className="text-sm text-muted-foreground">Numbers, completion checks, and a current-step outline work alongside text labels.</p>
        </div>
        <Stepper steps={onboardingSteps} currentStep={1} />
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Vertical progress and states</h2>
          <p className="text-sm text-muted-foreground">This non-linear example allows enabled future steps to be selected; the unavailable item remains disabled.</p>
        </div>
        <div className="max-w-sm">
          <Stepper
            label="Example setup progress"
            orientation="vertical"
            steps={[
              { id: 'ready', title: 'Ready to begin', description: 'Completed step', icon: <HeartHandshake className="size-4" /> },
              { id: 'current', title: 'Choose your preferences', description: 'Current step', icon: <BookOpen className="size-4" /> },
              { id: 'unavailable', title: 'Unavailable option', description: 'This step cannot be selected', disabled: true },
              { id: 'attention', title: 'Needs attention', description: 'Error state is marked with an icon and text', error: true },
            ]}
            currentStep={exampleStep}
            onStepChange={setExampleStep}
            allowNonLinear
          />
          <p role="status" className="mt-3 text-xs text-muted-foreground">Selected example step: {exampleStep + 1}</p>
        </div>
      </section>

      <section className="space-y-5 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Local onboarding preview</h2>
          <p className="text-sm text-muted-foreground">Try a name, choose an interest, review the values, then finish or restart this local-only example.</p>
        </div>
        <div className="rounded-xl border bg-card/60 p-4 sm:p-5">
          <Stepper
            label="Local onboarding"
            steps={statefulSteps}
            currentStep={activeStep}
            completed={finished}
            onStepChange={goToStep}
            className="mb-6"
          />
          {finished ? (
            <div role="status" aria-live="polite" className="space-y-3 rounded-lg border border-primary p-4" data-testid="status-preview-finished">
              <p ref={finishedMessageRef} tabIndex={-1} className="font-semibold focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2">You finished the local preview.</p>
              <p className="text-sm text-muted-foreground">Nothing was sent or saved. Restart to clear the sample values.</p>
            </div>
          ) : activeStep < 2 ? (
            <form
              onSubmit={submitCurrentStep}
              onInvalidCapture={() => setAttempted(true)}
              className="space-y-5"
              aria-label={`Local onboarding: ${onboardingSteps[activeStep].title}`}
            >
              {activeStep === 0 ? (
                <Input
                  ref={nameInputRef}
                  label="Your name"
                  name="preview-name"
                  value={name}
                  onChange={(event) => {
                    const nextName = event.currentTarget.value;
                    setName(nextName);
                    if (nextName.trim()) setAttempted(false);
                  }}
                  required
                  autoComplete="given-name"
                  error={hasStepError ? 'Enter your name before continuing.' : undefined}
                  helperText="This example value stays in this preview."
                  data-testid="input-preview-name"
                />
              ) : (
                <div ref={interestInputRef} tabIndex={-1} className="min-w-0 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2">
                  <CheckboxGroup
                    legend="What would you enjoy?"
                    id="preview-interests"
                    data-testid="group-preview-interests"
                    name="preview-interests"
                    options={interestOptions}
                    values={interests}
                    onValuesChange={(nextInterests) => {
                      setInterests(nextInterests);
                      if (nextInterests.length > 0) setAttempted(false);
                    }}
                    required
                    error={hasStepError ? 'Choose at least one interest before continuing.' : undefined}
                    invalid={hasStepError}
                    helperText="Choose one or more options."
                  />
                </div>
              )}
              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  variant="subtle"
                  onClick={() => {
                    setActiveStep((step) => Math.max(step - 1, 0));
                    setAttempted(false);
                    focusForStep(Math.max(activeStep - 1, 0));
                  }}
                  disabled={activeStep === 0}
                  data-testid="button-back"
                >
                  Back
                </Button>
                <Button type="submit" data-testid="button-continue">Continue</Button>
              </div>
              {hasStepError ? (
                <p role="alert" className="text-sm text-destructive" data-testid="status-preview-error">
                  {activeStep === 0 ? 'Enter your name to continue.' : 'Choose at least one interest to continue.'}
                </p>
              ) : null}
            </form>
          ) : (
            <div className="space-y-5" data-testid="panel-preview-review">
              <div className="rounded-lg border p-4">
                <h3 ref={reviewHeadingRef} tabIndex={-1} className="font-semibold focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2">Your local preview details</h3>
                <dl className="mt-3 space-y-2 text-sm">
                  <div><dt className="font-medium">Name</dt><dd className="text-muted-foreground" data-testid="text-preview-name">{name}</dd></div>
                  <div><dt className="font-medium">Interests</dt><dd className="text-muted-foreground" data-testid="text-preview-interests">{interests.map(displayInterest).join(', ')}</dd></div>
                </dl>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="subtle"
                  onClick={() => goToStep(1)}
                  data-testid="button-back"
                >
                  Back
                </Button>
                <Button
                  onClick={() => {
                    setFinished(true);
                    setAttempted(false);
                    setFocusTarget('finished');
                  }}
                  data-testid="button-finish"
                >
                  Finish
                </Button>
              </div>
            </div>
          )}
          <div className="mt-5 border-t pt-4">
            <Button variant="ghost" onClick={resetPreview} data-testid="button-restart">Restart</Button>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">This is a local component story only; it does not send, save, or verify information.</p>
      </section>
    </div>
  );
}
