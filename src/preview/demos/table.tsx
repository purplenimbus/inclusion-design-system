import { useMemo, useState } from 'react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '../../components/ui/table';

type SampleRow = { id: number; name: string; detail: string; status: string };
const initialRows: SampleRow[] = [
  { id: 1, name: 'Welcome circle', detail: 'A relaxed introduction for people joining the community this month.', status: 'Open' },
  { id: 2, name: 'Shared garden notes', detail: 'A longer note showing how descriptive text wraps naturally in a narrow table cell without forcing the whole row to remain on one line.', status: 'Draft' },
  { id: 3, name: 'Neighborhood supper', detail: 'Bring a dish or just bring yourself.', status: 'Open' },
  { id: 4, name: 'Archived gathering', detail: 'This historical sample row is disabled.', status: 'Archived' },
];

export default function TableDemo() {
  const [rows, setRows] = useState(initialRows);
  const [sortAscending, setSortAscending] = useState(true);
  const [compact, setCompact] = useState(false);
  const [detail, setDetail] = useState('');
  const [showEmpty, setShowEmpty] = useState(false);
  const shownRows = useMemo(
    () => [...rows].sort((a, b) => sortAscending ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)),
    [rows, sortAscending],
  );

  const reset = () => {
    setRows(initialRows);
    setSortAscending(true);
    setCompact(false);
    setDetail('');
    setShowEmpty(false);
  };

  return (
    <div className="space-y-5">
      <section className="space-y-3 rounded-2xl border bg-card/40 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="glass" onClick={() => setSortAscending((value) => !value)} aria-label={`Sort names ${sortAscending ? 'descending' : 'ascending'}`}>
            Sort name {sortAscending ? 'A–Z' : 'Z–A'}
          </Button>
          <Button variant="glass" onClick={() => setCompact((value) => !value)} aria-pressed={compact}>
            {compact ? 'Comfortable density' : 'Compact density'}
          </Button>
          <Button variant="glass" onClick={() => setShowEmpty((value) => !value)} aria-pressed={showEmpty}>
            {showEmpty ? 'Show sample rows' : 'Show empty state'}
          </Button>
          <Button variant="subtle" onClick={reset}>Reset sample</Button>
        </div>
        <p role="status" className="text-sm text-muted-foreground">
          Sample-only local changes. {detail ? `Details: ${detail}` : `${rows.length} sample rows; sorting and density are local to this preview.`}
        </p>
      </section>

      <Table density={compact ? 'compact' : 'comfortable'} aria-label="Sample community programs">
        <TableCaption>Sample-only community information; no external data is connected.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead aria-sort={sortAscending ? 'ascending' : 'descending'}>Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {showEmpty || rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="py-8 text-center text-muted-foreground">No sample rows to show. Reset or show the sample rows.</TableCell>
            </TableRow>
          ) : shownRows.map((row) => (
            <TableRow key={row.id} aria-disabled={row.status === 'Archived' || undefined} className={row.status === 'Archived' ? 'opacity-60' : undefined}>
              <TableHead scope="row" className="whitespace-normal text-foreground">{row.name}</TableHead>
              <TableCell className="min-w-48 whitespace-normal">{row.detail}</TableCell>
              <TableCell><Badge>{row.status}</Badge></TableCell>
              <TableCell className="text-right">
                <Button variant="subtle" disabled={row.status === 'Archived'} onClick={() => setDetail(row.name)}>View</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={4} className="text-right text-muted-foreground">
              {showEmpty ? 0 : rows.length} sample gatherings
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
      <p className="text-xs text-muted-foreground">The table keeps native table semantics. On narrow screens, scroll the table surface horizontally; cell copy can wrap where needed.</p>
    </div>
  );
}
