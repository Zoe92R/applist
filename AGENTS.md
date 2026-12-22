<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Applyst

Job application tracker: paste a job description, the AI parser structures it, and applications become a working queue sorted by the next step. Next.js, React, Tailwind v4.

## Imports

Always use the full `@/` path (`@/components/ui/cn`), never a relative one (`../cn`, `./Button`). This includes same-folder imports. ESLint enforces it.

Import a component from its own file (`@/components/ui/Tag/Tag`), not from its folder. Don't add single-file `index.ts` re-exports.

## Code style

Shared React hooks live in `components/ui/hooks/` as flat files (`components/ui/hooks/useCloseFocus.ts`), not loose in `components/ui/` and not in `lib/` (which is for pure, non-React logic). Give a hook its own folder only once it has companion files, such as a test.

Keep code DRY. Before writing a helper, search `lib/` for an existing one. Pure, non-UI logic (formatting, parsing, date math) doesn't belong in a component file. Put it in a topic file in `lib/` (`lib/dates.ts`), never a catch-all `utils.ts`, and import it from there. If you find the same logic in two places, move it to `lib/` rather than adding a third copy.

No magic numbers or strings in logic. A value that carries meaning (a default, a limit, a threshold) is a named constant in UPPER_SNAKE_CASE (`DEFAULT_PAGE_SIZE`, `MAX_PROCESS_STEPS`), defined once next to the code that owns it and imported everywhere else, including stories. Derive related values from it (`pageSizes[0]`) rather than repeating the number. Tailwind classes and one-off layout values in config objects (a column's `size`) are not magic numbers.

Object keys are quoted consistently: if one key needs quotes (`"circle-check"`), quote every key in that object. ESLint enforces it (`quote-props`). When no key needs quotes, follow the React, Tailwind and Storybook docs convention and leave them unquoted (`stories: [...]`).

Avoid `undefined` in types. Add `| undefined` to a callback parameter or return type only when "no value" is a real state the UI supports, such as a field the user can clear. If a library can produce `undefined` in a case the UI never needs, turn that case off with the library's option (DayPicker's `required`) rather than passing `undefined` on. Optional props (`value?: Date`) are fine: "not passed" is a real state.

Callback parameters get full names, even in one-line callbacks: `steps.map((step) => ...)`, `options.find((option) => ...)`, `setOpen((open) => !open)`, `(event) => ...`. No single letters like `s`, `o`, `e`. The one exception is an index, which stays `i`.

A set of named values (states, variants, sizes) is an `as const` object plus a type of the same name, never a bare string union and never a TS `enum`. Code compares against the object (`StepState.Current`), not a string literal (`"current"`); lookup tables use computed keys (`[StepState.Done]: ...`).

```ts
export const StepState = { Done: "done", Current: "current", Pending: "pending" } as const;
export type StepState = (typeof StepState)[keyof typeof StepState];
```

## Next.js

Cache Components is on (`cacheComponents`, `partialPrefetching` in `next.config.ts`). Cache with `'use cache'` and `cacheLife`, not implicit `fetch` caching or `revalidate` options.

Default to Server Components. Add `'use client'` only for state, effects or browser APIs.

`params` and `searchParams` are Promises: await them.

The React Compiler is on (`reactCompiler` in `next.config.ts`). Don't add `useMemo`, `useCallback` or `React.memo` by default; add one only if profiling shows a real problem or an effect dependency needs a stable identity.

Do authorization checks near the data (Server Components, Server Actions, Route Handlers), not only in Proxy. Proxy is not an authorization boundary.

Treat deprecation warnings as a signal to read the matching guide in `node_modules/next/dist/docs/`.

## Git

Before committing, run every check: `npx tsc --noEmit`, `npm run lint`, `npx vitest run` and `npm run build`. Run them once, when the work is finished, not after every small change. Fix what fails before asking to commit.

Never commit or push without asking first and getting a specific yes. After a change, leave it uncommitted, say which files changed, and ask. A yes to a fix is not a yes to commit or push it, and a yes to one commit or push doesn't cover the next.

## Decisions

`DECISIONS.md` records why each technical choice was made. When a significant choice is made (a library, a pattern, an architecture change), add an entry with the alternatives and trade-offs. Never write the **Why** or **Would change** lines yourself: leave them marked `(mine)` for the developer. Don't remove or rewrite the developer's own text.

## Design system

Token values (colors, fonts) live in `app/globals.css` (`@theme`) and `app/fonts.ts`; everything else is Tailwind's defaults. The rules for using them live in `design-system/*.md` (colors, typography, spacing, motion, content, states). The Applyst design system artifact (https://claude.ai/artifact/Bjx3BUNy8SeLAiwtMUQm29) is the visual reference and is updated after the code. Don't invent colors, sizes or spacing. If something isn't in the system, ask or pick the nearest existing step.

When reviewing or changing UI, read the `design-system/*.md` files that apply to the change (e.g. `states.md` for lists, tables and forms; `motion.md` for transitions) and check the diff against them. The bullets below are a summary, not the full rules.

- **Colors:** only the tokens in `design-system/colors.md`, plus `white`. Tailwind's default palette is off (`bg-neutral-600` works, `bg-slate-600` doesn't). Light theme only.
- **Color meaning:** `primary-600` means "act" (one primary button per view, links, focus ring), never decoration. Status color only on the status badge and the mobile card's left edge.
- **Units:** rem for type, spacing and component sizes; px only for 1px borders and rings, focus rings, shadows. Never override the root font-size.
- **Spacing:** Tailwind default steps from `design-system/spacing.md` (4, 8, 12, 16, 24, 32, 48, 64 px). No arbitrary values like `p-[11px]`. No negative margins (`-ml-0.5`): use uneven padding for optical nudges.
- **Type** (`design-system/typography.md`): Geist (`font-sans`); Manrope 800 only for the wordmark (`font-display`). Tailwind's size scale only: `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-2xl` (and `text-xl` for the wordmark and medium modal titles). Page, modal and section titles use `<Title level>` from `components/ui/Title/Title.tsx`, never a hand-styled heading. Label style is sentence case, never all caps. Form fields use `max-sm:text-base` below 640px.
- **Contrast:** every text pair reaches 4.5:1. Nothing lighter than `neutral-500` for text.
- **Focus:** `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600` on every interactive element.
- **Icons:** `lucide-react`, outline, `size-4` or `size-5`. `Icon` is `neutral-600` by default; pass `text-current` when it should match its parent (buttons, links, errors, badges). Icon-only buttons always carry `aria-label`. No emoji.
- **Motion** (`design-system/motion.md`): short and quiet, only the timings listed there, and everything respects `prefers-reduced-motion`.
- **Copy** (`design-system/content.md`): plain, short, sentence-style. Errors say what to do, inline; an error toast is only for failures with no place on screen (`states.md`). Confirmations are past-tense toasts ("Application added").
- **States** (`design-system/states.md`): every list, table and form has a defined empty, loading and error state before it ships.
- **Dates:** "Oct 14"; add the year only when it isn't the current year. Use `Intl.DateTimeFormat('en-US', ...)` and `tabular-nums` in columns.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
