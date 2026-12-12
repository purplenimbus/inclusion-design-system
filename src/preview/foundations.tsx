import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { GlassPanel } from '../components/ui/glass-panel';
import { AvatarGroup } from '../components/ui/avatar-group';
import { AuroraBackground } from '../components/ui/aurora-background';
import { List, ListItem, ListRowContent } from '../components/ui/list';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Input } from '../components/ui/input';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupSelect } from '../components/ui/input-group';
import { OTPCodeInput } from '../components/ui/otp-input';
import { SliderField } from '../components/ui/slider';
import { Guidelines } from './parts';
import { tokens } from '../generated/tokens';

const base = import.meta.env.BASE_URL;
export function OverviewPage() {
  return <div className="space-y-8">
    <AuroraBackground className="rounded-2xl border min-h-[440px] px-6 py-10 sm:p-12">
      <Badge live>Extracted visual language</Badge>
      <h2 className="text-5xl sm:text-6xl font-medium tracking-tight leading-[1.05] mt-8 max-w-xl">A softer space.<br />A clearer voice.</h2>
      <p className="mt-5 text-lg font-light text-muted-foreground max-w-lg">The selected mockup’s warm ivory, pastel light, frosted layers, and rounded controls—now reusable.</p>
      <div className="flex flex-wrap gap-4 mt-7"><Button size="large">Primary button</Button><Button variant="glass" size="large">Glass button</Button></div>
      <GlassPanel className="inline-flex items-center gap-4 mt-8"><AvatarGroup /><div><p className="text-sm font-semibold">Avatar group + glass panel</p><p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Source-derived components</p></div></GlassPanel>
    </AuroraBackground>
    <div className="grid gap-6 sm:grid-cols-3">{['primary', 'secondary', 'accent'].map((role) => <div key={role}><div className="h-20 rounded-2xl border" style={{ background: `hsl(var(--${role}))` }} /><p className="mt-3 capitalize font-medium">{role}</p><p className="font-mono text-xs text-muted-foreground">{tokens.color.light[role as 'primary']} light / {tokens.color.dark[role as 'primary']} dark</p></div>)}</div>
     <div className="grid sm:grid-cols-2 gap-6"><div className="rounded-2xl border p-6"><h3 className="font-semibold mb-3">Typography</h3><p className="text-3xl font-medium tracking-tight">Outfit / Aa</p><p className="font-mono text-xs tracking-widest mt-3">SPACE MONO / LABELS</p></div><div className="rounded-2xl border p-6"><h3 className="font-semibold mb-3">Extraction scope</h3><p className="text-sm text-muted-foreground leading-relaxed">Five component families captured from the source. Cards, carousels, tables, lists, and form controls are user-requested derived extensions, not extracted source patterns. Light mode follows the selected mockup; dark mode and unspecified semantic roles are derived. Existing screens are unchanged.</p></div></div>
    <section className="space-y-4">
       <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Requested derived extensions</p><h3 className="mt-2 text-xl font-semibold">Clear information, shared warmth</h3><p className="mt-2 text-sm text-muted-foreground">Explore Cards and Card carousel in Data display for image orientation, composable surfaces, and one-at-a-time navigation.</p></div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Table density="compact" aria-label="Overview sample of reusable table">
          <TableHeader><TableRow><TableHead>Gathering</TableHead><TableHead>When</TableHead></TableRow></TableHeader>
          <TableBody>
            <TableRow><TableCell>Open garden hour</TableCell><TableCell>Saturday</TableCell></TableRow>
            <TableRow><TableCell>Welcome circle</TableCell><TableCell>Next week</TableCell></TableRow>
          </TableBody>
        </Table>
        <List density="compact" aria-label="Overview sample of reusable list">
          <ListItem><ListRowContent title="A warm welcome" description="Plain list content stays easy to scan." /></ListItem>
          <ListItem><ListRowContent title="A shared activity" description="Descriptions wrap alongside the content." /></ListItem>
        </List>
      </div>
    </section>
    <section className="space-y-4">
      <div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Additional requested derived controls</p><h3 className="mt-2 text-xl font-semibold">Small, clear field patterns</h3></div>
      <div className="grid gap-5 lg:grid-cols-3">
        <Input label="Your name" size="sm" helperText="Floating label text field." />
        <SliderField label="Gathering size" size="sm" min={0} max={10} defaultValue={5} helperText="Single value, adjustable with pointer or keyboard." />
        <OTPCodeInput label="Local code entry" length={4} size="sm" helperText="Preview only; nothing is sent or verified." />
      </div>
      <div className="max-w-xl">
        <InputGroup label="Gathering capacity" size="md" helperText="A concise sample of the requested flush grouped-field extension.">
          <InputGroupSelect aria-label="Capacity unit" defaultValue="people">
            <option value="people">People</option>
            <option value="seats">Seats</option>
          </InputGroupSelect>
          <InputGroupAddon>about</InputGroupAddon>
          <InputGroupInput defaultValue="12" inputMode="numeric" />
        </InputGroup>
      </div>
    </section>
  </div>;
}

export function ColorsPage() {
  return <div className="space-y-8">
    <p className="text-sm text-muted-foreground">Light values are extracted where defined. Supporting semantic roles and all dark values are derived. Pastels are surfaces, not small-text colors.</p>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">{Object.entries(tokens.color.light).map(([name, value]) => <div key={name}><div className="h-16 border rounded-2xl" style={{ background: value }} /><p className="mt-2 text-sm font-medium break-words">{name}</p><p className="font-mono text-[10px] text-muted-foreground">{value} / {tokens.color.dark[name as keyof typeof tokens.color.dark]}</p></div>)}</div>
    <Guidelines items={[{ kind: 'do', text: 'Use dark zinc type over ivory and pastel surfaces, as in the source.' }, { kind: 'do', text: 'Let lavender, peach, and mint create atmosphere behind content.' }, { kind: 'dont', text: 'Use pale pastels for body copy; the source reserves them for backgrounds.' }]} />
  </div>;
}

export function FontsPage() {
  return <div className="space-y-8">
    <section className="border rounded-2xl p-6"><p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Outfit · display and body</p><p className="text-6xl sm:text-7xl font-medium tracking-tight mt-6">Building belonging.</p><p className="text-2xl font-light text-muted-foreground leading-relaxed mt-6">Soft geometry, clear language, generous room to read.</p></section>
    <section className="border rounded-2xl p-6"><p className="font-mono text-xs uppercase tracking-widest">Space Mono · labels and metadata</p><p className="font-mono text-[11px] uppercase tracking-widest mt-6">LIVE EVENT · OCT 24 · PACIFIC TIME</p></section>
    <p className="text-sm text-muted-foreground">Source ramp: 96px display / 1.05 line height, 24px light body, 18px primary CTA, 14px navigation, 10–11px mono labels. Display size is reduced responsively in the documentation. The serif token is a platform fallback, not a source typeface.</p>
    <Guidelines items={[{ kind: 'do', text: 'Use Outfit for large, medium-weight headings and lighter supporting text.' }, { kind: 'do', text: 'Use uppercase, spaced Space Mono for compact metadata.' }]} />
  </div>;
}

export function LayoutPage() {
  return <div className="space-y-8">
    <div className="grid sm:grid-cols-2 gap-6"><div className="border rounded-2xl p-6"><p className="font-medium">4px spacing base</p><div className="flex items-end gap-4 mt-6">{[4,8,16,24,32,48,64].map(n => <div key={n}><div className="bg-secondary rounded-sm" style={{width:16,height:n}} /><p className="font-mono text-[10px] mt-2">{n}</p></div>)}</div></div><div className="border rounded-2xl p-6"><p className="font-medium">Rounded geometry</p><div className="flex gap-4 mt-6"><div className="bg-accent h-16 w-16 rounded-2xl" /><div className="bg-secondary h-16 w-28 rounded-full" /></div><p className="text-sm text-muted-foreground mt-4">16px panels; pill-shaped actions and badges.</p></div></div>
    <AuroraBackground className="rounded-2xl p-10"><GlassPanel className="max-w-sm"><p className="font-medium">Frosted surface</p><p className="text-muted-foreground text-sm mt-2">White at 50% opacity, blurred backdrop, light border and subtle shadow.</p></GlassPanel></AuroraBackground>
    <Guidelines items={[{ kind: 'do', text: 'Keep atmospheric layers behind content; preserve generous space around display text.' }, { kind: 'do', text: 'Use pill shapes for actions and badges, with rounded rectangular information panels.' }]} />
    <p className="text-sm text-muted-foreground">Source aurora pulses slowly over 8, 10 and 12 seconds. Extracted components honor reduced-motion preferences; this is an accessibility addition rather than source behavior.</p>
  </div>;
}

export function BrandPage() {
  return <div className="space-y-6">
    <p className="text-sm text-muted-foreground">Source: the selected “Building Belonging Webinar” mockup, branded InclusionWorks. This system captures its appearance—not its webinar copy or the separate venue concept’s forest/clay palette.</p>
    <div className="rounded-2xl border bg-card p-6"><img src={`${base}source-logo.png`} alt="InclusionWorks logo captured from the source mockup" width="180" /><p className="text-xs text-muted-foreground mt-4">Original rendered mark and wordmark, retained as a raster crop. The source does not provide a separate logo file.</p></div>
    <img className="w-full rounded-2xl border" src={`${base}source-mockup.jpg`} alt="The original InclusionWorks webinar mockup with ivory and pastel aurora backgrounds" />
    <p className="text-sm text-muted-foreground">No venue or marketing screen has been changed or migrated.</p>
  </div>;
}
