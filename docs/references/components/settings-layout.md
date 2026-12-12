# SettingsLayout build contract

## Provenance

SettingsLayout is a user-requested derived web composition, not an extracted
source page. It uses the Inclusion semantic type and surface language without
adding tokens or dependencies.

## Public API

Import from `@purplenimbus/inclusion-design-system/components/settings-layout`.

`SettingsLayout` accepts:

- `title` and optional `description` as consumer-owned React content.
- `sections: { id, label }[]` with unique IDs matching content section IDs.
- `children` for consumer-owned content and semantic sections.
- Optional `actions` for consumer-owned controls and `activeSection` for the
  current navigation item, plus `onActiveSectionChange` to report a selected
  section to the consumer.
- Optional `href` on each section link, and `onNavigate(section)` for custom
  navigation. The callback returns `true` only when it handled navigation; only
  then does the component prevent the anchor's default behavior.
- Native section attributes and an optional `className`.

It renders one labeled section, an `h2`, a labeled navigation landmark with
native fragment links, the consumer content, and an optional footer actions
region. Section links scroll to the matching native section. Navigation is
horizontal and compact on small screens, and becomes a vertical list on wider
screens. The consumer owns forms, active-section state updates, validation, Save and
Cancel behavior, and persistence. Actions may associate with a form via native
`form` attributes; the layout itself does not create or nest forms.

For hash-routed previews, provide a route-preserving `href` and an
`onNavigate` callback that scrolls/focuses the matching section and returns
`true`. Without a handler (or when it returns `false`), anchors retain normal
browser navigation, including keyboard activation.

The living example uses generic fictional preferences and a local snapshot:
Save updates the snapshot, Cancel restores it, and the dirty state is visible.
No data is sent or persisted outside the page.
