import { useState } from 'react';
import { AddressFields, EMPTY_ADDRESS, formatAddress, type Address } from '../../components/ui/address-fields';
import { PhoneInput } from '../../components/ui/phone-input';

export default function ContactFieldsDemo() {
  const [phone, setPhone] = useState('+2348031234567');
  const [empty, setEmpty] = useState('');
  const [complete, setComplete] = useState(true);
  const [address, setAddress] = useState<Address>({ ...EMPTY_ADDRESS, line1: '12 Woji Road', area: 'Woji', city: 'Port Harcourt', region: 'Rivers' });
  const [abroad, setAbroad] = useState<Address>({ ...EMPTY_ADDRESS, country: 'GB' });

  return (
    <div className="grid max-w-2xl gap-10">
      <section className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Phone number</h3>
        <PhoneInput label="Phone number" value={phone} onChange={(v, d) => { setPhone(v); setComplete(d.complete); }}
          helperText="Type 0803…, 803… or paste +234…; it's stored as E.164." error={complete ? undefined : 'That number looks too short.'} />
        <p className="font-mono text-sm text-muted-foreground">value: {JSON.stringify(phone)}</p>
        <PhoneInput label="Phone number (empty, defaults to Canada)" defaultCountry="CA" value={empty} onChange={(v) => setEmpty(v)} size="sm" />
      </section>
      <section className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Address (Nigeria)</h3>
        <AddressFields value={address} onChange={setAddress} />
        <p className="text-sm text-muted-foreground">One line: {formatAddress(address) || '—'}</p>
      </section>
      <section className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Address with a country picker</h3>
        <AddressFields value={abroad} onChange={setAbroad} showCountry />
      </section>
    </div>
  );
}
