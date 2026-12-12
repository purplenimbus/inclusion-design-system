# Inclusion Design System

React components, design tokens and a Tailwind v4 theme, shared by every Purple Nimbus
app (Manilla, Family Estate, and what comes next). Shipped as TypeScript source, so apps
compile it themselves (`transpilePackages` in Next.js).

## Use it in an app

1. Tell npm where `@purplenimbus` packages live. Add an `.npmrc` next to the app's `package.json`:

   ```ini
   @purplenimbus:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${NPM_TOKEN}
   ```

   `NPM_TOKEN` is a GitHub token with `read:packages`. Set it in your shell locally and in
   the build environment (Laravel Cloud, Vercel). Never commit the token itself.

2. Install it:

   ```sh
   npm install @purplenimbus/inclusion-design-system
   ```

3. In Next.js, compile it with the app (`next.config.ts`):

   ```ts
   transpilePackages: ["@purplenimbus/inclusion-design-system"],
   ```

4. Import the theme once and use the components:

   ```css
   @import "@purplenimbus/inclusion-design-system/styles.css";
   ```

   ```tsx
   import { Button } from "@purplenimbus/inclusion-design-system/components/ui/button";
   ```

See `docs/consuming-web.md` and `docs/consuming-expo.md` for the details.

## Release a new version

Change the code, then:

```sh
npm version patch   # or minor / major
git push --follow-tags
```

The `Publish` workflow checks the types and publishes the tagged version. Apps pick it up
with `npm update @purplenimbus/inclusion-design-system`. Use semver: breaking changes to a
component's props or the tokens are a major version.

---


This is a self-contained **React + TypeScript source package** with the living
component browser, reusable components/layouts, design tokens, and CSS-first
Tailwind v4 configuration. It is not a precompiled JavaScript library.

## Run the component browser

Requires Node.js 20.19+ in the 20.x line, or 22.12+; pnpm; and a modern
Tailwind v4-compatible browser.

```sh
cd inclusion-design-system
pnpm install
pnpm dev
```

Open the local URL printed by Vite. No Replit account, environment variables,
API keys, backend, or parent workspace is required.

```sh
pnpm typecheck
pnpm build
pnpm serve
```

The build produces the static **component browser** in `dist/`, not compiled
library entry points. The package intentionally retains `private: true` to avoid
accidental public publication. Review ownership and licensing of fonts, images,
source references, and dependencies before redistribution; this export does not
grant additional rights.

## Include it in another React application

Place this folder alongside your application, then install it locally:

```sh
# Run from the consuming application's folder; adjust the path as needed.
pnpm add ../inclusion-design-system
pnpm add -D tailwindcss@^4 @tailwindcss/vite@^4
```

The package name remains `@purplenimbus/inclusion-design-system` for import
compatibility; the export has no `workspace:*` or `catalog:` dependency
requirements. In a pnpm monorepo, you may instead register it as a workspace
package and use a `workspace:*` dependency.

For Vite, add the Tailwind plugin alongside the existing React plugin:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

Import the theme **once** at the beginning of your application's CSS:

```css
@import "@purplenimbus/inclusion-design-system/tailwind.css";
```

Do not also import `tailwindcss` or `styles.css`; the theme already includes them.
Then import components directly:

```tsx
import { Button } from "@purplenimbus/inclusion-design-system/components/ui/button";
import { PageHeader } from "@purplenimbus/inclusion-design-system/components/ui/page-header";

export function Example() {
  return (
    <section className="bg-background p-6 text-foreground">
      <PageHeader
        title="Your workspace"
        description="Styled with Inclusion."
        actions={<Button>Get started</Button>}
      />
    </section>
  );
}
```

Your bundler must support TypeScript/TSX dependencies. For frameworks that
require explicit dependency transpilation, include this package (for example,
Next.js `transpilePackages: ["@purplenimbus/inclusion-design-system"]`).
This export does not promise React Server Component compatibility.

## What's included

- `tailwind.config.css` — convenient v4 configuration entry point.
- `src/index.css` — generated `@theme`, variables, source scanning, and styles.
- `tokens.json` — editable source of truth for colors, typography, spacing, radius.
- `src/generated/tokens.tsx` — portable generated token data.
- `src/components/` and `src/lib/` — reusable React components and utilities.
- `src/preview/` — working examples, variants, and states in the browser.
- `public/` — preview images and brand assets.
- `scripts/` — local token generation.
- `docs/` — original design guidelines, component contracts, consumption guides.

The original docs retain workspace/canvas guidance. For **standalone setup**,
this README and `TAILWIND.md` take precedence over workspace-specific commands.
Product-specific venue prototypes are intentionally not included.

## Customize the theme

Edit `tokens.json`, then run `pnpm tokens`. The dev preview also regenerates
on token changes. Do not edit generated CSS/token snapshots by hand.

Outfit and Space Mono are loaded from **Google Fonts**, requiring internet access;
fonts are not bundled for offline use. Demo images are local. Components remain
application-agnostic: auth, invitations, saving to a database, and navigation
destinations belong in the consuming application.

See `TAILWIND.md` for source scanning, dark mode, and non-Vite setup.
