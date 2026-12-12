import { useState } from 'react';
import { Button } from '../../components/ui/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupSelect,
} from '../../components/ui/input-group';

const sizeExamples = [
  { size: 'sm' as const, name: 'Small' },
  { size: 'md' as const, name: 'Medium' },
  { size: 'lg' as const, name: 'Large' },
];

export default function InputGroupsDemo() {
  const [prefix, setPrefix] = useState('');
  const [suffix, setSuffix] = useState('neighborhood');
  const [currency, setCurrency] = useState('USD');
  const [currencyAmount, setCurrencyAmount] = useState('12.50');
  const [query, setQuery] = useState('');
  const [searchMessage, setSearchMessage] = useState('Search the sample directory.');
  const [mixedValue, setMixedValue] = useState('4');
  const [unit, setUnit] = useState('hours');
  const [mixedMessage, setMixedMessage] = useState('Choose a unit and preview a local sample.');
  const [validationValue, setValidationValue] = useState('abc');
  const [validationMessage, setValidationMessage] = useState('Use at least four characters.');
  const [copyMessage, setCopyMessage] = useState('Copy sample text to test this local action.');

  const copySample = async () => {
    if (!navigator.clipboard?.writeText) {
      setCopyMessage('Clipboard access is unavailable in this browser context. No text was copied.');
      return;
    }
    try {
      await navigator.clipboard.writeText(prefix || 'Shared gathering');
      setCopyMessage('Sample text copied to the clipboard.');
    } catch {
      setCopyMessage('Clipboard access was denied. No text was copied.');
    }
  };

  const reset = () => {
    setPrefix('');
    setSuffix('neighborhood');
    setCurrency('USD');
    setCurrencyAmount('12.50');
    setQuery('');
    setSearchMessage('Search the sample directory.');
    setMixedValue('4');
    setUnit('hours');
    setMixedMessage('Choose a unit and preview a local sample.');
    setValidationValue('abc');
    setValidationMessage('Use at least four characters.');
    setCopyMessage('Copy sample text to test this local action.');
  };

  const searchSamples = () => {
    const items = ['Community garden', 'Welcome circle', 'Shared kitchen'];
    const matches = items.filter((item) => item.toLowerCase().includes(query.trim().toLowerCase()));
    setSearchMessage(query.trim()
      ? matches.length
        ? `Sample matches: ${matches.join(', ')}.`
        : 'No sample entries match that text.'
      : `Sample entries: ${items.join(', ')}.`);
  };

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Text addons · sm / md / lg</h2>
          <p className="text-sm text-muted-foreground">Segments share one outline and divider; the editable label floats on focus or when filled.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {sizeExamples.map(({ size, name }) => (
            <InputGroup key={size} label={`Community site · ${name}`} size={size} helperText={size === 'md' ? 'Labels remain associated with the editable segment.' : undefined}>
              <InputGroupAddon>https://</InputGroupAddon>
              <InputGroupInput
                type="text"
                required
                value={prefix}
                onChange={(event) => setPrefix(event.currentTarget.value)}
              />
              <InputGroupAddon>.org</InputGroupAddon>
            </InputGroup>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <InputGroup label="Neighborhood site name" size="sm" className="min-w-0 flex-1">
            <InputGroupInput value={suffix} onChange={(event) => setSuffix(event.currentTarget.value)} />
            <InputGroupAddon>.org</InputGroupAddon>
          </InputGroup>
          <Button variant="subtle" onClick={() => setSuffix('neighborhood')}>Reset suffix</Button>
        </div>
        <p className="text-xs text-muted-foreground">Required URL-like fields are visual samples only; nothing is validated or submitted.</p>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Dropdown-led amount example · sm / md / lg</h2>
          <p className="text-sm text-muted-foreground">The native selector changes the displayed code only. It does not convert the unchanged sample amount.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {sizeExamples.map(({ size, name }) => (
            <InputGroup key={size} label={`Sample amount · ${name}`} size={size} helperText={size === 'md' ? 'Sample-only: changing the code does not convert this value.' : undefined}>
              <InputGroupSelect aria-label={`Currency code · ${name}`} value={currency} onChange={(event) => setCurrency(event.currentTarget.value)}>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="CAD">CAD</option>
              </InputGroupSelect>
              <InputGroupInput
                inputMode="decimal"
                value={currencyAmount}
                onChange={(event) => setCurrencyAmount(event.currentTarget.value)}
              />
            </InputGroup>
          ))}
        </div>
        <p role="status" className="text-sm text-muted-foreground">Selected code: {currency}. Raw sample string: {JSON.stringify(currencyAmount)}. No conversion is performed.</p>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Action segments</h2>
          <p className="text-sm text-muted-foreground">Buttons have their own accessible names and work only with local sample data.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <InputGroup label="Text to copy" size="md" helperText={copyMessage}>
              <InputGroupInput value={prefix || 'Shared gathering'} readOnly />
              <InputGroupButton onClick={copySample}>Copy sample</InputGroupButton>
            </InputGroup>
            <p role="status" className="text-xs text-muted-foreground">{copyMessage}</p>
          </div>
          <div className="space-y-2">
            <InputGroup label="Search sample directory" size="md" helperText="Search runs against three local example names.">
              <InputGroupInput value={query} onChange={(event) => setQuery(event.currentTarget.value)} />
              <InputGroupButton onClick={searchSamples}>Search</InputGroupButton>
            </InputGroup>
            <p role="status" className="text-xs text-muted-foreground">{searchMessage}</p>
          </div>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Combined dropdown, input, and action</h2>
          <p className="text-sm text-muted-foreground">Selection and preview update local text only; no calculation or backend action is implied.</p>
        </div>
        <InputGroup label="Sample duration" size="lg" helperText="Choose a unit, edit the raw value, then show a local sample summary.">
          <InputGroupSelect aria-label="Duration unit" value={unit} onChange={(event) => setUnit(event.currentTarget.value)}>
            <option value="minutes">Minutes</option>
            <option value="hours">Hours</option>
            <option value="days">Days</option>
          </InputGroupSelect>
          <InputGroupInput inputMode="decimal" value={mixedValue} onChange={(event) => setMixedValue(event.currentTarget.value)} />
          <InputGroupButton onClick={() => setMixedMessage(`Sample selection: ${mixedValue || 'empty'} ${unit}.`)}>Preview</InputGroupButton>
        </InputGroup>
        <p role="status" className="text-sm text-muted-foreground">{mixedMessage}</p>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Disabled and error states</h2>
          <p className="text-sm text-muted-foreground">Disabled groups disable every child control, including native select options; error text is associated with the input.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <InputGroup label="Unavailable sample" disabled helperText="All segments are disabled together.">
            <InputGroupAddon>Ref</InputGroupAddon>
            <InputGroupInput defaultValue="Read only by availability" />
            <InputGroupSelect aria-label="Unavailable sample option" defaultValue="one">
              <option value="one">Option one</option>
              <option value="two" disabled>Disabled option</option>
            </InputGroupSelect>
            <InputGroupButton>Unavailable</InputGroupButton>
          </InputGroup>
          <InputGroup
            label="Sample code"
            error={validationMessage.startsWith('Use') ? validationMessage : undefined}
            invalid={validationMessage.startsWith('Use')}
          >
            <InputGroupAddon>#</InputGroupAddon>
            <InputGroupInput value={validationValue} onChange={(event) => setValidationValue(event.currentTarget.value)} />
            <InputGroupButton aria-label="Check sample code" onClick={() => {
              setValidationMessage(validationValue.trim().length >= 4
                ? 'Sample code meets the four-character length rule.'
                : 'Use at least four characters.');
            }}>Check</InputGroupButton>
          </InputGroup>
          <p role="status" className="mt-2 text-xs text-muted-foreground">{validationMessage}</p>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="subtle" onClick={reset}>Reset sample values</Button>
        <p className="text-xs text-muted-foreground">All values, search results, clipboard messages, and previews are local samples.</p>
      </div>
    </div>
  );
}
