import { forwardRef, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { InputGroup, InputGroupInput, InputGroupSelect } from './input-group';
import type { FieldSize } from './field-size';

export interface PhoneCountry {
  /** ISO 3166-1 alpha-2 code, e.g. "NG". */
  code: string;
  name: string;
  /** Calling code without the plus, e.g. "234". */
  dial: string;
  /** Digits in a national number, without a leading 0, when it's fixed (Nigeria: 10). */
  length?: number;
  /** How a national number is grouped for display, e.g. [3, 3, 4] for 803 123 4567. */
  groups?: number[];
}

/** A short list: West Africa and the diaspora. Pass `countries` for any other set. */
export const PHONE_COUNTRIES: PhoneCountry[] = [
  { code: 'NG', name: 'Nigeria', dial: '234', length: 10, groups: [3, 3, 4] },
  { code: 'GH', name: 'Ghana', dial: '233', length: 9, groups: [2, 3, 4] },
  { code: 'KE', name: 'Kenya', dial: '254', length: 9, groups: [3, 3, 3] },
  { code: 'ZA', name: 'South Africa', dial: '27', length: 9, groups: [2, 3, 4] },
  { code: 'GB', name: 'United Kingdom', dial: '44', length: 10, groups: [4, 6] },
  { code: 'CA', name: 'Canada', dial: '1', length: 10, groups: [3, 3, 4] },
  { code: 'US', name: 'United States', dial: '1', length: 10, groups: [3, 3, 4] },
];

const flag = (code: string) => code.toUpperCase().replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));

/**
 * Split an E.164 number ("+2348031234567") into its country and national digits. Ambiguous
 * calling codes (+1) resolve to `preferred` when it shares the code, else the first match.
 */
export function parsePhone(value: string | null | undefined, countries: PhoneCountry[] = PHONE_COUNTRIES, preferred?: string) {
  const digits = (value ?? '').replace(/\D/g, '');
  if (!value?.trim().startsWith('+') || !digits) return { country: null as PhoneCountry | null, national: (value ?? '').replace(/\D/g, '') };
  const matches = countries.filter((c) => digits.startsWith(c.dial)).sort((a, b) => b.dial.length - a.dial.length);
  const country = matches.find((c) => c.code === preferred && c.dial === matches[0]?.dial) ?? matches[0] ?? null;

  return { country, national: country ? digits.slice(country.dial.length) : digits };
}

/** National digits (a leading trunk 0 is dropped) plus country -> E.164, or '' when empty. */
export function toE164(country: PhoneCountry, national: string): string {
  const digits = national.replace(/\D/g, '').replace(/^0+/, '');
  return digits ? `+${country.dial}${digits}` : '';
}

function group(digits: string, sizes?: number[]): string {
  if (!sizes) return digits;
  const parts: string[] = [];
  let at = 0;
  for (const size of sizes) {
    if (at >= digits.length) break;
    parts.push(digits.slice(at, at + size));
    at += size;
  }
  if (at < digits.length) parts.push(digits.slice(at));
  return parts.join(' ');
}

export interface PhoneInputProps {
  label: string;
  /** E.164, e.g. "+2348031234567"; '' when empty. */
  value: string;
  onChange: (e164: string, details: { country: PhoneCountry; national: string; complete: boolean }) => void;
  /** Country used when the value is empty or can't be read. Default NG. */
  defaultCountry?: string;
  countries?: PhoneCountry[];
  name?: string;
  size?: FieldSize;
  helperText?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  autoComplete?: string;
}

/**
 * Phone number with a country picker. Accepts what people type ("0803 123 4567",
 * "803-123-4567", a pasted "+234…") and always reports E.164 ("+2348031234567").
 */
export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(function PhoneInput({
  label,
  value,
  onChange,
  defaultCountry = 'NG',
  countries = PHONE_COUNTRIES,
  name,
  size = 'md',
  helperText,
  error,
  disabled,
  required,
  autoComplete = 'tel-national',
}, ref) {
  const fallback = countries.find((c) => c.code === defaultCountry) ?? countries[0];
  const parsed = useMemo(() => parsePhone(value, countries, defaultCountry), [value, countries, defaultCountry]);
  const national = parsed.national;
  // The picked country is kept in state, not re-read from the value: an empty number has no
  // country in it, and +1 is shared by Canada and the US, so re-reading would snap the
  // picker back after every choice.
  const [country, setCountry] = useState<PhoneCountry>(() => parsed.country ?? fallback);

  // What the box shows is what the person typed ("0803", "+44 79"), not a re-render of the
  // stored value: otherwise a leading 0 or a lone "+" would vanish on every keystroke.
  // It's tidied (0 dropped, grouped) on blur, and replaced when the value changes from outside.
  const display = (v: string) => {
    const p = parsePhone(v, countries, defaultCountry);
    return group(p.national, (p.country ?? fallback).groups);
  };
  const [text, setText] = useState(() => display(value));
  const lastEmitted = useRef(value);
  useEffect(() => {
    if (value !== lastEmitted.current) {
      lastEmitted.current = value;
      setText(display(value));
      const from = parsePhone(value, countries, defaultCountry).country;
      if (from) setCountry((current) => (current.dial === from.dial ? current : from));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  function emit(next: PhoneCountry, typed: string) {
    let digits = typed.replace(/\D/g, '');
    // A typed or pasted international number picks its own country.
    if (typed.trim().startsWith('+')) {
      const pasted = parsePhone(typed, countries, next.code);
      if (!pasted.country) return; // still typing the calling code: keep the text, report nothing yet
      next = pasted.country;
      digits = pasted.national;
    }
    digits = digits.replace(/^0+/, '');
    if (next.length) digits = digits.slice(0, next.length);
    setCountry(next);
    const e164 = toE164(next, digits);
    lastEmitted.current = e164;
    onChange(e164, { country: next, national: digits, complete: next.length ? digits.length === next.length : digits.length >= 6 });
  }

  return (
    <InputGroup label={label} size={size} helperText={helperText} error={error} disabled={disabled}>
      <InputGroupSelect
        aria-label={`${label}: country`}
        value={country.code}
        onChange={(event) => {
          const next = countries.find((c) => c.code === event.currentTarget.value) ?? fallback;
          emit(next, national);
          setText(group(national, next.groups));
        }}
        autoComplete="tel-country-code"
      >
        {countries.map((c) => (
          <option key={c.code} value={c.code}>{`${flag(c.code)} +${c.dial}`}</option>
        ))}
      </InputGroupSelect>
      <InputGroupInput
        ref={ref}
        type="tel"
        inputMode="tel"
        autoComplete={autoComplete}
        required={required}
        value={text}
        onChange={(event) => {
          setText(event.currentTarget.value);
          emit(country, event.currentTarget.value);
        }}
        onBlur={() => setText(display(lastEmitted.current))}
      />
      {name ? <input type="hidden" name={name} value={value} /> : null}
    </InputGroup>
  );
});
