import { forwardRef, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { FIELD_RADIUS, type FieldSize } from './field-size';

export interface ComboboxOption {
  value: string;
  label: string;
  /** Optional second line, also searched (a code, a short name). */
  description?: string;
  /** Extra words to match on but not show ("GTB", "GTBank" for Guaranty Trust Bank). */
  keywords?: string[];
  disabled?: boolean;
}

export interface ComboboxProps {
  label: string;
  options: ComboboxOption[];
  /** The selected option's value; '' or null for none. */
  value: string | null;
  onValueChange: (value: string | null, option: ComboboxOption | null) => void;
  /** Submits the value with a form (a hidden input). */
  name?: string;
  id?: string;
  size?: FieldSize;
  placeholder?: string;
  helperText?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  /** Shown while options are loading, instead of "No matches". */
  loading?: boolean;
  emptyMessage?: ReactNode;
  /** Most rows to render at once; typing narrows the rest. */
  maxResults?: number;
  containerClassName?: string;
}

/** Lowercase, strip accents and punctuation, so "guaranty-trust" finds "Guaranty Trust". */
function normalize(text: string): string {
  return text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

/** Rank: label starts with the query, then a word in the label does, then anywhere in label/description/keywords. */
export function filterOptions(options: ComboboxOption[], query: string): ComboboxOption[] {
  const q = normalize(query);
  if (!q) return options;
  const scored: [number, number, ComboboxOption][] = [];
  options.forEach((option, index) => {
    const label = normalize(option.label);
    const extra = normalize([option.description ?? '', ...(option.keywords ?? [])].join(' '));
    const score = label.startsWith(q) ? 0
      : ` ${label}`.includes(` ${q}`) ? 1
      : label.includes(q) ? 2
      : extra.includes(q) ? 3
      : -1;
    if (score >= 0) scored.push([score, index, option]);
  });
  return scored.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([, , option]) => option);
}

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  const at = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-sm bg-transparent font-semibold text-foreground">{text.slice(at, at + q.length)}</mark>
      {text.slice(at + q.length)}
    </>
  );
}

/**
 * A searchable single-select for long lists (banks, countries, products). Type to filter,
 * arrow keys to move, Enter to pick, Escape to close. Follows the ARIA combobox pattern and
 * matches Input's floating label.
 */
export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(function Combobox({
  label,
  options,
  value,
  onValueChange,
  name,
  id,
  size = 'md',
  placeholder,
  helperText,
  error,
  disabled = false,
  required = false,
  loading = false,
  emptyMessage = 'No matches',
  maxResults = 50,
  containerClassName,
}, ref) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const listId = `${fieldId}-list`;
  const helperId = `${fieldId}-helper`;
  const errorId = `${fieldId}-error`;
  const selected = useMemo(() => options.find((o) => o.value === value) ?? null, [options, value]);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // While open, the box shows what's typed; closed, it shows the chosen option.
  const text = open ? query : selected?.label ?? '';
  const matches = useMemo(() => filterOptions(options, query), [options, query]);
  const shown = matches.slice(0, maxResults);
  const floats = focused || open || Boolean(text) || Boolean(placeholder);
  const sizes: Record<FieldSize, { input: string; label: string; floated: string }> = {
    sm: { input: 'h-12 text-sm', label: 'text-sm', floated: 'pt-5 pb-1' },
    md: { input: 'h-14 text-base', label: 'text-base', floated: 'pt-6 pb-1' },
    lg: { input: 'h-16 text-lg', label: 'text-lg', floated: 'pt-7 pb-1' },
  };

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  function openList() {
    if (disabled) return;
    setQuery('');
    const at = shown.findIndex((o) => o.value === value);
    setActive(Math.max(0, at));
    setOpen(true);
  }

  function choose(option: ComboboxOption | null) {
    if (option?.disabled) return;
    onValueChange(option?.value ?? null, option);
    setOpen(false);
    setQuery('');
  }

  function move(step: number) {
    if (!shown.length) return;
    let next = active;
    for (let i = 0; i < shown.length; i++) {
      next = (next + step + shown.length) % shown.length;
      if (!shown[next].disabled) break;
    }
    setActive(next);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) openList();
      else move(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Enter' && open) {
      event.preventDefault();
      if (shown[active]) choose(shown[active]);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
      setQuery('');
    } else if (event.key === 'Tab' && open) {
      setOpen(false);
    } else if (event.key === 'Home' && open) {
      event.preventDefault();
      setActive(0);
    } else if (event.key === 'End' && open) {
      event.preventDefault();
      setActive(Math.max(0, shown.length - 1));
    }
  }

  const describedBy = [helperText ? helperId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div ref={rootRef} className={cn('relative w-full', containerClassName)}>
      <div className="relative">
        <input
          ref={ref}
          id={fieldId}
          type="text"
          role="combobox"
          autoComplete="off"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && shown[active] ? `${fieldId}-opt-${active}` : undefined}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          aria-required={required || undefined}
          disabled={disabled}
          placeholder={placeholder ?? ' '}
          value={text}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
            if (!open) setOpen(true);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onClick={() => (open ? undefined : openList())}
          onKeyDown={onKeyDown}
          className={cn(
            'peer block w-full border bg-card/50 pl-4 pr-10 text-foreground placeholder:text-muted-foreground/60 transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            FIELD_RADIUS,
            sizes[size].input,
            floats ? sizes[size].floated : 'py-2',
            error ? 'border-destructive' : 'border-input',
          )}
        />
        <label
          htmlFor={fieldId}
          className={cn(
            'pointer-events-none absolute left-3 z-10 -translate-y-1/2 text-muted-foreground transition-all duration-150 motion-reduce:transition-none',
            sizes[size].label,
            floats ? 'top-1 translate-y-0 text-xs' : 'top-1/2',
          )}
        >
          {label}
        </label>
        <button
          type="button"
          tabIndex={-1}
          aria-label={open ? `Close ${label} list` : `Open ${label} list`}
          disabled={disabled}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => (open ? setOpen(false) : openList())}
          className="absolute inset-y-0 right-0 grid w-10 place-items-center text-muted-foreground hover:text-foreground disabled:opacity-50"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true" className={cn('size-4 transition-transform motion-reduce:transition-none', open && 'rotate-180')}>
            <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      {name ? <input type="hidden" name={name} value={value ?? ''} required={required} /> : null}

      {open ? (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={label}
          className="absolute z-50 mt-1 max-h-72 w-full overflow-auto rounded-xl border border-border bg-card p-1 shadow-lg"
        >
          {loading ? (
            <li className="px-3 py-2 text-sm text-muted-foreground">Loading…</li>
          ) : shown.length === 0 ? (
            <li className="px-3 py-2 text-sm text-muted-foreground">{emptyMessage}</li>
          ) : (
            shown.map((option, index) => (
              <li
                key={option.value}
                id={`${fieldId}-opt-${index}`}
                data-index={index}
                role="option"
                aria-selected={option.value === value}
                aria-disabled={option.disabled || undefined}
                onMouseDown={(event) => event.preventDefault()}
                onMouseMove={() => setActive(index)}
                onClick={() => choose(option)}
                className={cn(
                  'flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm',
                  index === active && 'bg-muted',
                  option.disabled && 'cursor-not-allowed opacity-50',
                )}
              >
                <span className="min-w-0">
                  <span className="block truncate"><Highlight text={option.label} query={query} /></span>
                  {option.description ? <span className="block truncate text-xs text-muted-foreground">{option.description}</span> : null}
                </span>
                {option.value === value ? (
                  <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 shrink-0">
                    <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
              </li>
            ))
          )}
          {!loading && matches.length > shown.length ? (
            <li className="px-3 py-2 text-xs text-muted-foreground">{matches.length - shown.length} more: keep typing to narrow it down</li>
          ) : null}
        </ul>
      ) : null}

      {helperText ? <p id={helperId} className="mt-2 text-xs leading-relaxed text-muted-foreground">{helperText}</p> : null}
      {error ? <p id={errorId} className="mt-1 text-xs leading-relaxed text-destructive">{error}</p> : null}
    </div>
  );
});
