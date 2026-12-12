# PageHeader build contract

Provenance: user-requested, product-agnostic web composition; not extracted from
the InclusionWorks source mockup. No additional dependency.

Public export:
`@purplenimbus/inclusion-design-system/components/ui/page-header`.

`PageHeader` requires `title: ReactNode` and optionally accepts
`description: ReactNode`, `breadcrumbs: ReactNode`, `meta: ReactNode`,
`actions: ReactNode`, `headingLevel: 1 | 2 | 3` (default `1`), native
`HTMLAttributes<HTMLElement>` except its conflicting string `title` attribute,
and `className`. It forwards native header attributes to its semantic `header`;
the component does not expose a ref.

The title is rendered at `headingLevel`; consumers should provide one
PageHeader per page and select the heading level appropriate to their page
outline (for example, level 2 when the consuming shell already provides an
`h1`). Breadcrumbs,
metadata and actions remain consumer-composed content. Use the package
`Breadcrumbs` for navigation, package `Badge` for metadata when appropriate,
and package `Button` for actions. An actions slot may hold one or more primary,
secondary, or custom controls; the component does not add labels, handlers,
routing, loading state, or persistence. Buttons retain normal native keyboard
and form behavior.

The composition wraps actions naturally on narrow layouts and places them
alongside the title block at medium widths. Long titles wrap rather than
overflow. Description and metadata are optional; avoid repeating the title in
the description.

The living preview actions only update local preview state. They do not save or
send information.
