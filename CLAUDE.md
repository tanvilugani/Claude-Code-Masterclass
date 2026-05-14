# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server at http://localhost:3000
npm run build     # Production build
npm run lint      # ESLint
npm test          # Run all tests with Vitest
npx vitest run tests/components/Navbar.test.tsx  # Run a single test file
```

## Architecture

**Pocket Heist** is a Next.js 16 app (React 19, TypeScript, Tailwind CSS 4) using the App Router with two route groups:

- `app/(public)/` — unauthenticated pages (splash/home, login, signup, preview). Wrapped in a plain `<main className="public">` layout with no Navbar.
- `app/(dashboard)/heists/` — authenticated pages (heist list, `[id]` detail, `create`). Wrapped in a layout that renders `<Navbar />` above `<main>`.

The root `app/layout.tsx` provides the `<html>/<body>` shell and global CSS; the two route group layouts nest inside it.

**Routing intent** (not yet implemented): `app/(public)/page.tsx` is the splash/redirect page — logged-in users go to `/heists`, others to `/login`.

**Components** live in `components/<ComponentName>/` with an `index.ts` barrel export and a co-located CSS Module (e.g., `Navbar.module.css`).

**Tests** live in `tests/` mirroring the source structure (e.g., `tests/components/`). Vitest + jsdom + Testing Library; path aliases (`@/`) resolved via `vite-tsconfig-paths`.
