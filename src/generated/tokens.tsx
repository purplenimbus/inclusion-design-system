/* GENERATED FROM tokens.json -- DO NOT EDIT. Run scripts/build-tokens.mjs. */
// Portable design tokens (colors as hex). Web consumes the theme via
// src/index.css; mobile (Expo) and any other platform import this object so the
// whole product shares one source of truth.
export const tokens = {
  "color": {
    "light": {
      "background": "#FAF9F6",
      "foreground": "#18181B",
      "card": "#FFFFFF",
      "cardForeground": "#18181B",
      "popover": "#FFFFFF",
      "popoverForeground": "#18181B",
      "primary": "#18181B",
      "primaryForeground": "#FFFFFF",
      "secondary": "#E2C2FF",
      "secondaryForeground": "#27272A",
      "accent": "#B5EAD7",
      "accentForeground": "#27272A",
      "muted": "#F4F4F5",
      "mutedForeground": "#52525B",
      "destructive": "#B91C1C",
      "destructiveForeground": "#FFFFFF",
      "border": "#E4E4E7",
      "input": "#D4D4D8",
      "ring": "#71717A",
      "chart1": "#E2C2FF",
      "chart2": "#FFD1B3",
      "chart3": "#B5EAD7",
      "chart4": "#34D399",
      "chart5": "#71717A",
      "sidebar": "#FAF9F6",
      "sidebarForeground": "#52525B",
      "sidebarBorder": "#E4E4E7",
      "sidebarPrimary": "#18181B",
      "sidebarPrimaryForeground": "#FFFFFF",
      "sidebarAccent": "#E2C2FF",
      "sidebarAccentForeground": "#27272A",
      "sidebarRing": "#71717A"
    },
    "dark": {
      "background": "#18181B",
      "foreground": "#FAF9F6",
      "card": "#27272A",
      "cardForeground": "#FAF9F6",
      "popover": "#27272A",
      "popoverForeground": "#FAF9F6",
      "primary": "#FAF9F6",
      "primaryForeground": "#18181B",
      "secondary": "#493555",
      "secondaryForeground": "#F2E4FF",
      "accent": "#224D40",
      "accentForeground": "#D8F8EC",
      "muted": "#27272A",
      "mutedForeground": "#D4D4D8",
      "destructive": "#FCA5A5",
      "destructiveForeground": "#450A0A",
      "border": "#52525B",
      "input": "#71717A",
      "ring": "#D4D4D8",
      "chart1": "#9D70C7",
      "chart2": "#C58F6A",
      "chart3": "#64B69B",
      "chart4": "#34D399",
      "chart5": "#A1A1AA",
      "sidebar": "#202023",
      "sidebarForeground": "#D4D4D8",
      "sidebarBorder": "#52525B",
      "sidebarPrimary": "#FAF9F6",
      "sidebarPrimaryForeground": "#18181B",
      "sidebarAccent": "#493555",
      "sidebarAccentForeground": "#F2E4FF",
      "sidebarRing": "#D4D4D8"
    }
  },
  "fontFamily": {
    "sans": [
      "Outfit",
      "sans-serif"
    ],
    "serif": [
      "Georgia",
      "serif"
    ],
    "mono": [
      "Space Mono",
      "monospace"
    ]
  },
  "radius": "1rem",
  "spacing": "0.25rem"
} as const;

export type Tokens = typeof tokens;
export default tokens;
