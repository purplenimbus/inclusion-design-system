import { AuroraBackground } from '../../components/ui/aurora-background';
import { Badge } from '../../components/ui/badge';
export default function AuroraBackgroundDemo() {
  return <AuroraBackground className="min-h-[430px] rounded-2xl p-10 flex flex-col items-center justify-center text-center"><Badge>Three pastel light layers</Badge><p className="text-5xl font-medium tracking-tight mt-8">Room to connect.</p><p className="text-muted-foreground mt-5">Lavender, peach and mint, with subtle grain.</p></AuroraBackground>;
}
