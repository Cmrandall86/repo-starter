# Active context

**Last updated:** Naming discovery moved to step 1 Cursor prompt substep (runbook v1.1.0).

## Current project state

- **Startup Checklist app** — functional wizard UI for the 10-step new-project runbook
- Stack: React 19 + TypeScript + Vite; `@total-typescript/ts-reset`; Matt Pocock skills in `.agents/skills/`
- Docs: `README.md`, `CLAUDE.md`, `ARCHITECTURE.md`, `TESTING.md`
- GitHub issues #1–#9 track slices; triage labels configured

### Implemented (slices 1–9)

| Slice | Issue | Summary |
|-------|-------|---------|
| 1 | [#1](https://github.com/Cmrandall86/repo-starter/issues/1) | Runbook types, `useChecklistState`, localStorage |
| 2 | [#2](https://github.com/Cmrandall86/repo-starter/issues/2) | Full 10-step runbook in `runbook.ts` + `prompts.ts` |
| 3 | [#5](https://github.com/Cmrandall86/repo-starter/issues/5) | **Wizard navigation** (replaced scroll-spy; see below) |
| 4 | [#6](https://github.com/Cmrandall86/repo-starter/issues/6) | Progress rollup, `ProgressSummary`, prompt "Mark as done" |
| 5 | [#3](https://github.com/Cmrandall86/repo-starter/issues/3) | Smart copy + templating (`lib/copy.ts`, `CopyButton`) |
| 6 | [#8](https://github.com/Cmrandall86/repo-starter/issues/8) | Version mismatch banner + reset controls |
| 7 | [#4](https://github.com/Cmrandall86/repo-starter/issues/4) | Naming discovery via step 1 **prompt substep** (replaced in-app wizard) |
| 8 | [#9](https://github.com/Cmrandall86/repo-starter/issues/9) | Completion + archived Setup guide |
| 9 | [#7](https://github.com/Cmrandall86/repo-starter/issues/7) | Vitest + RTL testing foundation |

### Not started

_All planned v1 slices are implemented._

## Product goal

In-browser **Startup Checklist** for a fixed new-project runbook. End state: user's own React app on GitHub, docs ready, domain grill-me session for *their* app — not Repo-Starter itself.

## Locked decisions

| Area | Decision |
|------|----------|
| Product scope | Startup runbook checklist only |
| Progress model | Hybrid: substeps → step rollup |
| Substep types | `action`, `confirm`, `prompt` |
| Navigation | **Wizard** — one step visible; `WizardProgress` + `WizardControls` (Previous / Section complete) |
| Setup | **Step 1 only** ("Project Setup"); always visible when on step 1 |
| Overall progress | `ProgressSummary` bar **always visible** at top |
| Copy | Smart copy with `<repo-name>` / visibility templating |
| Naming | Optional **naming discovery** prompt substep on step 1 (`namingDiscoveryPrompt`) |
| Platform | Windows commands v1; platform-keyed data for macOS later |
| Persistence | `localStorage` via `useChecklistState()` — includes `currentStepIndex`, `guideArchived` |
| Runbook changes | Version mismatch banner; merge by stable ID or reset |
| Completion | "Setup complete" screen on finish; wizard collapses to archived **Setup guide** (`ui.guideArchived`) |
| Visual | Clean instructional UI; no fluff |
| Runbook source | `src/runbook/runbook.ts` + `RUNBOOK_VERSION` |

## Key files

```
src/
  runbook/           types, runbook.ts, prompts.ts
  hooks/
    useChecklistState.ts
    checklistState.ts
  lib/
    copy.ts
  components/
    WizardProgress.tsx
    WizardControls.tsx
    StepSection.tsx      SetupPanel embedded on step 1 only
    SetupPanel.tsx
    SubstepRow.tsx
    CopyButton.tsx
    ProgressSummary.tsx
    SetupCompleteScreen.tsx
    SetupGuideEntry.tsx
    VersionMismatchBanner.tsx
    ResetControls.tsx
  App.tsx
```

**Removed (do not resurrect):** `useActiveStep.ts`, `StepNav.tsx`, `lib/stepScrollOffset.ts` — scroll-spy approach abandoned.

## Wizard behavior (current)

- `currentStepIndex` persisted in `state.ui`
- **Section complete** enabled when all substeps in current step are done; advances to next step
- Last step button: **Finish setup** → sets `completedAt`, archives guide, shows **Setup complete** screen
- After dismiss: wizard hidden; **Setup guide** entry point opens full runbook for review
- Progress pills in `WizardProgress` allow jumping to any step

## Known gaps / follow-ups

- GitHub issues #1–#9 still open on tracker (implementations done; close on review)
- Slice 3 issue (#5) acceptance criteria describe scroll-spy — **superseded by wizard**; update issue or close with note

## Next action

**Review and close GitHub issues #1–#9.** All planned v1 slices are implemented.

## GitHub issues

| Slice | Issue | Status |
|-------|-------|--------|
| 1 | [#1](https://github.com/Cmrandall86/repo-starter/issues/1) | Implemented — close on review |
| 2 | [#2](https://github.com/Cmrandall86/repo-starter/issues/2) | Implemented — close on review |
| 3 | [#5](https://github.com/Cmrandall86/repo-starter/issues/5) | Implemented (wizard) — close on review |
| 4 | [#6](https://github.com/Cmrandall86/repo-starter/issues/6) | Implemented — close on review |
| 5 | [#3](https://github.com/Cmrandall86/repo-starter/issues/3) | Implemented — close on review |
| 6 | [#8](https://github.com/Cmrandall86/repo-starter/issues/8) | Implemented — close on review |
| 8 | [#9](https://github.com/Cmrandall86/repo-starter/issues/9) | Implemented — close on review |
| 9 | [#7](https://github.com/Cmrandall86/repo-starter/issues/7) | Implemented — close on review |
| 7 | [#4](https://github.com/Cmrandall86/repo-starter/issues/4) | Implemented — close on review |

See handoff doc: `%TEMP%\repo-starter-handoff.md` (Windows) — session summary for new agent threads.
