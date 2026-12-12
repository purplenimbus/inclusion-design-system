import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { CurrencyInput, Input, NumberInput } from '../../components/ui/input';

export default function InputsDemo() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('sample-password');
  const [quantities, setQuantities] = useState(['0', '5', '']);
  const [amounts, setAmounts] = useState(['12,50', '0.25', '12.50']);
  const fieldSizes = [
    { size: 'sm' as const, name: 'Small' },
    { size: 'md' as const, name: 'Medium' },
    { size: 'lg' as const, name: 'Large' },
  ];

  const reset = () => {
    setName('');
    setEmail('');
    setPassword('sample-password');
    setQuantities(['0', '5', '']);
    setAmounts(['12,50', '0.25', '12.50']);
  };

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Floating text fields · sm / md / lg</h2>
          <p className="text-sm text-muted-foreground">Labels remain associated, float when focused or filled, and keep the value readable.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Input label="Your name · size sm" size="sm" value={name} onChange={(event) => setName(event.currentTarget.value)} required helperText="Required sample field." />
          <Input label="Email address · size md" type="email" size="md" value={email} onChange={(event) => setEmail(event.currentTarget.value)} helperText="Native email semantics are retained." />
          <Input label="Password · size lg" type="password" size="lg" value={password} onChange={(event) => setPassword(event.currentTarget.value)} helperText="Example only; no account is created." />
        </div>
        <Input label="Unavailable field" disabled defaultValue="This field is disabled" />
        <Input label="Sample validation state" value="not-an-email" readOnly type="email" error="Enter a valid email address." />
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Number and currency fields · sm / md / lg</h2>
          <p className="text-sm text-muted-foreground">Number changes stay strings, including an empty string. Currency edits preserve the exact decimal text and caret.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {fieldSizes.map(({ size, name: sizeName }, index) => (
            <NumberInput
              key={`number-${size}`}
              label={`Quantity · ${sizeName} / ${size}`}
              size={size}
              value={quantities[index]}
              onChange={(event) => {
                const nextValue = event.currentTarget.value;
                setQuantities((current) => current.map((item, currentIndex) => currentIndex === index ? nextValue : item));
              }}
              min={0}
              max={20}
              step={0.5}
              helperText={index === 1 ? 'Native min, max, and step apply; clearing stays empty.' : undefined}
            />
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {fieldSizes.map(({ size, name: sizeName }, index) => {
            const hasInvalidAmount = index === 0 && amounts[index] !== '' && !/^-?\d+(?:\.\d+)?$/.test(amounts[index]);
            return (
              <CurrencyInput
                key={`currency-${size}`}
                label={`Amount · ${sizeName} / ${size}`}
                size={size}
                currencyCode="USD"
                value={amounts[index]}
                onChange={(event) => {
                  const nextValue = event.currentTarget.value;
                  setAmounts((current) => current.map((item, currentIndex) => currentIndex === index ? nextValue : item));
                }}
                error={hasInvalidAmount ? 'Use decimal digits and a period; invalid text is not rewritten.' : undefined}
              />
            );
          })}
        </div>
        <p role="status" className="text-sm text-muted-foreground">
          Local number strings: {quantities.map((item) => item === '' ? 'empty' : item).join(' / ')}. Raw USD strings: {amounts.map((item) => JSON.stringify(item)).join(' / ')}.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="subtle" onClick={reset}>Reset sample values</Button>
        <p className="text-xs text-muted-foreground">All input values and examples are local to this preview.</p>
      </div>
    </div>
  );
}
