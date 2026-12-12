# DashboardLayout build contract

## Provenance

DashboardLayout is a user-requested, product-agnostic web shell, not a layout
extracted from the InclusionWorks source. It composes the existing
`MenuNavigation`, package Button, Dialog, and semantic token roles. It adds no
tokens, dependencies, routing, account service, or application data.

## Public API

Import from
`@purplenimbus/inclusion-design-system/components/dashboard-layout`.

`DashboardLayout` requires consumer-owned `brand`, `account`,
`navigationItems`, `activeNavigation`, `onNavigationChange`, `header`, and
`children`. `navigationSections`, `navigationLabel`, and `contentLabel` are
optional. `brand` and `account` accept a `ReactNode` or a render function with
`{ compact, mobile }`, allowing consumer content to adapt to the shell rail.
The account slot stays at the bottom of the sidebar; the middle navigation area
scrolls independently.

The desktop rail can be uncontrolled with `defaultCompact` (default `false`),
or controlled with `compact` and `onCompactChange`. The existing
`MenuNavigation` owns the compact toggle, accessible labels, tooltips, and
selected navigation state. The mobile navigation uses an accessible Radix
Dialog drawer with dismissal, Escape handling, focus trap, and focus restoration;
it does not reserve a desktop-width rail on narrow screens. The drawer's
navigation can also use its existing compact control.

The shell provides no nested `main` landmark: it renders a sidebar, header
container, and labeled `section` content region so consumers may choose their
own page landmarks. The `header` slot is intended for `PageHeader` and remains
consumer-owned. Product routes, account actions, empty states, and persistence
are also consumer-owned. Use semantic token utilities and existing package
components; no metric, chart, table, or data-card content is implied.

The Layouts preview demonstrates fictional Common Ground venue identity and
Morgan Lee sample-account actions. Sidebar destination changes, account panels,
and button feedback are local preview behavior only.
