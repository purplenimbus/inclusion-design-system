import { useState, type FormEvent } from 'react';
import { Button } from '../../components/ui/button';
import { Checkbox } from '../../components/ui/selection-controls';
import { Input } from '../../components/ui/input';
import { SettingsLayout } from '../../components/settings-layout';

interface LocalSettings {
  displayName: string;
  contactEmail: string;
  communityNotes: boolean;
}

const initialSettings: LocalSettings = {
  displayName: 'Robin Lee',
  contactEmail: 'robin@example.test',
  communityNotes: true,
};

const settingSections = [
  { id: 'settings-profile', label: 'Profile details', href: '#page=settings-layout' },
  { id: 'settings-updates', label: 'Updates', href: '#page=settings-layout' },
  { id: 'settings-access', label: 'Access preferences', href: '#page=settings-layout' },
];

export default function SettingsLayoutDemo() {
  const [activeSection, setActiveSection] = useState(settingSections[0].id);
  const [draft, setDraft] = useState<LocalSettings>(initialSettings);
  const [saved, setSaved] = useState<LocalSettings>(initialSettings);
  const [message, setMessage] = useState('No changes yet.');
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(draft);
    setMessage('Changes saved in this local preview.');
  };
  const cancel = () => {
    setDraft(saved);
    setMessage('Draft changes were discarded and restored to the last local save.');
  };
  const update = <Key extends keyof LocalSettings>(key: Key, value: LocalSettings[Key]) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="space-y-6">
      <SettingsLayout
        title="Your preferences"
        description="A composed settings page with clear places to find each choice. The section links and draft actions are local examples."
        sections={settingSections}
        activeSection={activeSection}
        onActiveSectionChange={setActiveSection}
        onNavigate={(section) => {
          const target = document.getElementById(section.id);
          if (!target) return false;
          target.scrollIntoView();
          target.focus({ preventScroll: true });
          return true;
        }}
        actions={(
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" form="settings-layout-local-form" disabled={!dirty} data-testid="settings-save">
              Save changes
            </Button>
            <Button type="button" variant="subtle" onClick={cancel} disabled={!dirty} data-testid="settings-cancel">
              Cancel
            </Button>
          </div>
        )}
        data-testid="settings-layout-example"
      >
        <form
          id="settings-layout-local-form"
          onSubmit={save}
          className="space-y-5"
          aria-label="Local settings example"
          data-testid="settings-form"
        >
          <section id="settings-profile" tabIndex={-1} aria-labelledby="settings-profile-heading" className="space-y-4 rounded-2xl border bg-card/50 p-4 sm:p-5">
            <div>
              <h3 id="settings-profile-heading" className="font-semibold">Profile details</h3>
              <p className="mt-1 text-sm text-muted-foreground">These sample details stay in the page.</p>
            </div>
            <Input
              label="Display name"
              name="display-name"
              value={draft.displayName}
              onChange={(event) => update('displayName', event.currentTarget.value)}
              data-testid="settings-display-name"
            />
            <Input
              label="Contact email"
              name="contact-email"
              type="email"
              value={draft.contactEmail}
              onChange={(event) => update('contactEmail', event.currentTarget.value)}
              data-testid="settings-contact-email"
            />
          </section>
          <section id="settings-updates" tabIndex={-1} aria-labelledby="settings-updates-heading" className="space-y-4 rounded-2xl border bg-card/50 p-4 sm:p-5">
            <div>
              <h3 id="settings-updates-heading" className="font-semibold">Updates</h3>
              <p className="mt-1 text-sm text-muted-foreground">Choose what kind of notes you would like to see.</p>
            </div>
            <Checkbox
              label="Show community notes"
              name="community-notes"
              checked={draft.communityNotes}
              onChange={(event) => update('communityNotes', event.currentTarget.checked)}
            />
          </section>
          <section id="settings-access" tabIndex={-1} aria-labelledby="settings-access-heading" className="space-y-2 rounded-2xl border bg-card/50 p-4 sm:p-5">
            <h3 id="settings-access-heading" className="font-semibold">Access preferences</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">A consumer can place additional settings here, including accessible controls and explanatory copy. This section is only an illustrative semantic destination.</p>
          </section>
        </form>
      </SettingsLayout>
      <p role="status" aria-live="polite" className="text-sm text-muted-foreground" data-testid="settings-save-status">
        {message} {dirty ? 'Unsaved changes.' : 'No unsaved changes.'}
      </p>
      <p className="text-xs text-muted-foreground">Save updates a local snapshot; Cancel restores that snapshot. Nothing is sent or persisted outside this preview.</p>
    </div>
  );
}
