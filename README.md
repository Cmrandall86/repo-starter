# Repo-Starter

An in-browser **Startup Checklist** that walks a developer through creating a new React + TypeScript project from scratch — local setup, GitHub, baseline tooling, docs, and handoff to a domain **grill-me** session for *their* app idea.

This repo is the checklist tool itself. Users who follow the runbook end up with **their own** named app (not "Repo-Starter") linked to GitHub and ready for feature work.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/)

```bash
npm run build   # typecheck + production build
npm run lint
```

## What this app does

- Renders the new-project runbook as a clean, scrollable checklist
- Collects project setup (repo name, visibility, notes)
- Optional **Naming discovery** Cursor prompt on step 1 for repo name ideas
- Tracks substep completion with step rollup
- Smart copy for commands and Cursor prompts (templated from setup)
- Persists progress in `localStorage`
- Shows a completion state when setup is finished; checklist collapses to **Setup guide**

## What this app does not do

- No backend or database
- No GitHub API integration or automated verification
- No macOS/Linux commands yet (Windows-first; data model ready for expansion)
- Not a general project manager — scope is this runbook only

## Documentation

| Doc | Purpose |
|-----|---------|
| [ACTIVE_CONTEXT.md](./ACTIVE_CONTEXT.md) | Current state, locked decisions, implementation slices |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Domain model, data shape, frontend boundaries |
| [TESTING.md](./TESTING.md) | Testing strategy and expectations |
| [CLAUDE.md](./CLAUDE.md) | AI collaboration conventions for this repo |

## Implementation approach

Work proceeds in small vertical slices (see **ACTIVE_CONTEXT.md**). Finish and review one slice before starting the next.

## Stack

- React 19 + TypeScript + Vite
- `@total-typescript/ts-reset`
- Matt Pocock Cursor skills (`.agents/skills/`)
- GitHub CLI for repo setup (outside the app)

## License

Private project.
