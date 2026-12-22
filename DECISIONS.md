# Decisions

Why Applyst is built the way it is. Each entry: what was chosen, why, the alternatives, and what I would change.

The **Why** and **Would change** lines are for me to write in my own words. Lines marked _(draft)_ are suggestions to confirm or delete.

---

## Framework: Next.js (App Router, Cache Components)
- **Chose:** Next.js 16 with the App Router and Cache Components
- **Why:** _(mine)_
- **Alternatives:** Vite + React Router (simpler, client-only), Remix / React Router framework mode
- **Trade-off:** _(draft)_ more concepts to learn (Server Components, caching model); in return, server rendering and one codebase for UI and API routes
- **Would change:** _(mine)_

## Memoization: React Compiler
- **Chose:** React Compiler (`reactCompiler` in `next.config.ts`, with `babel-plugin-react-compiler`)
- **Why:** _(mine)_
- **Alternatives:** manual `useMemo`, `useCallback` and `React.memo`, or no memoization until profiling shows a need
- **Trade-off:** _(draft)_ automatic memoization and simpler components; in return, an extra build step, and libraries that change objects in place (TanStack Table) need care
- **Would change:** _(mine)_

## Table: TanStack Table
- **Chose:** `@tanstack/react-table`
- **Why:** _(mine)_
- **Alternatives:** AG Grid or MUI DataGrid (full-featured, own styling), a hand-built table
- **Trade-off:** _(draft)_ headless, so it fits our design system, but all markup and styling are written by hand
- **Would change:** _(mine)_

## UI primitives: Radix UI
- **Chose:** Radix primitives (checkbox, dialog, dropdown, popover, select, tooltip)
- **Why:** _(mine)_
- **Alternatives:** Headless UI, React Aria, a component kit such as shadcn/ui or MUI
- **Trade-off:** _(draft)_ accessible behavior (focus, keyboard, ARIA) for free, but styling stays our job
- **Would change:** _(mine)_

## Styling: Tailwind CSS v4 with design tokens
- **Chose:** Tailwind v4, tokens in `app/globals.css`, rules in `design-system/*.md`
- **Why:** _(mine)_
- **Alternatives:** CSS Modules, styled-components or other CSS-in-JS, vanilla CSS
- **Trade-off:** _(draft)_ fast and consistent, but long class lists; consistency depends on following the design-system rules
- **Would change:** _(mine)_

## Class names: clsx + tailwind-merge
- **Chose:** `clsx` and `tailwind-merge` behind one `cn` helper
- **Why:** _(mine)_
- **Alternatives:** class-variance-authority, template strings
- **Trade-off:** _(draft)_ two small dependencies, in exchange for conditional classes without conflicting Tailwind utilities
- **Would change:** _(mine)_

## Date picker: react-day-picker
- **Chose:** `react-day-picker`
- **Why:** _(mine)_
- **Alternatives:** native `<input type="date">`, a hand-built calendar, another date-picker library
- **Trade-off:** _(draft)_ accessible calendar with styling control, but another dependency to keep updated
- **Would change:** _(mine)_

## Icons: lucide-react
- **Chose:** `lucide-react`, outline style
- **Why:** _(mine)_
- **Alternatives:** Heroicons, Phosphor, inline SVGs
- **Trade-off:** _(draft)_ consistent, tree-shakable icon set; limited to what the library offers
- **Would change:** _(mine)_

## Component development and tests: Storybook + Vitest
- **Chose:** Storybook 10 with the Vitest addon and Playwright browser tests
- **Why:** _(mine)_
- **Alternatives:** Testing Library with jsdom only, Cypress or Playwright component tests, no component workbench
- **Trade-off:** _(draft)_ components are built and tested in isolation against real browsers, at the cost of more tooling and slower setup
- **Would change:** _(mine)_

## CI: GitHub Actions
- **Chose:** one GitHub Actions workflow (`.github/workflows/ci.yml`) that runs type check, lint, Storybook/Vitest browser tests and build on every pull request and every push to `main`
- **Why:** _(mine)_
- **Alternatives:** CircleCI or GitLab CI, relying only on the host's build check (e.g. Vercel), local pre-commit hooks only
- **Trade-off:** _(draft)_ lives next to the code and is free for this repo's size; in return, every PR waits on one job that installs Chromium for the browser tests, so it's slower than a lint-only check
- **Would change:** _(mine)_
