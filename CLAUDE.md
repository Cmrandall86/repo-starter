# AI collaboration guide

Read these files before making changes:

- [README.md](./README.md)
- [ACTIVE_CONTEXT.md](./ACTIVE_CONTEXT.md)
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [TESTING.md](./TESTING.md)

## Project summary

**Repo-Starter** is a Startup Checklist React app. It guides users through a fixed runbook to create a new React project, connect GitHub, install baseline tooling, populate docs, and reach a domain grill-me session for their own app idea.

## How to work in this repo

### Scope and style

- Prefer **small, reviewable diffs** — one implementation slice at a time
- Avoid large refactors unless explicitly requested
- Favor simple, maintainable solutions over clever abstractions
- Match existing naming and domain language (see ARCHITECTURE.md glossary)
- Ask before major architectural decisions

### Before coding

1. Check **ACTIVE_CONTEXT.md** for the current slice and locked decisions
2. Write a short implementation plan
3. Identify edge cases and risks
4. Explain tradeoffs when they matter

### While coding

- Runbook content lives in **data** (`runbook.ts`), not embedded in JSX
- Use stable string IDs for steps/substeps — never array indices for persistence
- Keep components presentational; state/persistence in `useChecklistState()`
- Windows commands only for v1; structure platform variants for future macOS support
- Do not imply the app verifies terminal steps — **Confirm** substeps are honor-system

### After meaningful changes

- Run `npm run build`
- Run `npm run lint`
- Run `npm test` once testing is set up (slice 8)
- Update docs when workflow or architecture decisions change

## Domain language (short)

| Term | Meaning |
|------|---------|
| Runbook | Full ordered setup instructions |
| Step / Substep | Progress units; substeps roll up to steps |
| Action substep | Copy/run a command or task |
| Confirm substep | User attests verification (honor system) |
| Prompt substep | Copy a Cursor prompt; mark done explicitly |
| Naming discovery | Optional step 1 Cursor prompt for repo names (not grill-me) |
| Domain grill-me | Deep Cursor session about the user's app (runbook step 7) |
| Setup panel | Repo name, visibility, notes |

**Avoid** calling naming discovery "grill-me".

## Explicit non-goals (v1)

- Backend, auth, multi-user
- GitHub availability checks
- CLI/localhost automated verification
- macOS command text (structure only)
- General-purpose checklist framework

## When unsure

- Check ACTIVE_CONTEXT.md for slice scope
- Do not expand product scope beyond the startup runbook
- Prefer incremental delivery over big-bang PRs
