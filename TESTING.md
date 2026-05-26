# Testing

Lightweight Vitest + React Testing Library setup for core checklist behavior.

## Stack

| Tool | Purpose |
|------|---------|
| Vitest | Test runner (Vite-native) |
| React Testing Library | Component behavior |
| jsdom | Browser-like environment |
| `@testing-library/jest-dom` | DOM matchers (`toBeInTheDocument`, etc.) |

Config lives in `vite.config.ts` (`test.environment`, `test.setupFiles`). Global test setup: `src/test/setup.ts`.

## Commands

```bash
npm test              # run once (CI-friendly)
npm run test:watch    # watch mode during development
```

Also run after meaningful changes:

```bash
npm run build
npm run lint
```

## Test locations

```
src/
  test/
    setup.ts
  hooks/
    checklistState.test.ts
  lib/
    copy.test.ts
  components/
    StepSection.test.tsx
```

## What is covered

| Test file | Protects against |
|-----------|------------------|
| `checklistState.test.ts` | Early step completion; stale substep IDs after runbook edits; bad localStorage merge |
| `copy.test.ts` | Broken `gh repo create` templating; copying without a valid repo name |
| `StepSection.test.tsx` | Complete badge / substep counts drifting from rollup; setup panel missing on step 1 |

## What not to over-test (v1)

- Exact CSS/layout pixels
- Clipboard API internals (mock at boundary)
- Full runbook copy content verbatim

## Workflow expectations

- Run `npm test` after changes to hooks, copy logic, or progress behavior
- Add a test when fixing a regression worth preventing
- Each test name should state **what it protects**

## CI

When CI is added, it should run at minimum:

```bash
npm run build
npm run lint
npm test
```

## Current status

- [x] Vitest installed
- [x] React Testing Library installed
- [x] jsdom configured
- [x] `npm test` script added
- [x] Example component test (`StepSection.test.tsx`)
- [x] Hook/utility tests for rollup, copy, and merge
- [x] This doc matches the actual setup

**Next:** Add CI running `npm run build`, `npm run lint`, and `npm test`.
