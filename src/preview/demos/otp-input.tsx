import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { OTPCodeInput } from '../../components/ui/otp-input';

export default function OTPInputDemo() {
  const [fourDigitCode, setFourDigitCode] = useState('');
  const [sixDigitCode, setSixDigitCode] = useState('');

  const reset = () => {
    setFourDigitCode('');
    setSixDigitCode('');
  };

  const fourDigitError = fourDigitCode.length > 0 && fourDigitCode.length < 4
    ? 'Enter all four digits to complete this local example.'
    : undefined;

  return (
    <div className="space-y-6">
      <section className="space-y-6 rounded-2xl border bg-card/40 p-5">
        <div>
          <h2 className="text-lg font-semibold">Digit entry examples</h2>
          <p className="text-sm text-muted-foreground">Type, paste, or use supported one-time-code autofill. Arrow keys and Backspace navigation are provided by input-otp.</p>
        </div>
        <OTPCodeInput
          label="Four-digit sample · size sm"
          length={4}
          size="sm"
          value={fourDigitCode}
          onValueChange={setFourDigitCode}
          error={fourDigitError}
          helperText="Local entry only; no code is sent or verified."
        />
        <OTPCodeInput
          label="Six-digit sample · size md"
          length={6}
          size="md"
          value={sixDigitCode}
          onValueChange={setSixDigitCode}
          helperText="Pasting a code fills the corresponding cells."
        />
        <OTPCodeInput
          label="Disabled code field · size lg"
          length={4}
          size="lg"
          disabled
          defaultValue="1234"
          helperText="Static disabled illustration; not a real code."
        />
      </section>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="subtle" onClick={reset}>Reset local code entry</Button>
        <p role="status" className="text-xs text-muted-foreground">
          Preview values: four digits {fourDigitCode.length}/{4}; six digits {sixDigitCode.length}/{6}. No authentication or verification occurs.
        </p>
      </div>
    </div>
  );
}
