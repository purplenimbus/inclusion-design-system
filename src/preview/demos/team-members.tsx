import { useRef, useState } from 'react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { InputGroup, InputGroupSelect } from '../../components/ui/input-group';
import { List, ListEmpty } from '../../components/ui/list';
import { TeamMemberRow } from '../../components/ui/team-member-row';

interface SampleMember {
  id: string;
  name: string;
  secondaryText: string;
  role: string;
  owner?: boolean;
}

const initialMembers: SampleMember[] = [
  { id: 'sample-owner', name: 'Alex Morgan', secondaryText: 'Owns this sample workspace', role: 'Owner', owner: true },
  { id: 'sample-member', name: 'Jamie Rivera', secondaryText: 'Joined in this local example', role: 'Contributor' },
];
const roleOptions = ['Contributor', 'Coordinator', 'Viewer'];

export default function TeamMembersDemo() {
  const [members, setMembers] = useState(initialMembers);
  const [pendingRemoval, setPendingRemoval] = useState<SampleMember | null>(null);
  const [notice, setNotice] = useState('Sample team roles and membership are local only.');
  const removeButtonRefs = useRef(new Map<string, HTMLButtonElement>());
  const restoreButtonRef = useRef<HTMLButtonElement>(null);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const updateRole = (id: string, role: string) => {
    setMembers((current) => current.map((member) => member.id === id ? { ...member, role } : member));
    setNotice('Role updated in this local preview only.');
  };
  const confirmRemoval = () => {
    if (!pendingRemoval) return;
    returnFocusRef.current = restoreButtonRef.current;
    setMembers((current) => current.filter((member) => member.id !== pendingRemoval.id));
    setNotice(`${pendingRemoval.name} was removed from this local example. No message was sent.`);
    setPendingRemoval(null);
  };
  const restore = () => {
    setMembers(initialMembers);
    setPendingRemoval(null);
    setNotice('The fictional sample members were restored locally.');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">A noninteractive row with consumer-provided role, status, and action content. The role control and removal confirmation change this fictional example only.</p>
        <Button ref={restoreButtonRef} variant="subtle" onClick={restore} data-testid="team-restore">Restore sample</Button>
      </div>
      <List aria-label="Fictional team members" data-testid="team-members-list">
        {members.length === 0 ? (
          <ListEmpty>No sample members remain. Restore the example to see the rows again.</ListEmpty>
        ) : members.map((member) => (
          <TeamMemberRow
            key={member.id}
            name={member.name}
            secondaryText={member.secondaryText}
            role={(
              <div className="w-full sm:w-56">
                <InputGroup label={`Role for ${member.name}`} size="sm" disabled={member.owner}>
                  <InputGroupSelect
                    aria-label={`Role for ${member.name}`}
                    className="w-full"
                    value={member.role}
                    disabled={member.owner}
                    onChange={(event) => updateRole(member.id, event.currentTarget.value)}
                    data-testid={`team-role-${member.id}`}
                  >
                    <option value="Owner" disabled>Owner</option>
                    {roleOptions.map((role) => <option key={role} value={role}>{role}</option>)}
                  </InputGroupSelect>
                </InputGroup>
              </div>
            )}
            status={<Badge>{member.owner ? 'Owner' : 'Sample member'}</Badge>}
            disabled={member.owner}
            actions={(
              <Button
                ref={(node) => {
                  if (node) removeButtonRefs.current.set(member.id, node);
                  else removeButtonRefs.current.delete(member.id);
                }}
                variant="subtle"
                disabled={member.owner}
                aria-label={`Remove ${member.name}`}
                onClick={(event) => {
                  returnFocusRef.current = removeButtonRefs.current.get(member.id) ?? event.currentTarget;
                  setPendingRemoval(member);
                }}
                data-testid={`team-remove-${member.id}`}
              >
                Remove
              </Button>
            )}
          />
        ))}
      </List>
      <section aria-labelledby="team-empty-example-heading" className="space-y-3">
        <div>
          <h3 id="team-empty-example-heading" className="font-semibold">Empty-list example</h3>
          <p className="text-sm text-muted-foreground">A separate empty state composition for consumers with no members yet.</p>
        </div>
        <List aria-label="Empty team member example" data-testid="team-empty-list">
          <ListEmpty>No members to show yet.</ListEmpty>
        </List>
      </section>
      <p role="status" aria-live="polite" className="text-sm text-muted-foreground" data-testid="team-member-status">{notice}</p>
      <p className="text-xs text-muted-foreground">No invitations are emailed and no backend membership or authorization is implied.</p>

      <Dialog open={pendingRemoval !== null} onOpenChange={(open) => { if (!open) setPendingRemoval(null); }}>
        <DialogContent
          size="sm"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            cancelButtonRef.current?.focus();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            const target = returnFocusRef.current;
            if (target?.isConnected) target.focus();
            else restoreButtonRef.current?.focus();
            returnFocusRef.current = null;
          }}
        >
          <DialogHeader>
            <DialogTitle>Remove this sample member?</DialogTitle>
            <DialogDescription>
              {pendingRemoval ? `${pendingRemoval.name} will be removed from this local preview only.` : 'This action affects only the local preview.'}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button ref={cancelButtonRef} variant="subtle">Keep member</Button></DialogClose>
            <Button variant="primary" onClick={confirmRemoval} data-testid="team-confirm-remove">Remove locally</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
