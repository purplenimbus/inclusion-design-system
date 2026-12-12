import { useState, type FormEvent } from 'react';
import { Button } from '../../components/ui/button';
import {
  createDefaultWeeklyAvailability,
  validateWeeklyAvailability,
  WeeklyAvailability,
  type AvailabilityDay,
} from '../../components/ui/weekly-availability';

export default function WeeklyAvailabilityDemo() {
  const [initialDays] = useState(() => createDefaultWeeklyAvailability());
  const [days, setDays] = useState<AvailabilityDay[]>(initialDays);
  const [savedDays, setSavedDays] = useState<AvailabilityDay[]>(initialDays);
  const [feedback, setFeedback] = useState('Adjust an interval, then save this local example.');
  const issues = validateWeeklyAvailability(days);
  const dirty = JSON.stringify(days) !== JSON.stringify(savedDays);

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationIssues = validateWeeklyAvailability(days);
    if (validationIssues.length) {
      setFeedback(`Not saved: fix ${validationIssues.length} time ${validationIssues.length === 1 ? 'issue' : 'issues'} first.`);
      return;
    }
    setSavedDays(days);
    setFeedback('Availability saved in this local preview.');
  };

  const cancel = () => {
    setDays(savedDays);
    setFeedback('Unsaved availability changes were discarded.');
  };

  const reset = () => {
    const defaults = createDefaultWeeklyAvailability();
    setDays(defaults);
    setSavedDays(defaults);
    setFeedback('Weekday hours restored in this local preview.');
  };

  return (
    <div className="space-y-5">
      <form noValidate onSubmit={save} className="space-y-5" aria-label="Local weekly availability example" data-testid="weekly-availability-form">
        <WeeklyAvailability
          value={days}
          onChange={setDays}
          label="Weekly availability"
          data-testid="weekly-availability"
        />
        <div className="flex flex-wrap items-center gap-3 border-t pt-5">
          <Button type="submit" disabled={!dirty || issues.length > 0} data-testid="availability-save">Save availability</Button>
          <Button type="button" variant="subtle" onClick={cancel} disabled={!dirty} data-testid="availability-cancel">Cancel</Button>
          <Button type="button" variant="ghost" onClick={reset} data-testid="availability-reset">Reset sample</Button>
          {issues.length > 0 ? <p role="alert" className="basis-full text-sm text-destructive" data-testid="availability-validation-summary">Fix {issues.length} time {issues.length === 1 ? 'issue' : 'issues'} before saving.</p> : null}
        </div>
      </form>
      <p role="status" aria-live="polite" className="text-sm text-muted-foreground" data-testid="availability-save-status">{feedback}</p>
      <p className="text-xs text-muted-foreground">Local-only example. Each interval is a same-day local wall-clock range; time zone policy belongs to the consuming product. All days may be marked unavailable.</p>
    </div>
  );
}
