import { createContext, forwardRef, useContext, type HTMLAttributes, type TableHTMLAttributes, type ThHTMLAttributes, type TdHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

type TableDensity = 'comfortable' | 'compact';
const TableDensityContext = createContext<TableDensity>('comfortable');

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  density?: TableDensity;
}

/** A native table inside a horizontally scrollable, rounded surface. */
export const Table = forwardRef<HTMLTableElement, TableProps>(
  ({ density = 'comfortable', className, children, ...props }, ref) => (
    <TableDensityContext.Provider value={density}>
      <div
        role="region"
        aria-label={props['aria-label'] || 'Scrollable table'}
        tabIndex={0}
        className="w-full overflow-x-auto rounded-2xl border bg-card/50 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
      >
        <table
          ref={ref}
          className={cn('w-full text-left text-sm text-card-foreground', className)}
          {...props}
        >
          {children}
        </table>
      </div>
    </TableDensityContext.Provider>
  ),
);
Table.displayName = 'Table';

export const TableHeader = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <thead ref={ref} className={cn('border-b bg-muted/30 text-muted-foreground', className)} {...props} />
  ),
);
TableHeader.displayName = 'TableHeader';

export const TableBody = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <tbody ref={ref} className={cn('divide-y divide-border', className)} {...props} />
  ),
);
TableBody.displayName = 'TableBody';

export const TableFooter = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <tfoot ref={ref} className={cn('border-t bg-muted/20 font-medium', className)} {...props} />
  ),
);
TableFooter.displayName = 'TableFooter';

export const TableRow = forwardRef<HTMLTableRowElement, HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => (
    <tr ref={ref} className={cn('border-b border-border last:border-b-0', className)} {...props} />
  ),
);
TableRow.displayName = 'TableRow';

export const TableHead = forwardRef<HTMLTableCellElement, ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className, scope = 'col', ...props }, ref) => {
    const density = useContext(TableDensityContext);
    return (
      <th
        ref={ref}
        scope={scope}
        className={cn('whitespace-nowrap font-semibold', density === 'compact' ? 'px-3 py-2' : 'px-4 py-3', className)}
        {...props}
      />
    );
  },
);
TableHead.displayName = 'TableHead';

export const TableCell = forwardRef<HTMLTableCellElement, TdHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => {
    const density = useContext(TableDensityContext);
    return (
      <td
        ref={ref}
        className={cn('align-top', density === 'compact' ? 'px-3 py-2' : 'px-4 py-3', className)}
        {...props}
      />
    );
  },
);
TableCell.displayName = 'TableCell';

export const TableCaption = forwardRef<HTMLTableCaptionElement, HTMLAttributes<HTMLTableCaptionElement>>(
  ({ className, ...props }, ref) => (
    <caption ref={ref} className={cn('caption-bottom px-4 py-3 text-left text-xs text-muted-foreground', className)} {...props} />
  ),
);
TableCaption.displayName = 'TableCaption';
