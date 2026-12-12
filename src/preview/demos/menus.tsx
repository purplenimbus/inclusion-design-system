import { useState } from 'react';
import { CalendarDays, Check, ChevronDown, Clock3, Leaf, MapPin, RotateCcw, UsersRound } from 'lucide-react';
import { Button } from '../../components/ui/button';
import {
  DropdownFilterChip,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  FilterChip,
  MenuToggleGroup,
  MenuToggleItem,
  MenuCountIndicator,
  MenuDotIndicator,
  MenuNavigation,
} from '../../components/ui/menus';

const spaces = [
  { name: 'Community garden', neighborhood: 'North', kind: 'Outdoor', time: 'Afternoon' },
  { name: 'Shared kitchen', neighborhood: 'Central', kind: 'Indoor', time: 'Evening' },
  { name: 'Welcome circle', neighborhood: 'North', kind: 'Indoor', time: 'Morning' },
  { name: 'Open-air reading room', neighborhood: 'South', kind: 'Outdoor', time: 'Afternoon' },
];

const neighborhoodOptions = [
  { value: 'North', label: 'North' },
  { value: 'Central', label: 'Central' },
  { value: 'South', label: 'South' },
];

export default function MenusDemo() {
  const [message, setMessage] = useState('Choose a menu action or adjust the filters to explore local sample spaces.');
  const [meetingType, setMeetingType] = useState('gathering');
  const [menuSelection, setMenuSelection] = useState('spaces');
  const [iconSelection, setIconSelection] = useState('spaces');
  const [navigationSelection, setNavigationSelection] = useState('spaces');
  const [communityStatus, setCommunityStatus] = useState('Gatherings are open for local exploration.');
  const [outdoorOnly, setOutdoorOnly] = useState(false);
  const [iconFilter, setIconFilter] = useState(false);
  const [neighborhoods, setNeighborhoods] = useState<string[]>([]);
  const [timeOfDay, setTimeOfDay] = useState<string[]>([]);
  const [iconDropdownOpen, setIconDropdownOpen] = useState(
    () => new URLSearchParams(window.location.search).get('dropdown') === 'open',
  );

  const filteredSpaces = spaces.filter((space) =>
    (!outdoorOnly || space.kind === 'Outdoor')
    && (!iconFilter || space.name.toLowerCase().includes('garden') || space.name.toLowerCase().includes('reading'))
    && (neighborhoods.length === 0 || neighborhoods.includes(space.neighborhood))
    && (timeOfDay.length === 0 || timeOfDay.includes(space.time)),
  );
  const clearFilters = () => {
    setOutdoorOnly(false);
    setIconFilter(false);
    setNeighborhoods([]);
    setTimeOfDay([]);
    setMessage('All local filters are cleared; all sample spaces are shown.');
  };
  return (
    <div className="space-y-8">
      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Dropdown menus</h2>
          <p className="text-sm text-muted-foreground">
            Radix menus support keyboard navigation, typeahead, Escape dismissal, disabled items, and focus restoration.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="glass"><span>Choose an action</span><ChevronDown aria-hidden="true" className="size-4" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" aria-label="Sample actions">
              <DropdownMenuLabel>Community space</DropdownMenuLabel>
              <DropdownMenuItem onSelect={() => setMessage('Sample dropdown action callback ran locally; no external action was taken.')}>Sample primary action</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setMessage('Sample dropdown action callback ran locally; no space was saved.')}>Sample secondary action</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem disabled>Unavailable action</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu open={iconDropdownOpen} onOpenChange={setIconDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <Button variant="glass">
                <CalendarDays aria-hidden="true" className="size-4" />
                <span>Plan a gathering</span>
                <ChevronDown aria-hidden="true" className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" aria-label="Gathering actions">
              <DropdownMenuLabel>Gathering actions</DropdownMenuLabel>
              <DropdownMenuItem leadingIcon={<CalendarDays className="size-4" />} onSelect={() => setMessage('Calendar sample action callback ran locally; no calendar was opened.')}>Calendar sample action</DropdownMenuItem>
              <DropdownMenuItem leadingIcon={<UsersRound className="size-4" />} onSelect={() => setMessage('Attendee sample action callback ran locally; no guest list was opened.')}>Attendee sample action</DropdownMenuItem>
              <DropdownMenuItem leadingIcon={<MapPin className="size-4" />} onSelect={() => setMessage('Place sample action callback ran locally; no navigation occurred.')}>Place sample action</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={meetingType} onValueChange={setMeetingType}>
                <DropdownMenuLabel>Gathering type</DropdownMenuLabel>
                <DropdownMenuRadioItem value="gathering">Community gathering</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="workshop">Shared workshop</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <p role="status" className="text-sm text-muted-foreground">{message}</p>
        <p className="text-xs text-muted-foreground">Preview popup: add <code className="font-mono">?dropdown=open#page=menus</code> to initialize the icon menu open. The menu normally starts closed.</p>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Horizontal and vertical icon menus</h2>
          <p className="text-sm text-muted-foreground">
            Toggle groups are local single-choice navigation-like controls. Arrow keys move focus between choices; the selected choice is announced with checked state.
          </p>
        </div>
        <div className="space-y-3">
          <MenuToggleGroup
            type="single"
            value={menuSelection}
            onValueChange={(value) => {
              if (value) {
                setMenuSelection(value);
                setMessage(`Local menu selection: ${value === 'spaces' ? 'Spaces' : value === 'events' ? 'Gatherings' : 'Saved'}.`);
              }
            }}
            orientation="horizontal"
            aria-label="Browse community"
            className="flex flex-wrap items-center gap-1 rounded-2xl border bg-card/50 p-1"
          >
            <MenuToggleItem value="spaces" leadingIcon={<MapPin className="size-4" />}>Spaces</MenuToggleItem>
            <MenuToggleItem value="events" leadingIcon={<CalendarDays className="size-4" />}>Gatherings</MenuToggleItem>
            <MenuToggleItem value="saved" leadingIcon={<Check className="size-4" />}>Saved</MenuToggleItem>
          </MenuToggleGroup>
          <MenuToggleGroup
            type="single"
            value={menuSelection}
            onValueChange={(value) => {
              if (value) {
                setMenuSelection(value);
                setMessage(`Local menu selection: ${value === 'spaces' ? 'Spaces' : value === 'events' ? 'Gatherings' : 'Saved'}.`);
              }
            }}
            orientation="vertical"
            aria-label="Browse community vertically"
            className="flex w-fit max-w-full flex-col items-stretch gap-1 rounded-2xl border bg-card/50 p-1"
          >
            <MenuToggleItem value="spaces" leadingIcon={<MapPin className="size-4" />}>Spaces</MenuToggleItem>
            <MenuToggleItem value="events" leadingIcon={<CalendarDays className="size-4" />}>Gatherings</MenuToggleItem>
            <MenuToggleItem value="saved" leadingIcon={<Check className="size-4" />}>Saved</MenuToggleItem>
          </MenuToggleGroup>
          <p className="text-sm font-medium">Icon-only vertical choices</p>
          <MenuToggleGroup
            type="single"
            value={iconSelection}
            onValueChange={(value) => value && setIconSelection(value)}
            orientation="vertical"
            aria-label="Browse community by icon"
            className="flex w-fit flex-col items-stretch gap-1 rounded-2xl border bg-card/50 p-1"
          >
            <MenuToggleItem value="spaces" leadingIcon={<MapPin className="size-4" />} iconOnly aria-label="Spaces">Spaces</MenuToggleItem>
            <MenuToggleItem value="events" leadingIcon={<CalendarDays className="size-4" />} iconOnly aria-label="Gatherings">Gatherings</MenuToggleItem>
            <MenuToggleItem value="saved" leadingIcon={<Check className="size-4" />} iconOnly aria-label="Saved">Saved</MenuToggleItem>
          </MenuToggleGroup>
          <p className="text-sm font-medium">Navigation with indicators</p>
          <div className="flex flex-wrap items-start gap-6">
            <MenuNavigation
              label="Community navigation"
              value={navigationSelection}
              onValueChange={(value) => {
                setNavigationSelection(value);
                setCommunityStatus(`Selected ${value}; this is a local navigation example.`);
              }}
              items={[
                { id: 'spaces', label: 'Spaces', icon: <MapPin className="size-4" />, count: 0, countLabel: 'saved spaces' },
                { id: 'gatherings', label: 'Gatherings', icon: <CalendarDays className="size-4" />, count: 3, countLabel: 'sample gatherings', status: '3 new sample gatherings' },
                { id: 'saved', label: 'Saved', icon: <Check className="size-4" />, status: 'Recently updated' },
                { id: 'unavailable', label: 'Unavailable', icon: <Clock3 className="size-4" />, disabled: true },
              ]}
              sections={[
                {
                  id: 'community',
                  label: 'Community',
                  icon: <UsersRound className="size-4" />,
                  defaultExpanded: true,
                  children: [
                    { id: 'garden', label: 'Garden circle', icon: <Leaf className="size-4" />, count: 2, countLabel: 'sample updates' },
                    { id: 'welcome', label: 'Welcome desk', icon: <UsersRound className="size-4" />, status: 'Open now' },
                  ],
                },
              ]}
            />
            <div className="space-y-4">
              <MenuNavigation
                label="Compact community navigation"
                value={navigationSelection}
                onValueChange={(value) => {
                  setNavigationSelection(value);
                  setCommunityStatus(`Selected ${value}; this is a local navigation example.`);
                }}
                compact
                items={[
                  { id: 'spaces', label: 'Spaces', icon: <MapPin className="size-4" />, count: 0, countLabel: 'saved spaces' },
                  { id: 'gatherings', label: 'Gatherings', icon: <CalendarDays className="size-4" />, count: 3, countLabel: 'sample gatherings', status: '3 new sample gatherings' },
                  { id: 'saved', label: 'Saved', icon: <Check className="size-4" /> },
                ]}
              />
              <p className="text-xs text-muted-foreground">Compact rail uses keyboard-accessible labels and hover/focus tooltips.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-card/50 p-3">
            <span className="text-sm">Reusable indicators:</span>
            <MenuCountIndicator count={0} label="saved places" />
            <MenuDotIndicator label="Open for gatherings" />
          </div>
          <p role="status" className="text-sm text-muted-foreground">{communityStatus} Counts are illustrative sample values, not live unread data.</p>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Filter chips and local results</h2>
          <p className="text-sm text-muted-foreground">
            Standalone chips toggle filters; dropdown chips expose checkbox choices and summarize active selections.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <FilterChip selected={outdoorOnly} onClick={() => setOutdoorOnly((value) => !value)}>
            Outdoors
          </FilterChip>
          <FilterChip
            selected={iconFilter}
            leadingIcon={<Leaf className="size-4" />}
            onClick={() => setIconFilter((value) => !value)}
          >
            Garden & reading
          </FilterChip>
          <DropdownFilterChip
            label="Neighborhood"
            options={neighborhoodOptions}
            selectedValues={neighborhoods}
            onSelectedValuesChange={setNeighborhoods}
            onClick={() => setMessage('Choose one or more neighborhoods; results update immediately.')}
          />
          <DropdownFilterChip
            label="Time of day"
            leadingIcon={<Clock3 className="size-4" />}
            options={[
              { value: 'Morning', label: 'Morning' },
              { value: 'Afternoon', label: 'Afternoon' },
              { value: 'Evening', label: 'Evening' },
            ]}
            selectedValues={timeOfDay}
            onSelectedValuesChange={setTimeOfDay}
          />
          <Button variant="subtle" onClick={clearFilters}>
            <RotateCcw aria-hidden="true" className="size-4" /> Clear filters
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span>Additional menu examples:</span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="subtle"><span>Filter menu</span><ChevronDown aria-hidden="true" className="size-4" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent aria-label="Additional filters">
              <DropdownMenuCheckboxItem checked={outdoorOnly} onCheckedChange={setOutdoorOnly}>Outdoor spaces</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={iconFilter} leadingIcon={<Leaf className="size-4" />} onCheckedChange={setIconFilter}>Garden and reading</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="subtle"><MapPin aria-hidden="true" className="size-4" /><span>Choose area</span><ChevronDown aria-hidden="true" className="size-4" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent aria-label="Choose sample area">
              <DropdownMenuItem leadingIcon={<MapPin className="size-4" />} onSelect={() => {
                setNeighborhoods(['North']);
                setMessage('Local results are filtered to the North neighborhood.');
              }}>North neighborhood</DropdownMenuItem>
              <DropdownMenuItem leadingIcon={<MapPin className="size-4" />} onSelect={() => {
                setNeighborhoods(['Central']);
                setMessage('Local results are filtered to the Central neighborhood.');
              }}>Central neighborhood</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <p role="status" className="text-sm text-muted-foreground">
          Showing {filteredSpaces.length} of {spaces.length} local sample spaces.
        </p>
        {filteredSpaces.length ? (
          <ul className="grid gap-2 sm:grid-cols-2" aria-label="Filtered sample spaces">
            {filteredSpaces.map((space) => (
              <li key={space.name} className="min-w-0 rounded-xl border bg-card/50 p-3">
                <p className="font-medium">{space.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{space.neighborhood} · {space.kind} · {space.time}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p role="status" className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
            No sample spaces match these filters. Clear a chip or reset all filters to see the complete list.
          </p>
        )}
        <Button variant="subtle" onClick={clearFilters}><RotateCcw aria-hidden="true" className="size-4" /> Reset all filters</Button>
        <p className="text-xs text-muted-foreground">Filter selections and results are local preview state only; no space search or booking service is connected.</p>
      </section>
    </div>
  );
}
