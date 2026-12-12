import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

export function GlassPanel({ children, className, tone = 'default', ...props }: HTMLAttributes<HTMLDivElement> & { tone?: 'default' | 'soft' }) {
  return <div className={cn('backdrop-blur-md border rounded-2xl text-card-foreground', tone === 'soft' ? 'bg-card/30 border-card/40 px-8 py-4' : 'bg-card/50 border-card/50 py-3 px-5 shadow-sm', className)} {...props}>{children}</div>;
}
