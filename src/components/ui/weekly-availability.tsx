import { useEffect, useId, useRef, useState, type ChangeEvent, type FieldsetHTMLAttributes } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from './button';
import { Checkbox } from './selection-controls';
import { FIELD_RADIUS } from './field-size';
import { cn } from '../../lib/utils';

export const AVAILABILITY_DAYS = [
  { id: 'monday', label: 'Monday' },
  { id: 'tuesday', label: 'Tuesday' },
  { id: 'wednesday', label: 'Wednesday' },
  { id: 'thursday', label: 'Thursday' },
  { id: 'friday', label: 'Friday' },
  { id: 'saturday', label: 'Saturday' },
  { id: 'sunday', label: 'Sunday' },
] as const;

export type AvailabilityDayId = (typeof AVAILABILITY_DAYS)[number]['id'];
export interface AvailabilityRange {
  id: string;
  start: string;
  end: string;
}
export interface AvailabilityDay {
  id: AvailabilityDayId;
  isOpen: boolean;
  ranges: AvailabilityRange[];
}
export type AvailabilityValidationCode = 'required' | 'end-before-start' | 'overlap';
export interface AvailabilityValidationIssue {
  dayId: AvailabilityDayId;
  rangeId?: string;
  code: AvailabilityValidationCode;
  message: string;
}

let rangeSequence = 0;
export function createAvailabilityRange(start = '09:00', end = '17:00'): AvailabilityRange {
  rangeSequence += 1;
  return { id: `availability-range-${rangeSequence}`, start, end };
}

export function createDefaultWeeklyAvailability(openWeekdays = true): AvailabilityDay[] {
  return AVAILABILITY_DAYS.map(({ id }) => ({
    id,
    isOpen: openWeekdays && !['saturday', 'sunday'].includes(id),
    ranges: openWeekdays && !['saturday', 'sunday'].includes(id) ? [createAvailabilityRange()] : [],
  }));
}

/** Validates same-day local wall-clock ranges; adjacent intervals are allowed. */
export function validateWeeklyAvailability(days: AvailabilityDay[]): AvailabilityValidationIssue[] {
  const issues: AvailabilityValidationIssue[] = [];
  for (const day of days) {
    if (!day.isOpen) continue;
    if (day.ranges.length === 0) {
      issues.push({ dayId: day.id, code: 'required', message: 'Add at least one time interval or mark this day closed.' });
      continue;
    }
    const validRanges: Array<{ range: AvailabilityRange; start: number; end: number }> = [];
    for (const range of day.ranges) {
      const startValid = /^([01]\d|2[0-3]):[0-5]\d$/.test(range.start);
      const endValid = /^([01]\d|2[0-3]):[0-5]\d$/.test(range.end);
      if (!startValid || !endValid) {
        issues.push({ dayId: day.id, rangeId: range.id, code: 'required', message: 'Enter a valid start and end time in HH:mm format.' });
        continue;
      }
      const start = Number(range.start.slice(0, 2)) * 60 + Number(range.start.slice(3));
      const end = Number(range.end.slice(0, 2)) * 60 + Number(range.end.slice(3));
      if (end <= start) {
        issues.push({ dayId: day.id, rangeId: range.id, code: 'end-before-start', message: 'End time must be later than start time on the same day.' });
        continue;
      }
      validRanges.push({ range, start, end });
    }
    validRanges.sort((a, b) => a.start - b.start);
    let furthestEnd = -1;
    for (const current of validRanges) {
      if (current.start < furthestEnd) {
        issues.push({ dayId: day.id, rangeId: current.range.id, code: 'overlap', message: 'This interval overlaps another interval on this day.' });
      }
      furthestEnd = Math.max(furthestEnd, current.end);
    }
  }
  return issues;
}

export interface WeeklyAvailabilityProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange'> {
  value: AvailabilityDay[];
  onChange: (days: AvailabilityDay[]) => void;
  label?: string;
  namePrefix?: string;
  disabled?: boolean;
  readOnly?: boolean;
}

interface FocusTarget {
  kind: 'time' | 'day';
  dayId: AvailabilityDayId;
  rangeId?: string;
  field?: 'start' | 'end';
}

/** Controlled, seven-day editor for recurring same-day availability windows. */
export function WeeklyAvailability({
  value,
  onChange,
  label = 'Weekly availability',
  namePrefix = 'weekly-availability',
  disabled = false,
  readOnly = false,
  className,
  ...props
}: WeeklyAvailabilityProps) {
  const [focusTarget, setFocusTarget] = useState<FocusTarget | null>(null);
  const timeRefs = useRef(new Map<string, HTMLInputElement>());
  const dayRefs = useRef(new Map<AvailabilityDayId, HTMLInputElement>());
  const generatedId = useId();
  const days = AVAILABILITY_DAYS.map(({ id }) => value.find((candidate) => candidate.id === id) ?? {
    id, isOpen: false, ranges: [],
  });
  const issues = validateWeeklyAvailability(days);
  const issueFor = (dayId: AvailabilityDayId, rangeId: string) => issues.find((issue) => issue.dayId === dayId && issue.rangeId === rangeId);

  useEffect(() => {
    if (!focusTarget) return;
    if (focusTarget.kind === 'day') dayRefs.current.get(focusTarget.dayId)?.focus();
    else if (focusTarget.rangeId && focusTarget.field) {
      timeRefs.current.get(`${focusTarget.rangeId}-${focusTarget.field}`)?.focus();
    }
    setFocusTarget(null);
  }, [focusTarget, value]);

  const replaceDay = (dayId: AvailabilityDayId, transform: (day: AvailabilityDay) => AvailabilityDay, focus?: FocusTarget) => {
    onChange(days.map((day) => (day.id === dayId ? transform(day) : day)));
    if (focus) setFocusTarget(focus);
  };

  const updateTime = (dayId: AvailabilityDayId, rangeId: string, field: 'start' | 'end', event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.currentTarget.value;
    replaceDay(dayId, (day) => ({
      ...day,
      ranges: day.ranges.map((range) => range.id === rangeId ? { ...range, [field]: nextValue } : range),
    }));
  };

  const toggleDay = (day: AvailabilityDay, checked: boolean) => {
    const ranges = checked ? [createAvailabilityRange()] : [];
    replaceDay(day.id, (current) => ({ ...current, isOpen: checked, ranges }), { kind: 'day', dayId: day.id });
  };

  const addRange = (day: AvailabilityDay) => {
    const previous = day.ranges[day.ranges.length - 1];
    const previousEndValid = previous ? /^([01]\d|2[0-3]):[0-5]\d$/.test(previous.end) : false;
    const startHour = previousEndValid ? Number(previous.end.slice(0, 2)) : 9;
    const startMinute = previousEndValid ? previous.end.slice(3) : '00';
    const previousStart = `${String(startHour).padStart(2, '0')}:${startMinute}`;
    const previousStartMinutes = startHour * 60 + Number(startMinute);
    const suggestedStart = previousStartMinutes <= 22 * 60 + 59 ? previousStart : '09:00';
    const startMinutes = Number(suggestedStart.slice(0, 2)) * 60 + Number(suggestedStart.slice(3));
    const suggestedEnd = startMinutes + 60 <= 23 * 60 + 59
      ? `${String(Math.floor((startMinutes + 60) / 60)).padStart(2, '0')}:${String((startMinutes + 60) % 60).padStart(2, '0')}`
      : '17:00';
    const added = createAvailabilityRange(suggestedStart, suggestedEnd);
    replaceDay(day.id, (current) => ({ ...current, isOpen: true, ranges: [...current.ranges, added] }), {
      kind: 'time', dayId: day.id, rangeId: added.id, field: 'start',
    });
  };

  const removeRange = (day: AvailabilityDay, rangeIndex: number) => {
    const nextRanges = day.ranges.filter((_, index) => index !== rangeIndex);
    const nextFocusRange = nextRanges[Math.min(rangeIndex, nextRanges.length - 1)];
    replaceDay(day.id, (current) => ({ ...current, ranges: nextRanges, isOpen: nextRanges.length > 0 }), nextFocusRange
      ? { kind: 'time', dayId: day.id, rangeId: nextFocusRange.id, field: 'start' }
      : { kind: 'day', dayId: day.id });
  };

  return (
    <fieldset
      disabled={disabled}
      aria-label={label}
      className={cn('min-w-0 space-y-3', className)}
      {...props}
    >
      <legend className="text-lg font-semibold">{label}</legend>
      <p className="text-sm leading-relaxed text-muted-foreground">Times use the consumer’s local time zone and represent same-day wall-clock hours. Overnight intervals are not inferred.</p>
      <div className="overflow-hidden rounded-2xl border bg-card/50">
        {AVAILABILITY_DAYS.map((dayDefinition) => {
          const day = days.find((candidate) => candidate.id === dayDefinition.id)!;
          const dayIssues = issues.filter((issue) => issue.dayId === day.id);
          const dayLevelIssue = dayIssues.find((issue) => !issue.rangeId);
          const dayLabelId = `${generatedId}-${day.id}-label`;
          const dayErrorId = `${generatedId}-${day.id}-error`;
          return (
            <section key={day.id} aria-labelledby={dayLabelId} className="space-y-3 border-b p-4 last:border-b-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 id={dayLabelId} className="text-base font-semibold">{dayDefinition.label}</h3>
                <Checkbox
                  ref={(node) => {
                    if (node) dayRefs.current.set(day.id, node);
                    else dayRefs.current.delete(day.id);
                  }}
                  label={day.isOpen ? 'Open' : 'Closed'}
                  checked={day.isOpen}
                  disabled={disabled || readOnly}
                  onChange={(event) => toggleDay(day, event.currentTarget.checked)}
                  aria-label={`${dayDefinition.label} availability`}
                  aria-invalid={Boolean(dayLevelIssue) || undefined}
                  aria-describedby={dayLevelIssue ? dayErrorId : undefined}
                  data-testid={`availability-day-${day.id}`}
                />
              </div>
              {day.isOpen ? (
                <div className="space-y-3">
                  {dayLevelIssue ? <p id={dayErrorId} role="alert" className="text-sm text-destructive">{dayLevelIssue.message}</p> : null}
                  {day.ranges.map((range, index) => {
                    const issue = issueFor(day.id, range.id);
                    const errorId = `${generatedId}-${day.id}-${range.id}-error`;
                    return (
                      <div key={range.id} className="flex flex-wrap items-end gap-3 rounded-xl border bg-background/70 p-3">
                        <p className="basis-full text-xs font-medium text-muted-foreground sm:basis-auto sm:self-center">
                          {dayDefinition.label} · interval {index + 1}
                        </p>
                        {(['start', 'end'] as const).map((field) => (
                          <label key={field} className="min-w-0 flex-1 space-y-1">
                            <span className="block text-xs font-medium text-muted-foreground">{field === 'start' ? 'From' : 'To'}</span>
                            <input
                              ref={(node) => {
                                const key = `${range.id}-${field}`;
                                if (node) timeRefs.current.set(key, node);
                                else timeRefs.current.delete(key);
                              }}
                              type="time"
                              required
                              name={`${namePrefix}[${day.id}][${range.id}][${field}]`}
                              value={range[field]}
                              disabled={disabled || readOnly}
                              onChange={(event) => updateTime(day.id, range.id, field, event)}
                              aria-label={`${dayDefinition.label}, interval ${index + 1}, ${field === 'start' ? 'start time' : 'end time'}`}
                              aria-invalid={Boolean(issue) || undefined}
                              aria-describedby={issue ? errorId : undefined}
                              className={cn('block min-h-12 w-full border border-input bg-card px-3 py-2 text-base text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60', FIELD_RADIUS)}
                              data-testid={`availability-${day.id}-${range.id}-${field}`}
                            />
                          </label>
                        ))}
                        <Button
                          variant="ghost"
                          iconOnly
                          aria-label={`Remove ${dayDefinition.label} interval ${index + 1}`}
                          disabled={disabled || readOnly}
                          onClick={() => removeRange(day, index)}
                          data-testid={`availability-remove-${day.id}-${index + 1}`}
                        >
                          <X className="size-4" />
                        </Button>
                        {issue ? <p id={errorId} role="alert" className="basis-full text-sm text-destructive">{issue.message}</p> : null}
                      </div>
                    );
                  })}
                  {dayIssues.length > 0 ? (
                    <p className="text-xs text-muted-foreground" role="status">{dayIssues.length} {dayIssues.length === 1 ? 'issue' : 'issues'} in {dayDefinition.label}.</p>
                  ) : null}
                  <Button
                    variant="subtle"
                    leadingIcon={<Plus className="size-4" />}
                    disabled={disabled || readOnly}
                    onClick={() => addRange(day)}
                    data-testid={`availability-add-${day.id}`}
                  >
                    Add interval
                  </Button>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Unavailable</p>
              )}
            </section>
          );
        })}
      </div>
    </fieldset>
  );
}
