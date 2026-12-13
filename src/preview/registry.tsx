import { lazy, type ComponentType } from 'react';
import { OverviewPage, ColorsPage, FontsPage, LayoutPage, BrandPage } from './foundations';

export interface PreviewEntry { id: string; name: string; description: string; Page: ComponentType }
export interface NavGroup { name: string; entries: PreviewEntry[] }
export const DESIGN_SYSTEM = {
  title: 'Inclusion Design System',
  description: 'The five source-extracted InclusionWorks families, with requested derived cards, carousels, tables, lists, breadcrumbs, page headers, dashboard, onboarding and settings layouts, team-member rows, weekly availability, menus, filters, banners, dialogs, search inputs, and form controls. Warm ivory, pastel auroras, frosted surfaces, and clear human typography.',
};
export const OVERVIEW_ENTRY: PreviewEntry = { id: 'overview', name: 'Overview', description: 'Foundations, five extracted families, and requested derived web extensions.', Page: OverviewPage };
export const NAV_GROUPS: NavGroup[] = [
  { name: 'Brand', entries: [{ id: 'brand-source', name: 'Source & identity', description: 'The original reference and retained mark.', Page: BrandPage }] },
  { name: 'Colors', entries: [{ id: 'colors', name: 'Palette & semantic roles', description: 'Source light palette and derived dark counterpart.', Page: ColorsPage }] },
  { name: 'Fonts', entries: [{ id: 'fonts', name: 'Typography', description: 'Outfit and Space Mono; extracted type hierarchy.', Page: FontsPage }] },
  { name: 'Layout', entries: [{ id: 'layout', name: 'Spacing & surfaces', description: 'Rounded geometry, glass panels and restrained motion.', Page: LayoutPage }] },
  { name: 'Layouts', entries: [
    { id: 'dashboard-layout', name: 'Dashboard layout', description: 'A responsive, collapsible application shell with consumer-owned navigation, account area, header, and intentionally spacious empty content.', Page: lazy(() => import('./demos/dashboard-layout')) },
    { id: 'settings-layout', name: 'Settings layout', description: 'Responsive section navigation and content/action slots with a local draft-versus-saved example.', Page: lazy(() => import('./demos/settings-layout')) },
    { id: 'page-header', name: 'Page header', description: 'Responsive page-heading composition with optional context, metadata, and consumer-owned actions.', Page: lazy(() => import('./demos/page-header')) },
    { id: 'onboarding-layout', name: 'Onboarding layout', description: 'A reusable onboarding composition with responsive progress and a restartable local three-step example.', Page: lazy(() => import('./demos/onboarding-layout')) },
    { id: 'stepper', name: 'Stepper', description: 'Horizontal and vertical onboarding progress with clear current, completed, upcoming, disabled, and error states plus a local working example.', Page: lazy(() => import('./demos/stepper')) },
  ] },
  { name: 'Actions', entries: [{ id: 'button', name: 'Buttons', description: 'Original primary, glass and subtle buttons with derived ghost, square-corner, icon, loading and error options.', Page: lazy(() => import('./demos/button')) }] },
  { name: 'Navigation & messages', entries: [
    { id: 'breadcrumbs', name: 'Breadcrumbs', description: 'Labeled semantic breadcrumb trails with native links, a current page, optional icons, and local preview destinations.', Page: lazy(() => import('./demos/breadcrumbs')) },
    { id: 'menus', name: 'Menus, dropdowns & filters', description: 'Accessible dropdown menus, left-aligned vertical and icon-only choices, compact and nested navigation, count/status indicators, filter chips, dropdown filters, and local results.', Page: lazy(() => import('./demos/menus')) },
    { id: 'chat', name: 'Chat & rich messages', description: 'Chat bubbles with rich parts: OpenStreetMap location, document, pick-list, action card and bar/line charts. Taps on list rows and card buttons come back as replies.', Page: lazy(() => import('./demos/chat')) },
    { id: 'banners', name: 'Banners', description: 'Small and large message surfaces with optional icons, dismissal, and working local primary or secondary actions.', Page: lazy(() => import('./demos/banners')) },
  ] },
  { name: 'Overlays', entries: [
    { id: 'dialogs', name: 'Dialogs', description: 'Accessible modal surfaces with informational, local form, and scrollable examples.', Page: lazy(() => import('./demos/dialogs')) },
  ] },
  { name: 'Data display', entries: [
    { id: 'badge', name: 'Badges', description: 'Mono labels with optional live indicator.', Page: lazy(() => import('./demos/badge')) },
    { id: 'avatar-group', name: 'Avatar group', description: 'Overlapping source placeholder avatars.', Page: lazy(() => import('./demos/avatar-group')) },
    { id: 'cards', name: 'Cards', description: 'Composable information and image cards with portrait and landscape proportions.', Page: lazy(() => import('./demos/cards')) },
    { id: 'card-carousel', name: 'Card carousel', description: 'One card at a time, with bounded controls, position indicators, keyboard navigation, and touch swipe.', Page: lazy(() => import('./demos/card-carousel')) },
    { id: 'table', name: 'Tables', description: 'Composable semantic tables with horizontal scrolling and density options.', Page: lazy(() => import('./demos/table')) },
    { id: 'lists', name: 'Lists', description: 'Plain, icon-led, and action-row list compositions.', Page: lazy(() => import('./demos/lists')) },
    { id: 'team-members', name: 'Team members', description: 'Composable semantic member rows with consumer role, status, and action slots plus a local role/removal story.', Page: lazy(() => import('./demos/team-members')) },
  ] },
  { name: 'Form controls', entries: [
    { id: 'inputs', name: 'Inputs', description: 'Floating text, numeric, and editable currency fields.', Page: lazy(() => import('./demos/inputs')) },
    { id: 'input-groups', name: 'Input groups', description: 'Flush, segmented fields with addons, native selects, and compact actions.', Page: lazy(() => import('./demos/input-groups')) },
    { id: 'combobox', name: 'Combobox', description: 'Searchable single-select for long lists, with keyboard navigation, keywords and match highlighting.', Page: lazy(() => import('./demos/combobox')) },
    { id: 'contact-fields', name: 'Phone & address', description: 'Phone number with a country picker (stored as E.164) and postal address fields with a Nigerian state picker.', Page: lazy(() => import('./demos/contact-fields')) },
    { id: 'search-inputs', name: 'Search inputs', description: 'Native search fields with shared labels, clear controls, and local filtering examples.', Page: lazy(() => import('./demos/search-inputs')) },
    { id: 'selection-controls', name: 'Radio & checkboxes', description: 'Native radio buttons, checkboxes, and icon-and-text choice groups with local form examples.', Page: lazy(() => import('./demos/selection-controls')) },
    { id: 'weekly-availability', name: 'Weekly availability', description: 'Controlled seven-day recurring same-day time ranges with local validation and edit states.', Page: lazy(() => import('./demos/weekly-availability')) },
    { id: 'sliders', name: 'Sliders', description: 'Accessible single-value sliders with size and range options.', Page: lazy(() => import('./demos/sliders')) },
    { id: 'otp-input', name: 'OTP inputs', description: 'Digit entry fields with paste and keyboard navigation.', Page: lazy(() => import('./demos/otp-input')) },
  ] },
  { name: 'Structure', entries: [
    { id: 'glass-panel', name: 'Glass panels', description: 'Default and soft frosted surfaces.', Page: lazy(() => import('./demos/glass-panel')) },
    { id: 'aurora-background', name: 'Aurora backgrounds', description: 'Lavender, peach and mint layers with grain.', Page: lazy(() => import('./demos/aurora-background')) },
  ] },
];
export const ALL_ENTRIES = [OVERVIEW_ENTRY, ...NAV_GROUPS.flatMap((group) => group.entries)];
if (new Set(ALL_ENTRIES.map((entry) => entry.id)).size !== ALL_ENTRIES.length) throw new Error('Duplicate design-system page IDs.');
