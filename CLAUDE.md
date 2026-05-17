# CLAUDE.md — Project Intelligence

Read this before writing a single line. Every decision should be traceable to a rule here.

---

## 1. First Principles

| Principle | Rule |
|-----------|------|
| **Single Responsibility** | One component, one job. One module, one domain. If you need an "and" to describe it, split it. |
| **Open / Closed** | Components extend via props; their internals never change for a caller's convenience. |
| **DRY** | Three or more usages of the same logic → extract to a hook, util, or component. Two usages → wait. |
| **YAGNI** | Build what is asked. No config flags, no future escape hatches, no speculative parameters. |
| **KISS** | The simplest solution that works is correct. Complexity requires justification; simplicity does not. |
| **Composition** | Compose small focused pieces. Never reach for inheritance or a large multi-purpose component. |

Before adding any abstraction: *does this logic exist in more than one place right now?* If not, don't abstract yet.

---

## 2. Code Conventions

### Naming — snake_case everywhere (with one required exception)

| Thing | Convention | Example |
|-------|-----------|---------|
| Files & folders | `snake_case` | `user_profile.tsx`, `use_auth.ts` |
| Variables | `snake_case` | `const user_name = ...` |
| Functions & methods | `snake_case` | `function fetch_user_data(): Promise<User>` |
| Custom hooks | `snake_case` | `function use_theme()` |
| Module-level constants | `SCREAMING_SNAKE_CASE` | `const MAX_RETRIES = 3` |
| **React components** | **`PascalCase` — required exception** | `function UserCard()` — JSX treats lowercase as DOM elements |
| TypeScript types & interfaces | `PascalCase` | `interface UserProfile {}` |
| CSS custom properties | `--kebab-case` | `--color-bg-primary` |
| Tailwind class strings | as-is | Tailwind's own kebab-case tokens |

### TypeScript rules

- Strict mode is always on. No `any`, ever. Use `unknown` and narrow it.
- Explicit return types on all exported functions.
- Prefer `interface` for object shapes; `type` for unions, intersections, and utility types.
- Never use `// @ts-ignore`. Fix the type instead.
- Prefer named exports. Default exports are only for Next.js page/layout files (framework requirement).
- Do not use `as unknown as X` unless there is a comment on the line above explaining exactly why.

### Component rules

- Props interface is declared directly above the component function, in the same file.
- Destructure props in the function signature — never write `props.foo` inside the body.
- Boolean props default to `false`. String props that map to style variants must be a typed string union, not `string`.
- No inline object literals in JSX (`style={{ color: "red" }}`). Use CSS custom properties or Tailwind.
- Conditional class strings: build a lookup object keyed by variant/size and index into it. Never construct class strings with ternary chains.

### File rules

- One exported component per file.
- Barrel `index.ts` files only re-export — no logic, no JSX.
- Test files live next to the file they test: `button.test.tsx` beside `button.tsx`.
- Never import from `@/app/` inside `@/components/`. Data flows down, not back up.

---

## 3. Design Tokens & Brand Colors

All visual values live in [`styles/tokens.css`](styles/tokens.css) as CSS custom properties.  
**Never hard-code hex values, pixel values, or opacity values in component files.**

### Token naming pattern

```
--{category}-{role}-{modifier?}
```

Examples: `--color-text-primary`, `--space-4`, `--radius-md`, `--shadow-lg`

### Semantic color map

| Token | Light | Dark | Intended use |
|-------|-------|------|-------------|
| `--color-bg-primary` | gray-50 | gray-950 | Page background |
| `--color-bg-secondary` | gray-100 | gray-900 | Subtle areas, sidebars |
| `--color-bg-surface` | white | gray-900 | Cards, panels |
| `--color-bg-elevated` | white | gray-800 | Dropdowns, modals |
| `--color-text-primary` | gray-900 | gray-50 | Body text |
| `--color-text-secondary` | gray-600 | gray-400 | Supporting text |
| `--color-text-muted` | gray-400 | gray-600 | Placeholder, meta, disabled |
| `--color-border` | gray-200 | gray-800 | Default dividers |
| `--color-border-strong` | gray-300 | gray-700 | Emphasized borders |
| `--color-accent` | gray-900 | gray-50 | Primary action background |
| `--color-accent-fg` | white | gray-900 | Text on accent background |
| `--color-error` | #dc2626 | — | Error state |
| `--color-success` | #16a34a | — | Success state |
| `--color-warning` | #d97706 | — | Warning state |

### Dark mode

Semantic tokens are swapped inside `@media (prefers-color-scheme: dark)` in `tokens.css`.  
Never write component-level dark mode overrides.

### Extending the palette

1. Add the primitive to the gray scale section (or a new named palette section).
2. Map it to a semantic token.
3. Never add a semantic token without a primitive backing it.

---

## 4. Component Architecture

### Folder map

```
components/
  ui/           ← Tier 1: atoms — Button, Input, Card, Badge, Icon …
  layout/       ← Tier 2: shells — Header, Footer, Sidebar, PageWrapper …
  features/     ← Tier 3: domain components composed from Tier 1 + 2
hooks/          ← Shared stateful logic; no JSX
lib/            ← Pure utilities, constants, typed API clients
types/          ← Shared TypeScript types; no logic, no imports from components
app/            ← Next.js App Router pages and layouts only
styles/         ← globals.css + tokens.css; no component-specific styles
```

### Component tiers

**Tier 1 — UI (atoms)**  
No business logic. No data fetching. Driven entirely by props.  
Must accept `className` for external layout overrides.  
Should be usable in isolation in any React project.

**Tier 2 — Layout**  
Structural shells. Accept slot props (`logo`, `nav`, `children`, `actions`).  
No data fetching. No business state.

**Tier 3 — Feature components**  
Composed from Tier 1 + 2. May hold local state via hooks.  
May call server actions or API routes.  
Live in `components/features/{feature_name}/`.

**App layer**  
`app/` pages import Tier 3 (or Tier 1/2 directly for simple pages).  
Pages orchestrate; they do not render raw HTML or inline styles.

### Reusability checklist

Before shipping a component:

- [ ] Works with arbitrary content via `children` or explicit slot props
- [ ] Accepts `className` for external layout control
- [ ] Zero hard-coded color, spacing, or shadow values — uses CSS tokens only
- [ ] If it has more than one `useState`, the state logic is extracted into a hook
- [ ] Exported from its folder's `index.ts`
- [ ] Props interface is exported alongside the component

---

## 5. Styling Rules

- Tailwind utility classes for structural layout and spacing.
- CSS custom property references (`bg-[var(--color-accent)]`) for all brand/semantic values — this makes theming automatic.
- Never write `style={{ }}` in JSX. Exception: when a CSS variable value must be set dynamically at runtime.
- Never duplicate Tailwind class strings with conditional logic. Build a variant map instead:

```ts
// correct
const size_classes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-base",
};
className={size_classes[size]}

// wrong
className={size === "sm" ? "h-8 px-3 text-sm" : "h-10 px-4 text-base"}
```

---

## 6. State & Data

- UI state (`is_open`, `active_tab`) lives in the component or a named custom hook.
- Server state is fetched in Server Components using `fetch` with appropriate `cache` / `next.revalidate` options.
- No global client state store unless the project explicitly decides to add one.
- Prefer URL search params for filterable or shareable UI state.
- Derived values are computed inline or with `useMemo`; they are never stored in `useState`.

---

## 7. Prohibited Patterns

- `any` type
- `// @ts-ignore`
- `style={{ }}` with static values
- Hard-coded color or spacing values in component files
- Default exports (except Next.js pages and layouts)
- `TODO` or `FIXME` in committed code — open a ticket instead
- Importing `@/app/` from `@/components/`
- Comments that describe *what* code does — name it so it's obvious
- Premature abstraction — extract only when duplication exists, not before
