# AddressFields

A postal address as separate fields, Nigeria first: street, flat or landmark, area, city and a
searchable **state** picker (36 states + FCT, "Abuja" finds FCT). For other countries it swaps
area for postcode and the state picker for free text.

```tsx
import { AddressFields, EMPTY_ADDRESS, formatAddress, type Address } from "@purplenimbus/inclusion-design-system/components/ui/address-fields";

const [address, setAddress] = useState<Address>(EMPTY_ADDRESS);
<AddressFields value={address} onChange={setAddress} name="address" showCountry />
formatAddress(address); // "12 Woji Road, Woji, Port Harcourt, Rivers"
```

- `Address`: `{ line1, line2?, area?, city, region, postalCode?, country }` (`country` is ISO alpha-2).
- `name` prefixes form names (`address[line1]` …) for plain form posts.
- `errors` takes per-field messages, e.g. from a 422.
- `formatAddress(address, { withCountry })` gives the one-line version for receipts and lists.
