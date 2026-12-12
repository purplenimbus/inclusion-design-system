import { useState, type FormEvent } from 'react';
import { Button } from '../../components/ui/button';
import { SearchInput } from '../../components/ui/search-input';

const sizeExamples = [
  { size: 'sm' as const, name: 'Small' },
  { size: 'md' as const, name: 'Medium' },
  { size: 'lg' as const, name: 'Large' },
];

const sampleSpaces = [
  'Community garden',
  'Welcome circle',
  'Shared kitchen',
  'Neighborhood reading room',
  'Open craft table',
];

export default function SearchInputsDemo() {
  const [sizeQueries, setSizeQueries] = useState(['garden', 'welcome', '']);
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [actionQuery, setActionQuery] = useState('garden');
  const [actionResults, setActionResults] = useState<string[] | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState('Enter a phrase and submit to search the local sample list.');

  const normalizedQuery = query.trim().toLowerCase();
  const results = sampleSpaces.filter((space) => space.toLowerCase().includes(normalizedQuery));
  const submittedResults = submittedQuery
    ? sampleSpaces.filter((space) => space.toLowerCase().includes(submittedQuery.toLowerCase()))
    : sampleSpaces;

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextQuery = query.trim();
    setSubmittedQuery(nextQuery);
    const matches = nextQuery
      ? sampleSpaces.filter((space) => space.toLowerCase().includes(nextQuery.toLowerCase()))
      : sampleSpaces;
    setSubmittedMessage(nextQuery
      ? matches.length
        ? `Found ${matches.length} local sample ${matches.length === 1 ? 'space' : 'spaces'} for “${nextQuery}”.`
        : `No local sample spaces match “${nextQuery}”.`
      : `Showing all ${matches.length} local sample spaces.`);
  };

  const runAppendedSearch = (value: string) => {
    const normalizedValue = value.trim().toLowerCase();
    setActionResults(normalizedValue
      ? sampleSpaces.filter((space) => space.toLowerCase().includes(normalizedValue))
      : sampleSpaces);
  };

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Search fields · sm / md / lg</h2>
          <p className="text-sm text-muted-foreground">
            A persistent label, native search input, optional clear action, and shared field sizes.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {sizeExamples.map(({ size, name }, index) => (
            <SearchInput
              key={size}
              label={`Find a sample space · ${name}`}
              size={size}
              value={sizeQueries[index]}
              onValueChange={(next) => setSizeQueries((current) => current.map((queryValue, queryIndex) => queryIndex === index ? next : queryValue))}
            />
          ))}
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Local live filtering</h2>
          <p className="text-sm text-muted-foreground">
            Results update as you type against five names included in this preview. Clear the query to reset the list.
          </p>
        </div>
        <SearchInput
          label="Search sample spaces"
          value={query}
          onValueChange={setQuery}
          helperText="This is a local example, not a global or backend search."
        />
        {results.length > 0 ? (
          <ul className="space-y-2 text-sm" aria-label="Matching sample spaces">
            {results.map((space) => <li key={space} className="rounded-md border bg-card/50 px-3 py-2">{space}</li>)}
          </ul>
        ) : (
          <p role="status" className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
            No sample spaces match “{query}”. Clear the search to see all sample spaces.
          </p>
        )}
        <p role="status" className="text-xs text-muted-foreground">
          Showing {results.length} of {sampleSpaces.length} local sample spaces.
        </p>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Native form submission</h2>
          <p className="text-sm text-muted-foreground">
            Press Enter or select Submit search; both trigger the form's local submit handler.
          </p>
        </div>
        <form onSubmit={submitSearch} className="space-y-3">
          <SearchInput
            label="Submit a sample search"
            value={query}
            onValueChange={setQuery}
            name="sample-search"
          />
          <Button type="submit">Submit search</Button>
        </form>
        <p role="status" className="text-sm text-muted-foreground">{submittedMessage}</p>
        {submittedQuery && submittedResults.length === 0 ? (
          <p className="text-sm text-muted-foreground">No local matches. Edit the query and submit again.</p>
        ) : submittedQuery ? (
          <ul className="space-y-1 text-sm">
            {submittedResults.map((space) => <li key={space}>{space}</li>)}
          </ul>
        ) : null}
        <div className="space-y-2 border-t pt-4">
          <SearchInput
            label="Use the appended search action"
            value={actionQuery}
            onValueChange={setActionQuery}
            onSearch={runAppendedSearch}
            searchButton
          />
          {actionResults === null ? (
            <p className="text-sm text-muted-foreground">Choose Search or press Enter to filter the local sample list.</p>
          ) : actionResults.length > 0 ? (
            <ul className="space-y-1 text-sm" aria-label="Appended-action search results">
              {actionResults.map((space) => <li key={space}>{space}</li>)}
            </ul>
          ) : (
            <p role="status" className="text-sm text-muted-foreground">
              No local sample spaces match “{actionQuery}”.
            </p>
          )}
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div>
          <h2 className="text-lg font-semibold">Disabled, read-only, empty, filled, and error</h2>
          <p className="text-sm text-muted-foreground">
            Clear controls appear only for editable non-empty values. Native disabled, read-only, and required behavior remains intact.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <SearchInput label="Unavailable search" disabled defaultValue="Unavailable" helperText="Disabled fields cannot be edited or cleared." />
          <SearchInput label="Read-only search" readOnly defaultValue="Shared kitchen" helperText="Read-only fields keep their value and have no clear action." />
          <SearchInput label="Empty search" placeholder=" " />
          <SearchInput label="Sample search error" defaultValue="spaces??" error="Try a place name such as garden or kitchen." invalid />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="subtle" onClick={() => {
            setQuery('');
            setSubmittedQuery('');
            setSubmittedMessage('Search preview reset. Enter a phrase and submit to search the local sample list.');
            setSizeQueries(['garden', 'welcome', '']);
            setActionQuery('garden');
            setActionResults(null);
          }}>Reset queries and local results</Button>
          <p className="text-xs text-muted-foreground">Editable queries, filtering, and results stay on this page.</p>
        </div>
      </section>
    </div>
  );
}
