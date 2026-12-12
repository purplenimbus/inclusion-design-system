import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

/** Source's three blurred layers and grain, isolated behind content. */
export function AuroraBackground({ children, className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('relative isolate overflow-hidden bg-background text-foreground', className)} {...props}>
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="inclusion-aurora-blob absolute top-[-10%] right-[10%] w-[600px] h-[600px] bg-chart-1 rounded-full mix-blend-multiply dark:mix-blend-screen blur-[120px] opacity-60" style={{ animationDuration: '8s' }} />
        <div className="inclusion-aurora-blob absolute top-[20%] right-[-5%] w-[500px] h-[500px] bg-chart-2 rounded-full mix-blend-multiply dark:mix-blend-screen blur-[140px] opacity-70" style={{ animationDuration: '10s' }} />
        <div className="inclusion-aurora-blob absolute bottom-[-20%] left-[10%] w-[700px] h-[700px] bg-chart-3 rounded-full mix-blend-multiply dark:mix-blend-screen blur-[150px] opacity-60" style={{ animationDuration: '12s' }} />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
      </div>
      {children}
    </div>
  );
}
