import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

export function AvatarGroup({ className, label = 'Two sample hosts', ...props }: HTMLAttributes<HTMLDivElement> & { label?: string }) {
  return (
    <div role="img" aria-label={label} className={cn('flex -space-x-3', className)} {...props}>
      {[false, true].map((second) => (
        <div key={String(second)} className={cn('w-12 h-12 rounded-full border-2 border-background overflow-hidden shadow-sm', second ? 'bg-input' : 'bg-border')}>
          <svg aria-hidden="true" className={cn('w-full h-full bg-muted', second ? 'text-muted-foreground' : 'text-ring')} fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </div>
      ))}
    </div>
  );
}
