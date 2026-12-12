# Consuming Inclusion in web UI

All input frames use the same `rounded-md` corner treatment across every size:
text, number, currency, input groups, slider frames, OTP frames, and OTP cells.
The shared internal `FIELD_RADIUS` keeps them consistent. Slider tracks and
thumbs remain circular; grouped segments stay flush without nested radii.

Read `docs/AGENTS.md` first. Add `@purplenimbus/inclusion-design-system` as a
`workspace:*` dependency in the consumer, then run `pnpm install`.

Import the theme once in the consumer CSS:

```css
@import "@purplenimbus/inclusion-design-system/styles.css";
```

This provides Tailwind, component source scanning, token variables and fonts.
Do not duplicate the theme or copy components.

```tsx
import { Button } from "@purplenimbus/inclusion-design-system/components/ui/button";
import { Badge } from "@purplenimbus/inclusion-design-system/components/ui/badge";
import { GlassPanel } from "@purplenimbus/inclusion-design-system/components/ui/glass-panel";
import { AuroraBackground } from "@purplenimbus/inclusion-design-system/components/ui/aurora-background";
import { AvatarGroup } from "@purplenimbus/inclusion-design-system/components/ui/avatar-group";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, ImageCard } from "@purplenimbus/inclusion-design-system/components/ui/card";
import { CardCarousel, type CardCarouselItem } from "@purplenimbus/inclusion-design-system/components/ui/card-carousel";
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@purplenimbus/inclusion-design-system/components/ui/table";
import { List, ListActions, ListContent, ListDescription, ListEmpty, ListIcon, ListItem, ListTitle } from "@purplenimbus/inclusion-design-system/components/ui/list";
import { CurrencyInput, Input, NumberInput } from "@purplenimbus/inclusion-design-system/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupSelect } from "@purplenimbus/inclusion-design-system/components/ui/input-group";
import { SliderField } from "@purplenimbus/inclusion-design-system/components/ui/slider";
import { OTPCodeInput } from "@purplenimbus/inclusion-design-system/components/ui/otp-input";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@purplenimbus/inclusion-design-system/components/ui/dialog";
import { SearchInput } from "@purplenimbus/inclusion-design-system/components/ui/search-input";
import { Checkbox, CheckboxGroup, Radio, RadioGroup, type SelectionOption } from "@purplenimbus/inclusion-design-system/components/ui/selection-controls";
import { DropdownFilterChip, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger, FilterChip, MenuCountIndicator, MenuDotIndicator, MenuNavigation, MenuToggleGroup, MenuToggleItem } from "@purplenimbus/inclusion-design-system/components/ui/menus";
import { Banner } from "@purplenimbus/inclusion-design-system/components/ui/banner";
import { Stepper, type StepperStep } from "@purplenimbus/inclusion-design-system/components/ui/stepper";
import { OnboardingLayout } from "@purplenimbus/inclusion-design-system/components/onboarding-layout";
import { Breadcrumbs, type BreadcrumbItem } from "@purplenimbus/inclusion-design-system/components/ui/breadcrumbs";
import { PageHeader } from "@purplenimbus/inclusion-design-system/components/ui/page-header";
import { DashboardLayout, type DashboardLayoutSlotContext } from "@purplenimbus/inclusion-design-system/components/dashboard-layout";
import { SettingsLayout, type SettingsSectionLink } from "@purplenimbus/inclusion-design-system/components/settings-layout";
import { WeeklyAvailability, AVAILABILITY_DAYS, createAvailabilityRange, createDefaultWeeklyAvailability, validateWeeklyAvailability } from "@purplenimbus/inclusion-design-system/components/ui/weekly-availability";
import { TeamMemberRow, type TeamMemberRowProps } from "@purplenimbus/inclusion-design-system/components/ui/team-member-row";
import { cn } from "@purplenimbus/inclusion-design-system/lib/utils";
```

`Breadcrumbs` takes a list of `{ label, href?, icon?, iconLabel? }` items and an
optional navigation `label`. It renders a labeled navigation landmark, ordered
list, native links, visual-only separators, and an unlinked final item with
`aria-current="page"`. Icons are decorative unless `iconLabel` is supplied.
Links retain browser and keyboard behavior; the consumer owns route destinations.

`PageHeader` requires a `title` and optionally accepts `description`,
`breadcrumbs`, `meta`, and `actions` ReactNode slots, `headingLevel={1|2|3}`
(default `1`), plus native header attributes. Use a lower heading level when the
consumer shell already renders the page's `h1`. Compose `Breadcrumbs`, `Badge`,
and package `Button` as needed.
Actions remain consumer-owned, and naturally wrap on narrow screens; long titles
wrap without clipping. Use a single PageHeader per page to provide its `h1`.
Neither component owns product state or navigation behavior.

`DashboardLayout` is a composable responsive shell with consumer-owned `brand`,
`account`, `navigationItems`, `activeNavigation`, `onNavigationChange`, `header`,
and `children` slots. It uses the existing `MenuNavigation` for desktop
collapsing and navigation; provide `compact` with `onCompactChange` for
controlled state, or `defaultCompact` for uncontrolled state. The optional
`brand` and `account` slots can be `ReactNode`s or render functions receiving
`{ compact, mobile }` (`DashboardLayoutSlotContext`) to adapt their contents to
the compact rail. Account/footer content is pinned below independently
scrollable navigation. On narrow screens the sidebar becomes a dismissible,
focus-managed Dialog drawer rather than a fixed-width rail.

The shell renders no `main` landmark: its header and labeled section content
region leave page landmarks to the consumer. Compose a `PageHeader` in `header`;
choose the content semantics and empty state in `children`. It provides no
product navigation, account behavior, persistence, or dashboard data.

`SettingsLayout` composes a consumer-owned title, description, section links,
content, and optional action footer. It uses native fragment links and compact
horizontal navigation on small screens, changing to a vertical section list at
larger widths. Match each section link ID to a semantic content section. Forms,
active navigation updates, draft state, save/cancel behavior, and persistence
remain consumer-owned; associate footer controls with a form using native form
attributes if needed. Supply `activeSection` and `onActiveSectionChange` when the
consumer wants to keep the current-navigation indication in sync. For
hash-routed consumers, provide a route-preserving per-section `href` and an
`onNavigate` callback that scrolls/focuses the matching section and returns
`true`; only a handled navigation prevents the anchor default. Otherwise native
anchor behavior is preserved.

`WeeklyAvailability` is controlled by seven stable day IDs and interval IDs.
Compose `createDefaultWeeklyAvailability()` for weekday 09:00–17:00 defaults
(weekends closed), then pass the current `value` and `onChange`. Multiple
same-day ranges are supported and edited with native time inputs. The exported
pure `validateWeeklyAvailability` checks required `HH:mm`, end-after-start, and
same-day overlap (adjacent intervals are allowed; overnight is not inferred).
The consumer must block its Save action when issues are returned. Times are
local wall-clock values; timezone policy is consumer-owned. All days closed is
valid. Add/remove preserves range IDs and moves focus to the new or adjacent
control. A missing day is displayed closed; the first edit normalizes the
controlled output to all seven days. Set a distinct optional `namePrefix` per
editor so native time inputs contribute uniquely named values to `FormData`.

`TeamMemberRow` composes the semantic `List` pieces as a noninteractive row.
Provide a visible `name`, then optional secondary text, avatar, and consumer
role/status/action slots. Rows do not implement role policy, authorization,
invitation delivery, or backend behavior. See the team-members story for local
role changes, confirmation, empty, and disabled-row examples.

Button's source-extracted variants remain `primary`, `glass`, and `subtle`;
the explicitly requested derived `ghost` variant is also available. Sizes stay
`default` and `large`. Optional `corners="pill" | "square"` controls only the
radius and defaults to the original pill. Optional
`state="default" | "loading" | "error"` adds accessible loading/error feedback;
loading is busy and natively disabled, while error remains retryable unless
`disabled` is passed. Optional `leadingIcon` / `trailingIcon` slots are
decorative. Explicit `iconOnly` opts into compact icon-only layout and requires
a non-empty `aria-label` in TypeScript (and rejects a blank label at runtime).
Original defaults, child composition, native props/ref/form behavior, and
`className` overrides are unchanged. See
`references/components/button.md` for the full button contract and example.

`Checkbox`, `Radio`, `CheckboxGroup`, and `RadioGroup` are user-requested derived
web controls, not extracted patterns. Standalone inputs retain native labels,
refs, attributes, keyboard behavior, and form participation. Groups take a
`legend` and `options` with a `value`, `title`, optional `description`,
`leadingIcon`, and `disabled`. Use `RadioGroup` for one choice with
`value` / `onValueChange`, and `CheckboxGroup` for independent choices with
`values` / `onValuesChange`. Set `name` to include selections in native
`FormData`. Uncontrolled defaults are also supported; controlled form resets
must reset the owning state. See
`references/components/selection-controls.md` for the full contract.

Buttons accept standard native button props and refs. Badge accepts `live`.
GlassPanel tones: `default`, `soft`. AuroraBackground accepts ordinary div props.
AvatarGroup uses the two placeholder silhouettes from the source and accepts an
accessible `label`; it does not claim to provide a photographic avatar service.

Card and CardCarousel are user-requested derived web families, not patterns
extracted from the original mockup. `Card` renders a noninteractive semantic
`article`; compose its `CardHeader`, `CardTitle`, `CardDescription`,
`CardContent`, and `CardFooter` pieces as needed. `ImageCard` also renders an
article and requires `src` and descriptive `alt` text. Its optional
`orientation="landscape" | "portrait"` (default `landscape`) sets a 16:9 or 3:4
media ratio using `object-fit: cover`; it does not stretch the source image.
Both card surfaces accept native article attributes and refs. Put package
Buttons in card content/footer as separate actions; never make the whole article
a fake button or nest interactive controls.

`CardCarousel` accepts an accessible `label`, `items: CardCarouselItem[]`
(`{ id, label, content }` with unique, stable IDs), optional `emptyMessage`, and `className`. Set the
contained `ImageCard` orientation to choose landscape or portrait carousel
slides. It renders exactly one item at a time; only the active item's
content is mounted, so inactive content cannot be focused or announced. The
carousel uses non-wrapping bounds, disables previous/next at either end, exposes
the current `N of total` position, and provides one accessible, clickable
position button per item. Empty and one-item lists are supported; when item
count shrinks, the visible position is clamped to a valid item. The region and
its controls support Left/Right and Home/End; card actions and text-entry
controls keep their native keyboard behavior. Horizontal touch swipes advance
or reverse one card. There is no autoplay, backend behavior, or external image
dependency.

Table and List are user-requested derived extensions, not components extracted
from the original webinar mockup. Table composes native `table`, `thead`,
`tbody`, `tfoot`, `tr`, `th`, `td`, and `caption` elements, forwards their native
props and refs, and provides a horizontally scrollable surface. Its scroll
region is keyboard-focusable, visibly focused, and named from the table's
`aria-label` (or “Scrollable table”). `Table` accepts
`density="comfortable" | "compact"`; use `TableHead` for column headers and
`scope="row"` for row headers.

List composes a native `ul` and noninteractive `li` rows. Its optional pieces
are `ListIcon`, `ListContent`, `ListTitle`, `ListDescription`, `ListActions`,
and `ListEmpty`; `List` accepts `density="comfortable" | "compact"` and
`divided`. Render package `Button` components inside `ListActions` for separate,
focusable actions. Rows do not become clickable; disabled rows use
`ListItem disabled`, and each disabled action must also disable its Button.
`ListIcon` marks its content decorative. Give icon-only action Buttons an
accessible name. Action rows stack their actions below the icon/text row on
narrow screens by default; the primitives provide this layout without
consumer-specific responsive overrides.

Input, NumberInput, CurrencyInput, SliderField, and OTPCodeInput are also
user-requested derived web controls, not source-extracted patterns. They share
`size="sm" | "md" | "lg"` (default `md`), visible focus, helper/error
descriptions, and disabled/invalid states. Text fields use associated floating
labels that rise on focus or when filled; slider and OTP labels remain
persistently elevated inside rounded field frames. Native input props and refs
are forwarded. OTP cells flex to fit narrow containers. SliderField is a single
numeric value with controlled `value`/`onValueChange` and uncontrolled
`defaultValue`.

NumberInput remains a native `type="number"` field. Its `onChange` event
provides the browser's string `currentTarget.value`; use that string to preserve
the empty value, then parse only when the product needs a number. Native
`min`, `max`, and `step` remain in effect.

CurrencyInput requires a fixed currency code such as `"USD"`. The code is a
single flush segment beside the field; no currency symbol is repeated. Its
`value`, `defaultValue`, and `onChange` values are unformatted decimal strings;
no rounding or caret-moving formatting is applied. Decimal grammar is optional leading minus, digits, and
optional period plus fractional digits; grouping separators and currency text
are left untouched and shown as invalid after blur rather than silently
rewritten. This is an editable field, not a financial calculation/formatting
engine.

`InputGroup` is a user-requested derived extension. Compose its one required
floating-label `InputGroupInput` with optional static `InputGroupAddon`,
accessible native `InputGroupSelect`, and `InputGroupButton` segments. The group
provides one continuous reduced-radius outline, shared `sm | md | lg` heights,
flush dividers, helper/error associations, and group-wide disabled propagation.
Set `InputGroup`'s `id` to control the editable input ID. Give each select an
`aria-label`; give icon-only action buttons an accessible name. Native input,
select, and button props and refs are preserved; the action defaults to
`type="button"`. Native select options retain their own disabled states. Group
selection is presentation/state only: the components do not convert values,
search data, or call a service.

OTPCodeInput supports `length`, controlled `value`/`onValueChange` or
`defaultValue`, and the installed `input-otp` keyboard, paste, and autofill
behavior. It only collects local digits; no sending or verification feature is
provided.

`Dialog` is a user-requested derived modal family, composed from Radix Dialog
and the package Button. Compose `DialogTrigger asChild` with a Button and give
each `DialogContent` an accessible `DialogTitle` and `DialogDescription`.
Content includes its own named close icon, modal focus behavior, dismissal, and
viewport-bounded inner scrolling. Footer actions can use
`DialogClose asChild`; native form submission and product state remain in the
consumer. Choose optional `size="sm" | "md" | "lg"`.

`SearchInput` is a user-requested derived control built from InputGroup. It
forwards native `type="search"` attributes and refs, supports `sm | md | lg`,
controlled `value`/`onValueChange` or `defaultValue`, and optional `onSearch`
on Enter and an appended Search action (`searchButton`). Clear is an accessible
non-submit button, appears only for a nonempty editable value, updates
`onValueChange` once, and restores focus; controlled `value` requires
`onValueChange`. Native `onChange` observes typing and is not synthesized by
programmatic clearing. When `onSearch` is present, Enter calls it and prevents
native form submission; without `onSearch`, Enter retains native form behavior.
IME composition is respected. An appended action and clear control never submit
the form. The component does not supply suggestions or a search service.

`menus.tsx` and `banner.tsx` provide user-requested derived web families;
neither is extracted from the source mockup. Compose `DropdownMenu` with its
Radix-backed `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`,
`DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, and
`DropdownMenuRadioItem` primitives. `DropdownMenuContent` portals, fits the
available viewport, scrolls long content, and uses the package's semantic
popover surface. Use package `Button` with `DropdownMenuTrigger asChild`;
optional item icons are decorative.

`MenuToggleGroup` and `MenuToggleItem` compose Radix Toggle Group as a single
choice menu-like control. Set `orientation="horizontal" | "vertical"` (the
default is horizontal); the group forwards Radix props and ref and automatically
lays out its contents in a matching row or column. A caller `className` can
override the default layout. Set a meaningful `aria-label`; items support
optional decorative `leadingIcon`. Vertical items align leading icons and labels
to the left edge; horizontal item content remains centered. `iconOnly` makes a
vertical toggle glyph-only, requires a non-empty explicit `aria-label`, and
supplies a Radix tooltip on hover/focus.
Controlled `value` / `onValueChange` makes selection owner-controlled; an empty
value means no selection. Radix provides roving focus and orientation-aware
arrow-key navigation. These are local choices, not navigation links.

`MenuNavigation` is the separate semantic `nav`/list option for navigation-like
content. It accepts `label`, `items`, controlled `value`/`onValueChange`,
optional nested `sections`, and `compact`/`onCompactChange` for its collapsible
icon rail. Items and section children carry unique IDs, text labels, decorative
icons, optional disabled state, count, and text status. Native disclosure
buttons expose expanded/controls relationships, preserve selected child state
when collapsed, and leave normal Tab and Enter/Space behavior intact. Compact
controls keep accessible names and hover/focus tooltips. Disabled choices do
not activate. `MenuCountIndicator` exposes numeric counts (including zero) with
an accessible count description; `MenuDotIndicator` includes a visible text
label so status is not color-only. These primitives contain no product routing
or live data.

`FilterChip` is a compact toggle button with controlled `selected`, `onClick`,
optional decorative `leadingIcon` / `trailingIcon`, disabled handling, and
`aria-pressed`. The label truncates between non-shrinking icon slots.
`DropdownFilterChip` accepts `label`, `options` (`value`, `label`, optional
`icon` and `disabled`), controlled `selectedValues` /
`onSelectedValuesChange`, and optional `leadingIcon` or open-state control. It
uses an actual Radix checkbox menu; selections can remain open so multiple
values can be chosen. Compose chips separately: do not nest controls or place
sibling clear actions inside a chip.

`Banner` is a semantic message surface with required `title`, optional body
children, `size="sm" | "lg"` (default `sm`), optional decorative `leadingIcon`,
`role="status" | "alert" | "region"` (default `status`), `onDismiss`, and
`primaryAction` / `secondaryAction` ReactNode slots. Supply package Buttons to
the action slots. Close appears only when `onDismiss` is provided and is
accessible by the name “Dismiss message”. Dismissal and action work is owned by
the consumer; use `alert` only for urgent information. These families include
no product navigation, backend, or service behavior.

`Stepper` is a user-requested derived web family for ordered progress
navigation; it does not render panels or own form values. Import `Stepper` and
`StepperStep` from `components/ui/stepper`. Provide `steps` with stable `id`,
visible `title`, optional short `description` and decorative `icon`, and
optional `disabled` or `error` flags. `currentStep` is the zero-based index.
Set `orientation="horizontal" | "vertical"` (default `horizontal`), an optional
accessible `label`, and optional `className`. When `onStepChange` is supplied,
enabled current and completed steps render named native buttons; future steps
are disabled by default, and `allowNonLinear` explicitly permits selecting
future enabled steps. Disabled steps can never be selected. Without
`onStepChange`, the ordered list is display-only. Consumers own validation,
forms, panels, and any rule for marking a step complete; steps before the
current index receive completed markers. Error and completed markers use
distinct icons in addition to semantic text, not color alone. List semantics,
`aria-current="step"`, visible keyboard focus, dark tokens, and reduced-motion
compatibility are included. Completed connectors are solid and upcoming
connectors dashed, providing a non-color progress cue. Use the family story for
local-only examples; it does not submit or persist user data. Set `completed`
after the entire sequence is finished to mark every step checked, remove
`aria-current`, and disable navigation (including any supplied callback).
Interactive accessible names include each step's status and unavailable state.

`OnboardingLayout` is a user-requested derived page composition, not an
extracted source page. Import it from
`@purplenimbus/inclusion-design-system/components/onboarding-layout`. It requires
a `heading` and active-panel `children`, and optionally accepts `help`,
consumer-owned `progress` and `actions` ReactNode slots, and `className`.
Compose it with Stepper, form controls, and Buttons as needed. It does not own
form state, validation, step navigation, data, links, or persistence, and
renders a section rather than a nested `main` landmark.

Toggle `.dark` on the consumer root for the derived dark theme.
Render a Button and confirm typechecking and theme loading before broader work.
Keep product state, links, data and screens in the consumer. No toast hooks,
charts, or React Native components are shipped. The requested web control
families do not add React Native counterparts. Do not import nonexistent APIs.

Canvas mockups must be re-homed under the sandbox design-system entry according
to the mockup-sandbox skill, not merely restyled at the previous source path.
Apply only after the user's approval.
