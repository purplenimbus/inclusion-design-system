import { useState, type FormEvent } from 'react';
import { BookOpen, CalendarDays, Coffee, HeartHandshake, Sparkles, Users } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Checkbox, CheckboxGroup, Radio, RadioGroup } from '../../components/ui/selection-controls';

const formatOptions = [
  {
    value: 'circle',
    title: 'Conversation circle',
    description: 'A relaxed small-group discussion with a welcoming host.',
    leadingIcon: <Users className="h-5 w-5" />,
  },
  {
    value: 'workshop',
    title: 'Hands-on workshop',
    description: 'Try a creative activity together, with materials provided.',
    leadingIcon: <Sparkles className="h-5 w-5" />,
  },
  {
    value: 'quiet',
    title: 'Quiet co-working',
    description: 'Share a calm space with optional conversation breaks.',
    leadingIcon: <BookOpen className="h-5 w-5" />,
  },
];

const interestOptions = [
  {
    value: 'crafts',
    title: 'Creative projects',
    description: 'Making, drawing, and learning by trying.',
    leadingIcon: <Sparkles className="h-5 w-5" />,
  },
  {
    value: 'coffee',
    title: 'Tea and conversation',
    description: 'A warm drink and an easy way to meet people.',
    leadingIcon: <Coffee className="h-5 w-5" />,
  },
  {
    value: 'welcome',
    title: 'Welcoming new neighbors',
    description: 'Helping everyone feel included from the start.',
    leadingIcon: <HeartHandshake className="h-5 w-5" />,
  },
  {
    value: 'walks',
    title: 'Community walks',
    description: 'A gentle walk together at a comfortable pace.',
    leadingIcon: <Users className="h-5 w-5" />,
    disabled: true,
  },
];

const initialInterests = ['coffee'];

export default function SelectionControlsDemo() {
  const [standaloneChecked, setStandaloneChecked] = useState(true);
  const [standaloneRadio, setStandaloneRadio] = useState('morning');
  const [basicFormat, setBasicFormat] = useState('morning');
  const [basicInterests, setBasicInterests] = useState<string[]>(['creative']);
  const [requiredInterests, setRequiredInterests] = useState<string[]>([]);
  const [requiredAttempted, setRequiredAttempted] = useState(false);
  const [requiredSubmitted, setRequiredSubmitted] = useState(false);
  const [validationFormat, setValidationFormat] = useState('');
  const [formFormat, setFormFormat] = useState('circle');
  const [formInterests, setFormInterests] = useState<string[]>(initialInterests);
  const [submittedValues, setSubmittedValues] = useState<Record<string, string[]> | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const collected: Record<string, string[]> = {};
    formData.forEach((value, key) => {
      collected[key] = [...(collected[key] ?? []), String(value)];
    });
    setSubmittedValues(collected);
  };

  const handleReset = () => {
    setFormFormat('circle');
    setFormInterests(initialInterests);
    setSubmittedValues(null);
  };

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Standalone native controls</h2>
          <p className="text-sm text-muted-foreground">Visible labels, native form semantics, associated help and errors, and a clear unavailable state.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-4">
            <Checkbox
              name="standalone_updates"
              value="yes"
              label="Send me occasional community updates"
              checked={standaloneChecked}
              onChange={(event) => setStandaloneChecked(event.currentTarget.checked)}
              helperText="This is a local example choice."
            />
            <Checkbox
              label="Unavailable checkbox"
              disabled
              defaultChecked
              helperText="Disabled controls cannot be changed."
            />
            <Checkbox
              label="Consent confirmation"
              error="Please review this example before continuing."
              invalid
            />
          </div>
          <div className="space-y-4">
            <Radio
              name="standalone_time"
              value="morning"
              label="Morning gathering"
              checked={standaloneRadio === 'morning'}
              onChange={() => setStandaloneRadio('morning')}
              helperText="Choose one time from this native radio set."
            />
            <Radio
              name="standalone_time"
              value="afternoon"
              label="Afternoon gathering"
              checked={standaloneRadio === 'afternoon'}
              onChange={() => setStandaloneRadio('afternoon')}
            />
            <Radio label="Unavailable radio" disabled />
          </div>
        </div>
      </section>

      <section className="space-y-5 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Selectable groups</h2>
          <p className="text-sm text-muted-foreground">Radio choices select one option; checkbox choices can be selected independently.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <RadioGroup
            legend="Simple gathering time"
            name="basic-time"
            options={[
              { value: 'morning', title: 'Morning' },
              { value: 'afternoon', title: 'Afternoon' },
              { value: 'evening', title: 'Evening', disabled: true },
            ]}
            value={basicFormat}
            onValueChange={setBasicFormat}
            layout="horizontal"
            helperText="Keyboard arrows move between enabled native radio choices."
          />
          <CheckboxGroup
            legend="A few things you enjoy"
            name="basic-interests"
            options={[
              { value: 'creative', title: 'Creative activities' },
              { value: 'conversation', title: 'Conversation' },
              { value: 'outdoors', title: 'Outdoor time', disabled: true },
            ]}
            values={basicInterests}
            onValuesChange={setBasicInterests}
            layout="horizontal"
          />
        </div>
        <p role="status" className="text-sm text-muted-foreground">
          Current choices: time <span className="font-medium text-foreground">{basicFormat}</span>; interests <span className="font-medium text-foreground">{basicInterests.join(', ') || 'none selected'}</span>.
        </p>
      </section>

      <section className="space-y-5 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Icon-and-text choice cards</h2>
          <p className="text-sm text-muted-foreground">Icons are decorative; each option remains fully named by its title and supporting description.</p>
        </div>
        <div className="space-y-6">
          <RadioGroup
            legend="How would you like to gather?"
            options={formatOptions}
            name="preview-format"
            value={formFormat}
            onValueChange={setFormFormat}
            layout="responsive"
            helperText="Select one format. The selected value is also used by the local form below."
          />
          <CheckboxGroup
            legend="What would you like to explore?"
            options={interestOptions}
            name="preview-interests"
            values={formInterests}
            onValuesChange={setFormInterests}
            layout="responsive"
            helperText="Choose any that sound interesting. Community walks are shown as unavailable."
          />
        </div>
        <p role="status" className="text-sm text-muted-foreground">
          Selected format: <span className="font-medium text-foreground">{formatOptions.find((option) => option.value === formFormat)?.title}</span> · Interests: <span className="font-medium text-foreground">{formInterests.map((value) => interestOptions.find((option) => option.value === value)?.title).filter(Boolean).join(', ') || 'none selected'}</span>.
        </p>
        <RadioGroup
          legend="Validation example"
          options={formatOptions.slice(0, 2)}
          value={validationFormat}
          onValueChange={setValidationFormat}
          error={validationFormat ? undefined : 'Choose a gathering format to continue.'}
          invalid={!validationFormat}
          layout="horizontal"
        />
        <Button variant="subtle" onClick={() => setValidationFormat('')}>Reset validation example</Button>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Local form participation</h2>
          <p className="text-sm text-muted-foreground">Submit reads native checked inputs with FormData. Nothing is sent or saved.</p>
        </div>
        <form
          onSubmit={handleSubmit}
          onReset={handleReset}
          className="space-y-5"
          aria-label="Local community gathering form example"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <RadioGroup
              legend="Choose a session format"
              name="session_format"
              value={formFormat}
              onValueChange={setFormFormat}
              options={formatOptions}
              required
              layout="vertical"
            />
            <CheckboxGroup
              legend="Your interests"
              name="community_interest"
              values={formInterests}
              onValuesChange={setFormInterests}
              options={interestOptions}
              layout="vertical"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit">Show submitted values</Button>
            <Button type="reset" variant="subtle">Reset form</Button>
          </div>
        </form>
        {submittedValues ? (
          <div role="status" aria-live="polite" className="space-y-2 rounded-xl border bg-card/50 p-4">
            <h3 className="text-sm font-semibold">Submitted form values</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {Object.entries(submittedValues).map(([key, values]) => (
                <li key={key}><span className="font-medium text-foreground">{key}:</span> {values.join(', ')}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <p className="text-xs leading-relaxed text-muted-foreground">
        All selections and submission feedback on this page are local preview behavior only.
      </p>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Uncontrolled form reset</h2>
          <p className="text-sm text-muted-foreground">Change either group, then use the browser's native form reset to restore the declared defaults.</p>
        </div>
        <form aria-label="Uncontrolled selection reset example" className="space-y-5">
          <RadioGroup
            legend="Uncontrolled session format"
            name="uncontrolled_format"
            defaultValue="circle"
            options={formatOptions}
            layout="vertical"
          />
          <CheckboxGroup
            legend="Uncontrolled interests"
            name="uncontrolled_interest"
            defaultValues={['coffee']}
            options={interestOptions}
            layout="vertical"
          />
          <Button type="reset" variant="subtle">Reset uncontrolled defaults</Button>
        </form>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Required checkbox group</h2>
          <p className="text-sm text-muted-foreground">Submit with no choice to test the native group-level constraint. Selecting any enabled option satisfies it.</p>
        </div>
        <form
          aria-label="Required checkbox group validation example"
          onSubmit={(event) => {
            event.preventDefault();
            setRequiredSubmitted(true);
          }}
          onInvalidCapture={() => setRequiredAttempted(true)}
          onReset={() => {
            setRequiredInterests([]);
            setRequiredAttempted(false);
            setRequiredSubmitted(false);
          }}
          className="space-y-4"
        >
          <CheckboxGroup
            legend="Choose at least one community interest"
            name="required_community_interest"
            options={interestOptions}
            values={requiredInterests}
            onValuesChange={(nextValues) => {
              setRequiredInterests(nextValues);
              setRequiredSubmitted(false);
            }}
            required
            error={requiredAttempted && requiredInterests.every((value) => !interestOptions.some((option) => option.value === value && !option.disabled))
              ? 'Choose at least one available option.'
              : undefined}
            invalid={requiredAttempted && requiredInterests.every((value) => !interestOptions.some((option) => option.value === value && !option.disabled))}
          />
          <div className="flex flex-wrap gap-3">
            <Button type="submit">Check required interests</Button>
            <Button type="reset" variant="subtle">Reset required interests</Button>
          </div>
          {requiredSubmitted ? (
            <p role="status" className="text-sm text-muted-foreground">At least one enabled community interest was accepted.</p>
          ) : null}
        </form>
      </section>
    </div>
  );
}
