import { Badge } from '../../components/ui/badge';
import { AuroraBackground } from '../../components/ui/aurora-background';
export default function BadgeDemo() {
  return <AuroraBackground className="rounded-2xl p-10 flex flex-wrap gap-5"><Badge live>Live webinar · Oct 24</Badge><Badge>Upcoming event</Badge><Badge live aria-label="Live status">Live</Badge></AuroraBackground>;
}
