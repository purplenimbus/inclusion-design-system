import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

export function Badge({ children, live = false, className, ...props }: HTMLAttributes<HTMLSpanElement> & { live?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-3 px-4 py-2 rounded-full bg-card/40 backdrop-blur-sm border border-card/50 shadow-sm font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground', className)} {...props}>
      {live && <span aria-hidden="true" className="inclusion-live-dot w-2 h-2 rounded-full shrink-0" />}
      {children}
    </span>
  );
}
