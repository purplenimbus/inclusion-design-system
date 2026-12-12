import { useState } from 'react';
import { Combobox, type ComboboxOption } from '../../components/ui/combobox';

const banks: ComboboxOption[] = [
  { value: '044', label: 'Access Bank', keywords: ['Diamond'] },
  { value: '023', label: 'Citibank Nigeria' },
  { value: '050', label: 'Ecobank Nigeria' },
  { value: '070', label: 'Fidelity Bank' },
  { value: '011', label: 'First Bank of Nigeria', keywords: ['FBN', 'FirstBank'] },
  { value: '214', label: 'First City Monument Bank', keywords: ['FCMB'] },
  { value: '058', label: 'Guaranty Trust Bank', keywords: ['GTB', 'GTBank', 'GTCO'] },
  { value: '030', label: 'Heritage Bank' },
  { value: '301', label: 'Jaiz Bank' },
  { value: '082', label: 'Keystone Bank' },
  { value: '50211', label: 'Kuda Bank', description: 'Microfinance' },
  { value: '999992', label: 'OPay', description: 'Mobile money', keywords: ['Paycom'] },
  { value: '999991', label: 'PalmPay', description: 'Mobile money' },
  { value: '076', label: 'Polaris Bank' },
  { value: '221', label: 'Stanbic IBTC Bank' },
  { value: '068', label: 'Standard Chartered Bank' },
  { value: '232', label: 'Sterling Bank' },
  { value: '032', label: 'Union Bank of Nigeria' },
  { value: '033', label: 'United Bank For Africa', keywords: ['UBA'] },
  { value: '215', label: 'Unity Bank' },
  { value: '035', label: 'Wema Bank', keywords: ['ALAT'] },
  { value: '057', label: 'Zenith Bank' },
];

export default function ComboboxDemo() {
  const [bank, setBank] = useState<string | null>(null);
  const [preset, setPreset] = useState<string | null>('058');

  return (
    <div className="grid max-w-xl gap-8">
      <section className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Searchable list</h3>
        <Combobox label="Bank" options={banks} value={bank} onValueChange={setBank} helperText="Try “gtb”, “uba” or “first”." />
        <p className="text-sm text-muted-foreground">Selected: {bank ?? 'nothing yet'}</p>
      </section>
      <section className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">With a value, small, and an error</h3>
        <Combobox size="sm" label="Bank" options={banks} value={preset} onValueChange={setPreset} />
        <Combobox label="Bank" options={banks} value={null} onValueChange={() => undefined} error="Pick a bank from the list." />
      </section>
      <section className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Loading and disabled</h3>
        <Combobox label="Bank" options={[]} loading value={null} onValueChange={() => undefined} />
        <Combobox label="Bank" options={banks} disabled value="057" onValueChange={() => undefined} />
      </section>
    </div>
  );
}
