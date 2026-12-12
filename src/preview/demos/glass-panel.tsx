import { GlassPanel } from '../../components/ui/glass-panel';
import { AuroraBackground } from '../../components/ui/aurora-background';
export default function GlassPanelDemo() {
  return <AuroraBackground className="rounded-2xl p-10 grid sm:grid-cols-2 gap-6"><GlassPanel><p className="font-semibold">Default panel</p><p className="text-sm text-muted-foreground mt-2">50% surface, light border, subtle shadow.</p></GlassPanel><GlassPanel tone="soft"><p className="font-mono text-sm font-bold">10:00 AM</p><p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mt-2">Soft metadata panel · 30%</p></GlassPanel></AuroraBackground>;
}
