# React FDE Week 1 (separate repo from `fde-week1`)

This is a standalone project — a different GitHub repo from the Python
`fde-week1` sprint. It covers the same Week 1 sprint goal but for the
React/TypeScript track.

**Scope, as requested:**
- **Day 1** — plain JavaScript fundamentals (no React yet).
- **Day 2** — React basics, **plain JavaScript / JSX** (JSX is normal here).
- **Day 3–7** — **TypeScript only, zero JSX.** Every component is written with
  `React.createElement(...)` directly in a `.ts` file, never a `.tsx` file.
  This isn't just a style choice — writing JSX syntax inside a `.ts` file is a
  **TypeScript compile error**, so the "no JSX" rule is enforced by the
  compiler itself, not just by convention.

## Folder layout

```
react-fde-week1/
├── day1_js_fundamentals/     Plain Node scripts — run with `node <file>.js`
├── day2_react_basics_js/     Vite + React (JS template), normal JSX
└── react_ts_app/             Vite + React + TypeScript, Day 3-7, NO JSX
```

## Day 1 — JavaScript fundamentals (`day1_js_fundamentals/`)

No install needed — plain Node. Run each file to see its output:

```bash
cd day1_js_fundamentals
node 01_variables_and_types.js
node 02_arrow_functions.js
node 03_destructuring_and_spread.js
node 04_array_methods.js
node 05_async_and_modules.js
```

Each file explicitly calls out *why* the concept matters for React later
(e.g. destructuring is the exact shape `useState` returns, array methods are
how you render lists, spread is how you update state immutably).

## Day 2 — React basics in JavaScript (`day2_react_basics_js/`)

A small "Ticket Board" app: add tickets, close them, filter by status. Normal
JSX, normal `.jsx` files — this day is deliberately NOT restricted to
TypeScript, per the brief ("day1, day2 focus on React basics js only").

```bash
cd day2_react_basics_js
npm install
npm run dev        # open the printed localhost URL
# or: npm run build  (produces dist/, verified to build clean in this sprint)
```

Covers: components as functions, props via destructuring, `useState`,
conditional rendering (`&&`), controlled forms (`onSubmit` +
`event.preventDefault()`), list rendering (`.map()` + `key`), and immutable
state updates via spread.

## Day 3–7 — React + TypeScript, no JSX (`react_ts_app/`)

One app, one tab per day — same "one UI over everything" idea as the Python
sprint's Streamlit app. Every file is `.ts`, never `.tsx`, and every element
is built with `React.createElement(type, props, ...children)`.

```bash
cd react_ts_app
npm install
npm run dev          # open the printed localhost URL, click through the tabs
# or: npm run build    (runs `tsc -b` type-check, then `vite build` — both verified clean)
```

| Day | File | What it teaches |
|---|---|---|
| 3 | `src/days/day3.ts` | TS fundamentals: `type`, `interface`, union types (`Priority`), `Record<K,V>`, a first typed component built with `createElement` (no JSX). |
| 4 | `src/days/day4.ts` | Typed `useState`, typed DOM events (`ChangeEvent<HTMLInputElement>`, `FormEvent<HTMLFormElement>`), a controlled form. |
| 5 | `src/days/day5.ts` | A generic custom hook (`useToggle<T>`), the typed Context API (`createContext<T \| undefined>`), a custom `useTickets()` hook that throws a clear error outside its Provider. |
| 6 | `src/days/day6.ts` | `useReducer` with a **discriminated-union** `Action` type, exhaustiveness-checked via a `never`-typed `assertUnreachable` helper. |
| 7 | `src/days/day7.ts` | Mini project: a "Ticket Board" combining Day 3-6 (context, custom hook, typed events, `useMemo`-derived search/stats) into one typed app. |

`src/App.ts` is the tab switcher tying all five days together; `src/main.ts`
is the entry point. Both are also plain `.ts`, not `.tsx`.

### How "no JSX" was verified, not just claimed

- `find src -name "*.tsx"` returns nothing — every file is `.ts`.
- `grep -rn "</\|/>" src --include="*.ts"` only matches comments explaining
  the restriction, never actual code.
- `npm run build` runs `tsc -b` (strict project-reference type-check) **and**
  `vite build` — both passed with zero errors.
- Every day's component was also rendered server-side
  (`react-dom/server`'s `renderToStaticMarkup`, run via `vite-node`) to
  confirm it actually renders correct data at runtime, not just that it
  compiles. Day 7's computed "open tickets by priority" stats were checked
  against the exact expected counts from the sample data.

## What's next

Week 2 for this track would move into typed data-fetching (`useEffect` +
typed `fetch`/`axios` responses) and wiring the UI to the same "Ticket API"
that Week 2 of the Python track builds with FastAPI.
