import { useState } from 'react';
import { CalendarDays, HeartHandshake, Leaf } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { List, ListActions, ListEmpty, ListIcon, ListItem, ListRowContent, ListTitle } from '../../components/ui/list';

const initialItems = [
  { id: 'garden', title: 'Garden gathering', description: 'A casual afternoon to share seasonal tips, seedlings, and conversation.' },
  { id: 'welcome', title: 'A note for new neighbors', description: 'A deliberately longer description that demonstrates natural wrapping as the screen narrows, while the icon, text, and trailing action remain aligned and usable.' },
];

export default function ListsDemo() {
  const [items, setItems] = useState(initialItems);
  const [lastAction, setLastAction] = useState('No local action yet.');
  const [compact, setCompact] = useState(false);

  const reset = () => {
    setItems(initialItems);
    setLastAction('Sample lists reset locally.');
    setCompact(false);
  };
  const view = (title: string) => setLastAction(`Showing sample details for “${title}”.`);
  const remove = (id: string, title: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
    setLastAction(`Removed “${title}” from this local preview only.`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border bg-card/40 p-4">
        <Button variant="glass" aria-pressed={compact} onClick={() => setCompact((value) => !value)}>
          {compact ? 'Comfortable density' : 'Compact density'}
        </Button>
        <Button variant="subtle" onClick={reset}>Reset sample</Button>
        <p role="status" className="min-w-0 text-sm text-muted-foreground">{lastAction}</p>
      </div>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">Plain content rows</h2>
          <p className="text-sm text-muted-foreground">Simple semantic list rows without icons or actions.</p>
        </div>
        <List density={compact ? 'compact' : 'comfortable'} aria-label="Plain community notes">
          <ListItem><ListRowContent title="Make room for everyone" description="A welcoming list row can include a supporting sentence." /></ListItem>
          <ListItem><ListTitle>Keep the conversation kind</ListTitle></ListItem>
          <ListItem disabled><ListRowContent title="Archived note" description="Disabled-looking content remains a noninteractive list item." /></ListItem>
        </List>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">Rows with leading icons</h2>
          <p className="text-sm text-muted-foreground">Icons are decorative and hidden from assistive technology; text carries meaning.</p>
        </div>
        <List density={compact ? 'compact' : 'comfortable'} aria-label="Community activities">
          <ListItem>
            <ListIcon><CalendarDays className="size-5" /></ListIcon>
            <ListRowContent title="Community calendar" description="Upcoming ways to spend time together." />
            <Badge>Updated</Badge>
          </ListItem>
          <ListItem>
            <ListIcon><HeartHandshake className="size-5" /></ListIcon>
            <ListRowContent title="Neighbor support" description="A simple place to share an offer or ask for help." />
          </ListItem>
        </List>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">Rows with actions</h2>
          <p className="text-sm text-muted-foreground">Actions are separate, focusable package Buttons; the row itself is not clickable.</p>
        </div>
        <List density={compact ? 'compact' : 'comfortable'} aria-label="Sample gatherings with actions">
          {items.length === 0 ? (
            <ListEmpty>No sample gatherings remain. Reset to restore them.</ListEmpty>
          ) : (
            <>
              {items.map((item) => (
                <ListItem key={item.id}>
                  <ListIcon><Leaf className="size-5" /></ListIcon>
                  <ListRowContent title={item.title} description={item.description} />
                  <ListActions>
                    <Button variant="subtle" onClick={() => view(item.title)}>View</Button>
                    <Button variant="glass" onClick={() => remove(item.id, item.title)}>Remove</Button>
                  </ListActions>
                </ListItem>
              ))}
              <ListItem disabled>
                <ListIcon><Leaf className="size-5" /></ListIcon>
                <ListRowContent title="Past gathering" description="This sample row and its action are disabled." />
                <ListActions>
                  <Button variant="subtle" disabled aria-label="View past gathering, unavailable">View</Button>
                </ListActions>
              </ListItem>
            </>
          )}
        </List>
      </section>
      <p className="text-xs text-muted-foreground">Removing, viewing, density, and reset changes are local preview behavior only. No backend functionality is implied.</p>
    </div>
  );
}
