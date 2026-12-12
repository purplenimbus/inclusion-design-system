import { AvatarGroup } from '../../components/ui/avatar-group';
import { GlassPanel } from '../../components/ui/glass-panel';
export default function AvatarGroupDemo() {
  return <div className="space-y-6"><AvatarGroup /><GlassPanel className="inline-flex items-center gap-4"><AvatarGroup label="Two example hosts" /><div><p className="text-sm font-semibold">Hosted by your community</p><p className="font-mono text-[10px] uppercase tracking-wider mt-1 text-muted-foreground">Source placeholder silhouettes</p></div></GlassPanel><p className="text-sm text-muted-foreground">These are the source’s neutral placeholder silhouettes, not fabricated photographs of real people.</p></div>;
}
