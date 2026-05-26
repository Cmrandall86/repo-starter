# Architecture

Practical architecture for the Startup Checklist app. Optimized for a solo/small-team frontend with no backend.

## System overview

```
┌─────────────────────────────────────────────────────────┐
│                     Browser (React)                      │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────┐ │
│  │  runbook.ts │  │ useChecklist │  │   UI layers    │ │
│  │  (content)  │──│    State()   │──│ nav/steps/copy │ │
│  └─────────────┘  └──────┬───────┘  └────────────────┘ │
│                          │                               │
│                   localStorage                           │
└─────────────────────────────────────────────────────────┘
          │ copy commands/prompts
          ▼
   Terminal / Cursor / GitHub CLI (outside the app)
```

## Frontend / backend boundaries

| Inside the app | Outside the app |
|----------------|-----------------|
| Render runbook | Run shell commands |
| Track progress | Create GitHub repo (`gh`) |
| Template + copy text | Cursor grill-me sessions |
| Naming heuristics | Verify builds, dev server |
| Persist to localStorage | User's actual product code |

**No backend. No database. No auth.**

## Core entities

### Runbook

Versioned content defining the setup flow.

```ts
type Runbook = {
  version: string
  steps: Step[]
}
```

### Step

Top-level numbered phase. Completes when all substeps are complete.

```ts
type Step = {
  id: string           // stable, e.g. "step-4-github"
  order: number
  title: string
  substeps: Substep[]
}
```

### Substep

Atomic progress unit.

```ts
type SubstepType = 'action' | 'confirm' | 'prompt'

type Substep = {
  id: string           // stable, e.g. "step-4-git-init"
  type: SubstepType
  label: string
  // action/prompt: platform-keyed content
  command?: PlatformCommand
  prompt?: PlatformCommand
  url?: string
}

type PlatformCommand = {
  windows: string
  macos?: string
  linux?: string
}
```

### ProjectSetup

User-provided context for templated copies.

```ts
type ProjectSetup = {
  repoName: string
  visibility: 'public' | 'private'
  notes?: string
}
```

### ChecklistState (localStorage)

```ts
type ChecklistState = {
  runbookVersion: string
  setup: ProjectSetup
  completedSubstepIds: string[]
  completedAt?: string
  ui: {
    guideArchived: boolean
  }
}
```

### NamingInput / NamingSuggestion

Wizard answers and generated slug candidates. Heuristic-only for v1 — no LLM API.

## Workflows

1. **Setup** — optional naming discovery prompt → setup panel → templated copies enabled
2. **Execute** — user completes action/confirm/prompt substeps → steps roll up
3. **Navigate** — wizard progress bar; one section visible; Previous / Section complete
4. **Copy** — interpolate setup into commands/prompts → clipboard
5. **Version change** — mismatch banner → merge by ID or reset
6. **Reset** — progress-only or full wipe (with confirmation)
7. **Complete** — all steps done → completion screen → archived setup guide

## Permissions and roles

Single **local user**. All data stays in the browser. No role model.

## State management

- **`useChecklistState()`** — single hook owns load, save, merge, reset, derived completion
- Components receive state + actions via props or a thin context if drilling becomes painful
- No external state library for v1

## Content ownership

- All runbook text, commands, and prompts: **`src/runbook.ts`** (or `src/runbook/` if it grows)
- Bump **`RUNBOOK_VERSION`** when substep IDs or structure change
- Display order is separate from IDs

## Glossary

| Term | Definition |
|------|------------|
| **Startup Checklist** | This React app |
| **Runbook** | Ordered setup instructions rendered by the app |
| **Step** | Top-level phase; rolls up from substeps |
| **Substep** | Smallest completable item |
| **Action substep** | Command or task to perform |
| **Confirm substep** | Honor-system verification |
| **Prompt substep** | Cursor prompt to copy and run |
| **Setup panel** | Repo name, visibility, notes |
| **Naming discovery** | Short Cursor prompt for repo name ideas (not grill-me) |
| **Domain grill-me** | Deep Cursor session for the user's app idea |
| **Smart copy** | Copy with setup interpolation |
| **Setup guide** | Archived checklist after completion |

**Terminology rule:** Do not call naming discovery "grill-me."

## Edge cases

- Refresh mid-flow — localStorage preserves progress
- Runbook edit — merge by stable substep ID or user-initiated reset
- Repo rename after GitHub step confirmed — update copies; show re-run hint
- Invalid repo name — validate before copy
- GitHub name collision — manual check only (link, not API)
- Windows-only commands — macOS users see Windows text until variants ship
- Confirm substeps — UI must not imply automated verification

## Architectural risks

| Risk | Mitigation |
|------|------------|
| Content hardcoded in JSX | Data-driven `runbook.ts` |
| Index-based persistence | Stable string IDs |
| localStorage schema drift | Version + merge/reset UX |
| Scope creep | Fixed runbook purpose |
| Fake verification | Distinct confirm substep UX |
| State sprawl | Central hook |
| Template distribution lag | Build here; template repo later |

## Future expansion (post-v1)

- macOS (and Linux) platform command variants
- GitHub template repo for bootstrapping new projects
- System theme toggle
- Optional collapsible prompt UI improvements

## File structure (target)

```
src/
  runbook.ts              # content + RUNBOOK_VERSION
  hooks/
    useChecklistState.ts  # persistence + progress logic
  components/             # presentational UI
  lib/
    copy.ts               # templating + clipboard
  App.tsx
  main.tsx
```

Exact paths may shift slightly per slice; keep the separation of content, state, and UI.
