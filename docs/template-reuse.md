# Reusing the workspace template

This artifact is self-contained: token generation, React components, preview
pages, source references, and rendered logo assets are all inside this directory.
Its packages use concrete version ranges and its TypeScript configuration does
not extend a project-level file. No sibling artifact or workspace library is
needed to run it.

Start with `AGENTS.md`, `visual-language.md` and `consuming-web.md`. Preserve the
visual language, but author new product content instead of copying the source
webinar text.

The preview's Vite configuration requires `PORT` and `BASE_PATH`, supplied by the
artifact's managed workflow when registered in a new project. For a standalone
local verification, run:

```sh
pnpm install
PORT=5173 BASE_PATH=/ pnpm run build
PORT=5173 BASE_PATH=/ pnpm run dev
```

Fonts load from Google Fonts; internet access is required for Outfit and Space
Mono. Fallbacks remain defined if external font loading is unavailable.

Apply to existing screens only after approval. For canvas mockups, follow the
design-system entry and re-homing procedure; do not restyle the old source file
in place.
