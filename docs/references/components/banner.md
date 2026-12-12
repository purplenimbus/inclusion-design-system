# Banner build contract

## Provenance

Banner is a user-requested derived web family, not a source-extracted pattern.
It uses the package's warm semantic surface, rounded geometry, readable type,
and optional Lucide icon. It adds no tokens or dependencies.

## Public API

Import `Banner`, `BannerProps`, and `BannerSize` from
`@purplenimbus/inclusion-design-system/components/ui/banner`.

`Banner` requires a `title` and accepts body `children`, `size="sm" | "lg"`
(default `sm`), decorative `leadingIcon`, `role="status" | "alert" | "region"`
(default `status`), optional `onDismiss`, and `primaryAction` /
`secondaryAction` ReactNode slots. Provide package Buttons for CTA slots. The
dismiss control is rendered only when `onDismiss` is supplied.

## Semantics and behavior

- `status` is the default polite announcement role for ordinary information.
  Choose `alert` only when information is genuinely urgent.
- The dismiss icon is a native, focusable button named “Dismiss message”.
- Primary and secondary action slots lay out and wrap independently from the
  message content; the component does not own their action behavior.
- Dismissal, navigation, persistence, and service behavior remain consumer
  responsibilities.

The preview demonstrates sm/lg with and without icons,
dismissible/non-dismissible examples, primary-only, secondary-only, and dual
CTA examples with honest callback-only local feedback and restore behavior.
