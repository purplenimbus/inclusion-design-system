# Breadcrumbs build contract

Provenance: user-requested, product-agnostic web extension; not extracted from
the InclusionWorks source mockup. No additional dependency.

Public export:
`@purplenimbus/inclusion-design-system/components/ui/breadcrumbs`.

`Breadcrumbs` accepts `items: BreadcrumbItem[]`, an optional landmark `label`
(default `"Breadcrumb"`), and optional `className`. Each item has a visible
`label`, an optional native link `href`, optional decorative `icon`, and an
optional `iconLabel` for a meaningful image icon. The final item is always the
current page and is rendered without a link; any item without `href` is also
rendered as text. The final item exposes `aria-current="page"`.

The component renders a labeled `nav`, ordered list, list items, and native
anchors. Separators are visual-only and hidden from assistive technology.
Icons without `iconLabel` are decorative; icons with a label are announced as
images. Link focus, Enter activation, browser context menus, and open-in-new-tab
behavior remain native. Breadcrumbs do not own routing or current-page state.
Keep labels concise and include enough ancestors to orient people without
repeating the full page title in the trail.

The living preview uses ordinary anchors with hash values that retain the
`page=breadcrumbs` preview selection while changing a demo-owned destination
indicator; no route service or backend is implied.
