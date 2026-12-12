# WeeklyAvailability build contract

## Provenance

WeeklyAvailability is a user-requested derived form control, not a pattern from
the source mockup. It uses existing Inclusion buttons, native time inputs,
semantic colors, and the shared `rounded-md` field radius. It adds no tokens or
dependencies.

## Public API

Import `WeeklyAvailability`, `AVAILABILITY_DAYS`,
`createAvailabilityRange`, `createDefaultWeeklyAvailability`, and
`validateWeeklyAvailability` from
`@purplenimbus/inclusion-design-system/components/ui/weekly-availability`.

`WeeklyAvailability` is controlled with `value: AvailabilityDay[]` and
`onChange`. The seven day IDs are stable lowercase English IDs in
`AVAILABILITY_DAYS`; each value has `{ id, isOpen, ranges }`, and each range has
a stable consumer-owned `{ id, start, end }`. It accepts a `label`, native
fieldset attributes, `disabled`, `readOnly`, and `className`. The helpers
produce weekday defaults (Monday–Friday, 09:00–17:00; weekends closed) and
stable interval IDs for newly created ranges.

The editor displays all seven days even if the provided value omits one; a
missing day is treated as closed and the next edit emits a normalized seven-day
array. Provide a unique `namePrefix` per editor instance when multiple editors
participate in one native form. Each native time input is named with the prefix,
day ID, range ID, and start/end field so it is included in `FormData`.

Open days can contain multiple intervals. Native `input[type=time]` controls
retain browser time editing. Adding a range proposes the hour after the last
range's end where possible, otherwise a useful 09:00–10:00 default. Removing the
last range closes that day; reopening a closed day creates a 09:00–17:00
interval. Removing or adding ranges moves focus to a surviving/new time field,
or to the day toggle when no range remains. Closing/reopening a day also returns
focus to that day's toggle.

`validateWeeklyAvailability(days)` is a pure validator. It reports invalid or
missing `HH:mm` values, end times not later than starts, and same-day overlaps.
Adjacent ranges are valid. Overnight ranges are not inferred, and all days may
be closed. The consumer owns when to validate and must block its Save action
while issues remain; the control presents associated per-range errors but does
not silently rewrite invalid values.

Time-input frames use the shared `FIELD_RADIUS` (`rounded-md`) constant. Times
are local wall-clock values; time-zone policy and persistence belong to
the consumer. No date overrides, calendar scheduling, or backend behavior are
provided. The family story is a local-only example.
