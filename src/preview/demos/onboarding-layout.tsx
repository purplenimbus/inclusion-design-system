import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react';
import { ArrowRight, HeartHandshake, Sprout, UsersRound } from 'lucide-react';
import { AuroraBackground } from '../../components/ui/aurora-background';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { CheckboxGroup, RadioGroup } from '../../components/ui/selection-controls';
import { Stepper, type StepperStep } from '../../components/ui/stepper';
import { OnboardingLayout } from '../../components/onboarding-layout';
import { GlassPanel } from '../../components/ui/glass-panel';

const steps: StepperStep[] = [
  { id: 'introduction', title: 'Introduction', description: 'A little about you', icon: <UsersRound className="size-4" /> },
  { id: 'preferences', title: 'Preferences', description: 'Find your kind of gathering', icon: <HeartHandshake className="size-4" /> },
  { id: 'review', title: 'Review', description: 'Take a final look', icon: <Sprout className="size-4" /> },
];

const gatheringOptions = [
  { value: 'conversation', title: 'Conversation circle', description: 'Meet neighbors through easy conversation.' },
  { value: 'creative', title: 'Creative activity', description: 'Make, learn, or try something together.' },
  { value: 'quiet', title: 'A quieter gathering', description: 'A calm pace with room to settle in.' },
];

const interestOptions = [
  { value: 'arts', title: 'Arts & making', description: 'Creative workshops and shared projects.' },
  { value: 'food', title: 'Food & gardening', description: 'Cooking, growing, and sharing.' },
  { value: 'neighbors', title: 'Getting to know neighbors', description: 'Small conversations and local connection.' },
];

const findTitle = (options: typeof gatheringOptions, value: string) =>
  options.find((option) => option.value === value)?.title ?? value;

export default function OnboardingLayoutDemo() {
  const [name, setName] = useState('');
  const [gathering, setGathering] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [activeStep, setActiveStep] = useState(0);
  const [attempted, setAttempted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [focusTarget, setFocusTarget] = useState<'name' | 'gathering' | 'review' | 'finished' | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const gatheringRef = useRef<HTMLDivElement>(null);
  const reviewRef = useRef<HTMLHeadingElement>(null);
  const finishedRef = useRef<HTMLParagraphElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [horizontalProgress, setHorizontalProgress] = useState(false);

  useEffect(() => {
    const progressElement = progressRef.current;
    if (!progressElement) return;

    if (typeof ResizeObserver === 'undefined') {
      const updateForWindow = () => {
        setHorizontalProgress(progressElement.getBoundingClientRect().width >= 640);
      };
      updateForWindow();
      window.addEventListener('resize', updateForWindow);
      return () => window.removeEventListener('resize', updateForWindow);
    }

    const observer = new ResizeObserver((entries) => {
      setHorizontalProgress((entries[0]?.contentRect.width ?? 0) >= 640);
    });
    observer.observe(progressElement);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (focusTarget === 'name') nameRef.current?.focus();
    if (focusTarget === 'gathering') {
      gatheringRef.current?.querySelector<HTMLInputElement>('input:not(:disabled)')?.focus();
    }
    if (focusTarget === 'review') reviewRef.current?.focus();
    if (focusTarget === 'finished') finishedRef.current?.focus();
    if (focusTarget) setFocusTarget(null);
  }, [focusTarget]);

  const focusStep = (step: number) => {
    setFocusTarget(step === 0 ? 'name' : step === 1 ? 'gathering' : 'review');
  };

  const goToStep = (step: number) => {
    if (finished || step < 0 || step > activeStep || step > 2) return;
    setActiveStep(step);
    setAttempted(false);
    focusStep(step);
  };

  const validateCurrent = () => {
    setAttempted(true);
    if (activeStep === 0 && !name.trim()) {
      nameRef.current?.focus();
      return false;
    }
    if (activeStep === 1 && (!gathering || interests.length === 0)) {
      if (!gathering) {
        gatheringRef.current?.querySelector<HTMLInputElement>('input:not(:disabled)')?.focus();
      } else {
        document.getElementById('onboarding-interests')?.querySelector<HTMLInputElement>('input:not(:disabled)')?.focus();
      }
      return false;
    }
    return true;
  };

  const submitStep = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateCurrent()) return;
    setAttempted(false);
    const nextStep = Math.min(activeStep + 1, steps.length - 1);
    setActiveStep(nextStep);
    focusStep(nextStep);
  };

  const restart = () => {
    setName('');
    setGathering('');
    setInterests([]);
    setAttempted(false);
    setFinished(false);
    setActiveStep(0);
    setFocusTarget('name');
  };

  const nameError = attempted && !name.trim();
  const gatheringError = attempted && !gathering;
  const interestsError = attempted && interests.length === 0;
  const progressSteps = steps.map((step, index) => ({
    ...step,
    error: attempted && index === activeStep && (
      (activeStep === 0 && nameError)
      || (activeStep === 1 && (gatheringError || interestsError))
    ),
  }));

  return (
    <AuroraBackground className="overflow-hidden rounded-2xl border border-border/60">
      <div className="relative z-10 space-y-5 p-4 sm:space-y-8 sm:p-8">
        <GlassPanel tone="soft" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">A local design-system example</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">There is room for you here.</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">A few gentle steps to show how a welcoming introduction can work. Your choices stay right here in this page.</p>
          </div>
          <div aria-hidden="true" className="hidden size-14 shrink-0 items-center justify-center rounded-full border bg-card/60 text-primary sm:flex">
            <HeartHandshake className="size-7" />
          </div>
        </GlassPanel>

        <OnboardingLayout
          heading={finished ? 'You’re all set for this preview' : steps[activeStep].title}
          help={finished
            ? 'This local example is complete. Nothing was sent, saved, or used to create an account.'
            : activeStep === 0
              ? 'Start with what you would like us to call you. There is no wrong way to begin.'
              : activeStep === 1
                ? 'Choose a gathering style and at least one interest. You can always change these in a real experience.'
                : 'Take a moment to check that your local choices look right.'}
          progress={(
            <div ref={progressRef} className="min-w-0">
              <Stepper
                label="Local onboarding progress"
                steps={progressSteps}
                currentStep={activeStep}
                completed={finished}
                orientation={horizontalProgress ? 'horizontal' : 'vertical'}
                onStepChange={(index) => goToStep(index)}
              />
            </div>
          )}
          actions={finished ? (
            <div className="flex flex-wrap items-center gap-3">
              <Button type="button" onClick={restart} data-testid="button-onboarding-restart">Restart local example</Button>
              <p className="text-sm text-muted-foreground">Restart clears every choice.</p>
            </div>
          ) : activeStep < 2 ? (
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                variant="subtle"
                onClick={() => goToStep(activeStep - 1)}
                disabled={activeStep === 0}
                data-testid="button-onboarding-back"
              >
                Back
              </Button>
              <Button
                type="submit"
                form="local-onboarding-form-content"
                trailingIcon={<ArrowRight className="size-4" />}
                data-testid="button-onboarding-continue"
              >
                Continue
              </Button>
              <Button type="button" variant="ghost" onClick={restart} data-testid="button-onboarding-restart">Restart local example</Button>
              <p className="basis-full text-xs text-muted-foreground">Local preview only · no account or information is created.</p>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <Button type="button" variant="subtle" onClick={() => goToStep(1)} data-testid="button-onboarding-back">Back</Button>
              <Button
                type="button"
                onClick={() => {
                  setFinished(true);
                  setAttempted(false);
                  setFocusTarget('finished');
                }}
                data-testid="button-onboarding-finish"
              >
                Finish local preview
              </Button>
              <Button type="button" variant="ghost" onClick={restart} data-testid="button-onboarding-restart">Restart local example</Button>
              <p className="basis-full text-xs text-muted-foreground">Finishing only changes this page’s local preview state.</p>
            </div>
          )}
        >
          {finished ? (
            <div className="space-y-4" data-testid="panel-onboarding-complete">
              <div role="status" aria-live="polite" className="rounded-xl border border-primary bg-card/50 p-4 sm:p-5">
                <p ref={finishedRef} tabIndex={-1} className="font-semibold focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2" data-testid="status-onboarding-complete">
                  Your local walkthrough is complete.
                </p>
                <p className="mt-2 text-sm text-muted-foreground">Your choices remain visible below until you restart or leave this page.</p>
              </div>
              <ReviewDetails name={name.trim()} gathering={gathering} interests={interests} />
            </div>
          ) : activeStep === 0 ? (
            <form
              id="local-onboarding-form-content"
              noValidate
              onSubmit={submitStep}
              onInvalidCapture={() => setAttempted(true)}
              className="space-y-5"
              aria-label="Introduction details"
              data-testid="panel-onboarding-introduction"
            >
              <Input
                ref={nameRef}
                id="onboarding-name"
                label="What should we call you?"
                name="local-name"
                value={name}
                onChange={(event) => setName(event.currentTarget.value)}
                required
                autoComplete="given-name"
                error={nameError ? 'Please enter your name before continuing.' : undefined}
                helperText="A name or nickname is fine. This stays in the local preview."
                data-testid="input-onboarding-name"
              />
            </form>
          ) : activeStep === 1 ? (
            <form
              id="local-onboarding-form-content"
              noValidate
              onSubmit={submitStep}
              onInvalidCapture={() => setAttempted(true)}
              className="space-y-6"
              aria-label="Gathering preferences"
              data-testid="panel-onboarding-preferences"
            >
              <div ref={gatheringRef} tabIndex={-1} className="min-w-0 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2">
                <RadioGroup
                  id="onboarding-gathering"
                  legend="What kind of gathering feels comfortable?"
                  name="local-gathering"
                  options={gatheringOptions}
                  value={gathering}
                  onValueChange={setGathering}
                  required
                  error={gatheringError ? 'Choose a gathering style to continue.' : undefined}
                  invalid={gatheringError}
                  helperText="Choose one style that feels right for now."
                  data-testid="group-onboarding-gathering"
                />
              </div>
              <CheckboxGroup
                id="onboarding-interests"
                legend="What would you enjoy exploring?"
                name="local-interests"
                options={interestOptions}
                values={interests}
                onValuesChange={setInterests}
                required
                error={interestsError ? 'Choose at least one interest to continue.' : undefined}
                invalid={interestsError}
                helperText="Choose at least one. You can select more than one."
                layout="responsive"
                data-testid="group-onboarding-interests"
              />
              {attempted && (gatheringError || interestsError) ? (
                <p role="alert" className="text-sm text-destructive" data-testid="status-onboarding-preferences-error">
                  {gatheringError && interestsError
                    ? 'Choose a gathering style and at least one interest to continue.'
                    : gatheringError
                      ? 'Choose a gathering style to continue.'
                      : 'Choose at least one interest to continue.'}
                </p>
              ) : null}
            </form>
          ) : (
            <div className="space-y-5" data-testid="panel-onboarding-review">
              <ReviewDetails
                headingRef={reviewRef}
                name={name.trim()}
                gathering={gathering}
                interests={interests}
              />
              <p className="text-xs text-muted-foreground">Review only: these details have not been submitted or stored.</p>
            </div>
          )}
        </OnboardingLayout>
      </div>
    </AuroraBackground>
  );
}

function ReviewDetails({
  name,
  gathering,
  interests,
  headingRef,
}: {
  name: string;
  gathering: string;
  interests: string[];
  headingRef?: RefObject<HTMLHeadingElement | null>;
}) {
  return (
    <div className="rounded-xl border bg-card/50 p-4 sm:p-5">
      <h3
        ref={headingRef}
        tabIndex={headingRef ? -1 : undefined}
        className="font-semibold focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
        data-testid="heading-onboarding-review"
      >
        Your local preview details
      </h3>
      <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
        <div className="min-w-0">
          <dt className="font-medium">Name</dt>
          <dd className="mt-1 break-words text-muted-foreground" data-testid="text-onboarding-name">{name}</dd>
        </div>
        <div className="min-w-0">
          <dt className="font-medium">Gathering style</dt>
          <dd className="mt-1 break-words text-muted-foreground" data-testid="text-onboarding-gathering">{findTitle(gatheringOptions, gathering)}</dd>
        </div>
        <div className="min-w-0 sm:col-span-2">
          <dt className="font-medium">Interests</dt>
          <dd className="mt-1 break-words text-muted-foreground" data-testid="text-onboarding-interests">
            {interests.map((value) => findTitle(interestOptions, value)).join(', ')}
          </dd>
        </div>
      </dl>
    </div>
  );
}
