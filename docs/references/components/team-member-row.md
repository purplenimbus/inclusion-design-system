# TeamMemberRow build contract

## Provenance

TeamMemberRow is a user-requested derived data-display family, not a pattern
extracted from the source mockup. It composes the existing semantic List
primitives and introduces no tokens or dependencies.

## Public API

Import `TeamMemberRow` and `TeamMemberRowProps` from
`@purplenimbus/inclusion-design-system/components/ui/team-member-row`.

The row accepts `name`, optional `secondaryText`, `avatarSrc` and `avatarAlt`,
plus consumer-owned `role`, `status`, and `actions` ReactNode slots and an
optional `disabled` presentation state. It composes `ListItem`, `ListIcon`,
`ListContent`, `ListTitle`, and `ListActions`. A missing avatar image displays
accessible-to-layout initials; avatars are decorative by default and the
visible name remains the member's text alternative. Pass a descriptive
`avatarAlt` only when the image conveys information not already represented by
the name.

Rows remain noninteractive `li` elements. The consumer owns role choices,
status meaning, action handlers, data, authorization, and any persistence.
`disabled` only communicates a subdued row state; consumer controls must also
be disabled explicitly.

The living story uses fictional local members, a local role selector, a
confirmation dialog for removal, a separately rendered empty-list example, a
restorable sample, and a disabled owner example. The dialog initially focuses
its cancel action; cancelling returns focus to the Remove action, while
confirming removal focuses Restore sample because the original trigger no longer
exists. On narrow screens, role controls take the available width and List
actions use the existing stacked layout. It does not email invitations or imply
backend membership or authorization.
