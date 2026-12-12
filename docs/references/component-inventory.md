# Component inventory and provenance

The original extraction source is the user-selected InclusionWorks single-page
mockup. Its reusable visual families are normalized from repeated inline
patterns; page-level navigation, hero copy and footer composition are not
library components. The historical extraction comprised five families and was
complete in its first and only chunk. Tables, lists, and form controls below
are later, user-requested derived extensions, not source-backed extraction.

| Family | Build contract | Dependencies/blockers | Importance evidence | Chunk | Status |
|---|---|---|---|---|---|
| Button | components/button.md | React + generated theme; none blocked | Three native button treatments across sign-in and primary/secondary CTAs; 3 usages in one consumer. Ghost, square-corner, icon, loading, and error options are user-approved derived additions to this original family. | Original extraction 1 + approved derived options | implemented |
| Badge | components/badge.md | React + generated theme; none blocked | Prominent live-webinar metadata pill; 1 usage. | Original extraction 1 | implemented |
| GlassPanel | components/glass-panel.md | React + generated theme; none blocked | Both footer information surfaces; 2 usages. | Original extraction 1 | implemented |
| AuroraBackground | components/aurora-background.md | React + generated theme; none blocked | Whole-page background signature; 1 prominent usage. | Original extraction 1 | implemented |
| AvatarGroup | components/avatar-group.md | React + generated theme; none blocked | One host panel consumer; 1 usage. | Original extraction 1 | implemented |
| Card | components/card.md | React + generated theme; package Button/Badge for composed actions/examples | User-requested reusable semantic information and image-card family with landscape and portrait media; not in original source. | Derived extension | implemented |
| CardCarousel | components/card-carousel.md | React + Card and package Button | User-requested one-card-at-a-time slider with positional indicators; not in original source. | Derived extension | implemented |
| Table | components/table.md | React + generated theme; no additional dependency | User-requested reusable semantic table family; no original source evidence. | Derived extension | implemented |
| List | components/list.md | React + generated theme; package Button for action examples | User-requested plain, icon-led and action list variants; no original source evidence. | Derived extension | implemented |
| Input | components/input.md | React + generated theme; no additional dependency | User-requested floating text, number, and currency fields; no original source evidence. | Derived extension | implemented |
| InputGroup | components/input-group.md | React + generated theme; no additional dependency | User-requested clean, flush grouped fields with editable, addon, select, and action segments; no original source evidence. | Derived extension | implemented |
| Slider | components/slider.md | Existing `@radix-ui/react-slider` | User-requested accessible single-value range control; no original source evidence. | Derived extension | implemented |
| OTP input | components/otp-input.md | Existing `input-otp` | User-requested digit-entry field; no original source evidence. | Derived extension | implemented |
| Dialog | components/dialog.md | Existing `@radix-ui/react-dialog` and package Button | User-requested accessible modal primitives; no original source evidence. | Derived extension | implemented |
| SearchInput | components/search-input.md | Existing InputGroup primitives and lucide-react | User-requested labeled native search control; no original source evidence. | Derived extension | implemented |
| Selection controls | components/selection-controls.md | Native HTML inputs and fieldsets, lucide-react demo icons | User-requested radio buttons, checkboxes, and icon-and-text selectable groups; no original source evidence. | Derived extension | implemented |
| Menus & Filters | components/menus.md | Existing `@radix-ui/react-dropdown-menu`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, package Button, lucide-react | User-requested dropdowns, horizontal/vertical icon menus, compact icon rail, semantic nested navigation, accessible count/status indicators, selectable and dropdown filter chips; no original source evidence. | Derived extension | implemented |
| Banner | components/banner.md | React + generated theme; package Button is composed in actions | User-requested small/large informational banners with optional icons, dismissal, and primary/secondary action slots; no original source evidence. | Derived extension | implemented |
| Stepper | components/stepper.md | React + generated theme; package primitives are optional for composed stories | User-requested horizontal and vertical onboarding progress navigation with accessible current, completed, upcoming, disabled, and error states; no original source evidence. | Derived extension | implemented |
| OnboardingLayout | components/onboarding-layout.md | React, GlassPanel, package `cn`; no additional dependency | User-requested responsive, composable onboarding page layout around consumer-owned content and progress; no original source evidence. | Derived extension | implemented |
| Breadcrumbs | components/breadcrumbs.md | React + generated theme; no additional dependency | User-requested semantic breadcrumb navigation with native links and current-page indication; no original source evidence. | Derived extension | implemented |
| PageHeader | components/page-header.md | React + generated theme; composes consumer-owned slots | User-requested responsive page heading with optional context, metadata, and actions; no original source evidence. | Derived extension | implemented |
| DashboardLayout | components/dashboard-layout.md | React, existing MenuNavigation, Button, Dialog, semantic tokens | User-requested responsive, collapsible application shell with consumer-owned sidebar, account, header, and spacious content slots; not in original source. | Derived extension | implemented |
| SettingsLayout | components/settings-layout.md | React + generated theme; no additional dependency | User-requested responsive settings composition with consumer-owned section navigation, semantic content, and action slots. | Derived extension | implemented |
| WeeklyAvailability | components/weekly-availability.md | React, package Button and Checkbox, native time inputs | User-requested controlled seven-day editor for recurring same-day time ranges with exported pure validation. | Derived extension | implemented |
| TeamMemberRow | components/team-member-row.md | React + existing List primitives | User-requested composable member row with avatar/initials, role, status, and action slots. | Derived extension | implemented |

Only the original Button treatments and the other four original families are
described as extracted. Button's separately documented ghost, square-corner,
icon, loading, and error options are derived extensions, not source evidence.
The Card,
CardCarousel, Table, List, control, Dialog, SearchInput, Menus & Filters, and
Banner, Stepper, Breadcrumbs, PageHeader, DashboardLayout, OnboardingLayout,
SettingsLayout, WeeklyAvailability, and TeamMemberRow previews demonstrate local sample
interactions only; they imply no
backend service, OTP verification, or native counterpart. The card demo's copied
local photos are illustrative preview assets and are not claims about actual
venues.
