import { type ReactNode } from 'react';
import { Combobox } from './combobox';
import { Input } from './input';
import type { FieldSize } from './field-size';

export interface Address {
  line1: string;
  line2?: string;
  /** Area or neighbourhood (Woji, Lekki Phase 1). */
  area?: string;
  city: string;
  /** State, province or county. */
  region: string;
  postalCode?: string;
  /** ISO 3166-1 alpha-2. */
  country: string;
}

export const EMPTY_ADDRESS: Address = { line1: '', line2: '', area: '', city: '', region: '', postalCode: '', country: 'NG' };

/** Nigeria's 36 states and the FCT. */
export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta',
  'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi',
  'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto',
  'Taraba', 'Yobe', 'Zamfara',
];

const COUNTRIES = [
  { code: 'NG', name: 'Nigeria' }, { code: 'GH', name: 'Ghana' }, { code: 'KE', name: 'Kenya' },
  { code: 'ZA', name: 'South Africa' }, { code: 'GB', name: 'United Kingdom' }, { code: 'CA', name: 'Canada' },
  { code: 'US', name: 'United States' },
];

/** One line for receipts and lists: "12 Woji Road, Woji, Port Harcourt, Rivers". */
export function formatAddress(address: Partial<Address> | null | undefined, { withCountry = false } = {}): string {
  if (!address) return '';
  const country = COUNTRIES.find((c) => c.code === address.country)?.name ?? address.country;
  return [address.line1, address.line2, address.area, address.city, [address.region, address.postalCode].filter(Boolean).join(' '), withCountry ? country : null]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(', ');
}

export interface AddressFieldsProps {
  value: Address;
  onChange: (address: Address) => void;
  /** Prefix for the inputs' names in a form: name="address[line1]" etc. */
  name?: string;
  size?: FieldSize;
  disabled?: boolean;
  /** Errors per field, e.g. from a 422 response. */
  errors?: Partial<Record<keyof Address, ReactNode>>;
  /** Show the country picker (otherwise fixed to value.country). */
  showCountry?: boolean;
}

/**
 * A postal address as separate fields, laid out for Nigerian addresses first (area, city,
 * state picker) and working for other countries (postcode, free-text region).
 */
export function AddressFields({ value, onChange, name, size = 'md', disabled, errors = {}, showCountry = false }: AddressFieldsProps) {
  const set = <K extends keyof Address>(key: K, next: Address[K]) => onChange({ ...value, [key]: next });
  const field = (key: keyof Address) => (name ? `${name}[${key}]` : undefined);
  const nigeria = value.country === 'NG';

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Input containerClassName="sm:col-span-2" size={size} label="Street address" name={field('line1')} autoComplete="address-line1"
        value={value.line1} onChange={(e) => set('line1', e.currentTarget.value)} disabled={disabled} error={errors.line1} />
      <Input containerClassName="sm:col-span-2" size={size} label="Flat, floor or landmark (optional)" name={field('line2')} autoComplete="address-line2"
        value={value.line2 ?? ''} onChange={(e) => set('line2', e.currentTarget.value)} disabled={disabled} error={errors.line2} />
      {nigeria ? (
        <Input size={size} label="Area (optional)" name={field('area')} autoComplete="address-level3"
          value={value.area ?? ''} onChange={(e) => set('area', e.currentTarget.value)} disabled={disabled} error={errors.area} />
      ) : (
        <Input size={size} label="Postcode" name={field('postalCode')} autoComplete="postal-code"
          value={value.postalCode ?? ''} onChange={(e) => set('postalCode', e.currentTarget.value)} disabled={disabled} error={errors.postalCode} />
      )}
      <Input size={size} label="City or town" name={field('city')} autoComplete="address-level2"
        value={value.city} onChange={(e) => set('city', e.currentTarget.value)} disabled={disabled} error={errors.city} />
      {nigeria ? (
        <Combobox size={size} label="State" name={field('region')} value={value.region || null} disabled={disabled} error={errors.region}
          options={NIGERIAN_STATES.map((s) => ({ value: s, label: s, keywords: s === 'FCT' ? ['Abuja', 'Federal Capital Territory'] : undefined }))}
          onValueChange={(next) => set('region', next ?? '')} />
      ) : (
        <Input size={size} label="State, province or county" name={field('region')} autoComplete="address-level1"
          value={value.region} onChange={(e) => set('region', e.currentTarget.value)} disabled={disabled} error={errors.region} />
      )}
      {showCountry ? (
        <Combobox size={size} label="Country" name={field('country')} value={value.country} disabled={disabled} error={errors.country}
          options={COUNTRIES.map((c) => ({ value: c.code, label: c.name }))}
          onValueChange={(next) => onChange({ ...value, country: next ?? 'NG', region: '' })} />
      ) : null}
    </div>
  );
}
