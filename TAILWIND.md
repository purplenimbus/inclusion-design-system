# Tailwind v4 configuration

Tailwind v4 uses **CSS-first configuration**, not a mandatory
`tailwind.config.js`. This export includes that configuration through
`tailwind.config.css`, which imports the complete generated theme in
`src/index.css`.

## What the theme configures

- `@import "tailwindcss"` — Tailwind v4.
- `@import "tw-animate-css"` — animation utilities.
- `@plugin "@tailwindcss/typography"` — typography utilities.
- `@source "./components"` — scans this package's actual component source,
  including when installed inside `node_modules`.
- `@theme inline` — semantic colors, typography, radii, and other theme mappings.
- `:root` / `.dark` — light/dark token values.
- `@custom-variant dark (&:is(.dark *))` — class-based dark mode.
- Google Fonts import — Outfit and Space Mono.

The `@source` path resolves relative to `src/index.css`; preserve the folder
structure. Consumer application files are normally detected automatically.
If your build runs from a different directory or your files are ignored by
Tailwind, add an explicit source relative to **your own stylesheet**:

```css
@import "@purplenimbus/inclusion-design-system/tailwind.css";
@source "./";
```

Use literal full class names; Tailwind cannot discover dynamically assembled
strings such as `"bg-" + color`. Local library sources are covered, but if you
render preview stories in a different host, also register that preview directory.

## Dark mode

Add or remove the `dark` class on an ancestor, normally `<html>`:

```js
document.documentElement.classList.toggle("dark");
```

Theme preference and persistence remain the application's responsibility.

## Vite

Use `@tailwindcss/vite` as shown in README.md. The exported component browser's
`vite.config.ts` is already configured, with no Replit-specific plugins.

## PostCSS / other bundlers

Use the Tailwind **v4** PostCSS plugin, not `tailwindcss` directly as the plugin:

```sh
pnpm add -D tailwindcss@^4 @tailwindcss/postcss@^4 postcss
```

```js
// postcss.config.mjs
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

Import the theme once into the application's global stylesheet. Choose either
the Vite integration or the PostCSS integration; do not process the same
stylesheet through both.

## Keep token configuration synchronized

Edit `tokens.json` for token values, then run `pnpm tokens`.
For changes to generation rules, edit `scripts/theme-template.css` and/or
`scripts/build-tokens.mjs`, then regenerate. Keep the generated CSS and token
object together in distributions.

This is a **v4-only** export. It is not compatible with Tailwind v3 simply by
renaming the configuration file. No duplicate JavaScript theme configuration
is included, avoiding a second source of truth that could drift.
