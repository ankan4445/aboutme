You are helping the user recreate a web page's structure as a Next.js page in this project.

The reference URL is: $ARGUMENTS

---

## Phase 1 — Analyse

Fetch the reference URL and analyse its visual and structural layout. Identify:

- The top-level page sections (hero, nav, features grid, testimonials, footer, etc.)
- The reusable UI atoms within each section (buttons, cards, badges, inputs, avatars, etc.)
- The typography hierarchy used (h1 → h2 → body → caption)
- The layout pattern (single column, two-column, grid, etc.)
- Any interactive elements (tabs, accordions, carousels, modals)

Do **not** copy brand colours, logos, images, or real text content. Capture structure and layout only.

---

## Phase 2 — Plan

Present a structured implementation plan to the user. The plan must include:

### Files to create

List every file that will be created, with its path relative to the project root and a one-line description of what it renders. Follow these path rules strictly:
- New atoms (Button, Card, Badge, etc.) → `components/ui/{name}/`
- New layout shells → `components/layout/{name}/`
- New feature sections → `components/features/{section_name}/`
- The page itself → `app/{route}/page.tsx`

### Component breakdown

For each new component, list:
- **Component name** (PascalCase)
- **File path**
- **Props interface** — just the field names and types
- **Tier** (1 = atom, 2 = layout shell, 3 = feature section)
- Whether it reuses any existing component from `components/ui/` or `components/layout/`

### Tokens and styling notes

Call out any design token from `styles/tokens.css` that will be used for colours, spacing, shadows, and radii. Flag anything that would require a new token to be added first.

### Assumptions and open questions

List any structural ambiguity that could affect the implementation. Number them.

---

After presenting the plan, ask:

> **Ready to implement?** Reply `yes` to proceed, or give feedback to refine the plan.

Do **not** write any code until the user confirms.

---

## Phase 3 — Implement

Once the user confirms, implement every file in the plan. Follow all rules in CLAUDE.md without exception:

- `snake_case` for all files, variables, functions, hooks
- `PascalCase` only for React component functions and TypeScript interfaces/types
- No `any` type — use `unknown` and narrow it
- No `style={{ }}` with static values
- No hard-coded hex, px, or opacity values — only CSS custom properties from `styles/tokens.css`
- All colours via `bg-[var(--token)]` / `text-[var(--token)]` Tailwind syntax
- Variant class strings via a lookup object, never ternary chains
- Props interfaces declared directly above their component, exported alongside the component
- One exported component per file; barrel `index.ts` files re-export only
- Explicit return types on all exported functions
- Boolean props default to `false`

For each file, write the complete implementation — no stubs, no TODOs, no placeholder comments.

---

## Phase 4 — Outline

After all files are written, print a concise delivery summary using this exact format:

---

### What was built

**Page route:** `app/{route}/page.tsx`

**New components created:**

| File | Tier | Description |
|------|------|-------------|
| (one row per file) | | |

**Existing components reused:**

| Component | Used in |
|-----------|---------|
| (one row per reuse) | |

**Tokens used:** (comma-separated list)

**New tokens added to `styles/tokens.css`:** (list or "none")

**Assumptions made:** (numbered list matching the plan, with the choice taken)

---

Do not add anything after the outline table.
