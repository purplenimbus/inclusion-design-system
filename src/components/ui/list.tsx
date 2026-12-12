import { createContext, forwardRef, useContext, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

type ListDensity = 'comfortable' | 'compact';
const ListDensityContext = createContext<ListDensity>('comfortable');

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  density?: ListDensity;
  divided?: boolean;
}

/** Semantic unordered list surface. Rows remain content, not click targets. */
export const List = forwardRef<HTMLUListElement, ListProps>(
  ({ density = 'comfortable', divided = true, className, ...props }, ref) => (
    <ListDensityContext.Provider value={density}>
      <ul
        ref={ref}
        className={cn('list-none overflow-hidden rounded-2xl border bg-card/50 text-card-foreground', divided && 'divide-y divide-border', className)}
        {...props}
      />
    </ListDensityContext.Provider>
  ),
);
List.displayName = 'List';

export interface ListItemProps extends HTMLAttributes<HTMLLIElement> {
  density?: ListDensity;
  disabled?: boolean;
}

export const ListItem = forwardRef<HTMLLIElement, ListItemProps>(
  ({ density, disabled = false, className, ...props }, ref) => {
    const inheritedDensity = useContext(ListDensityContext);
    const resolvedDensity = density ?? inheritedDensity;
    return (
      <li
        ref={ref}
        aria-disabled={disabled || undefined}
        className={cn(
          'flex min-w-0 flex-wrap items-start gap-3 sm:flex-nowrap',
          resolvedDensity === 'compact' ? 'px-3 py-3' : 'px-4 py-4',
          disabled && 'opacity-60',
          className,
        )}
        {...props}
      />
    );
  },
);
ListItem.displayName = 'ListItem';

export const ListIcon = forwardRef<HTMLSpanElement, HTMLAttributes<HTMLSpanElement>>(
  ({ className, children, ...props }, ref) => (
    <span ref={ref} aria-hidden="true" className={cn('mt-0.5 inline-flex shrink-0 text-muted-foreground', className)} {...props}>
      {children}
    </span>
  ),
);
ListIcon.displayName = 'ListIcon';

export const ListContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('min-w-0 flex-1 break-words', className)} {...props} />
  ),
);
ListContent.displayName = 'ListContent';

export const ListTitle = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('break-words text-sm font-semibold leading-snug', className)} {...props} />
  ),
);
ListTitle.displayName = 'ListTitle';

export const ListDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn('mt-1 break-words text-sm leading-relaxed text-muted-foreground', className)} {...props} />
  ),
);
ListDescription.displayName = 'ListDescription';

export const ListActions = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('ml-auto flex w-full min-w-0 shrink-0 flex-wrap items-center justify-start gap-2 pl-8 sm:w-auto sm:justify-end sm:pl-0', className)} {...props} />
  ),
);
ListActions.displayName = 'ListActions';

export const ListEmpty = forwardRef<HTMLLIElement, HTMLAttributes<HTMLLIElement>>(
  ({ className, children, ...props }, ref) => (
    <li ref={ref} className={cn('px-4 py-8 text-center text-sm text-muted-foreground', className)} {...props}>
      <div role="status">{children}</div>
    </li>
  ),
);
ListEmpty.displayName = 'ListEmpty';

export function ListRowContent({ title, description }: { title: ReactNode; description?: ReactNode }) {
  return (
    <ListContent>
      <ListTitle>{title}</ListTitle>
      {description ? <ListDescription>{description}</ListDescription> : null}
    </ListContent>
  );
}
