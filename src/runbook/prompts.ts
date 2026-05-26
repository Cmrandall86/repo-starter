export const grillMePrompt = `Interview me about this project and help establish the domain, architecture direction, workflows, and implementation assumptions before major feature work begins.

Your job is to aggressively identify:
- hidden complexity
- missing requirements
- edge cases
- unclear terminology
- architectural risks
- scalability concerns
- permissions/role concerns
- state management concerns
- data ownership concerns
- future expansion pressure

Focus heavily on:
- entities
- workflows
- user roles
- permissions
- states/statuses
- lifecycle transitions
- terminology
- business/domain language
- frontend/backend boundaries
- API assumptions
- database assumptions
- user experience expectations

Ask questions one at a time in a conversational format.

Challenge assumptions when appropriate.

Identify areas where terminology is vague or inconsistent.

At the end of the session, output:
- a first draft glossary/domain language document
- a list of core entities
- a list of workflows
- a list of permissions/roles
- identified edge cases
- architectural risk areas
- recommended next implementation steps

Prefer practical startup/product-engineering thinking over enterprise ceremony.`

export const namingDiscoveryPrompt = `Help me choose a GitHub repository name for a new React project.

This is a short naming discovery session — not a full domain or architecture grill-me.

Ask me a few quick questions, one at a time:
- What does the app do? (one sentence)
- Who is it mainly for?
- What tone do I want? (practical, playful, or professional)
- Any words to include or avoid?

Then return exactly 5 repo name options that follow GitHub slug rules:
- lowercase letters, numbers, and hyphens only
- kebab-case (e.g. recipe-tracker, pantry-kit)
- short and memorable

For each option, include a one-line rationale.

After I pick a name, remind me to enter it in the Repo / project name field in the Startup Checklist setup panel.`

export const populateDocsPrompt = `Using the grill-me session results, populate:
- README.md
- CLAUDE.md
- ACTIVE_CONTEXT.md
- ARCHITECTURE.md
- TESTING.md

Create practical first-draft documentation focused on:
- current project goals
- architecture direction
- workflows
- domain language
- implementation expectations
- testing expectations
- AI collaboration expectations
- known risks/unknowns
- current project state

Keep documentation lightweight, practical, and maintainable.

Avoid enterprise/process bloat.

Prefer startup/product-engineering style documentation.`

export const aiContextPrompt = `Review README.md, CLAUDE.md, ACTIVE_CONTEXT.md, ARCHITECTURE.md, and TESTING.md before making any changes.

This project uses:
- React
- TypeScript
- Vite
- GitHub
- Cursor
- Claude
- modern frontend/product engineering patterns

Project expectations:
- Prefer small scoped changes only
- Avoid large refactors unless explicitly requested
- Preserve architecture consistency
- Prefer incremental implementation
- Keep changes easy to review
- Favor maintainable/simple solutions over clever abstractions
- Ask for clarification before major architectural decisions
- Update documentation files when architectural or workflow decisions change

Development workflow expectations:
- Create an implementation plan before coding
- Work in small increments
- Explain important tradeoffs and decisions
- Run build/tests after major changes
- Keep naming/domain language consistent
- Avoid AI-generated spaghetti code and unnecessary complexity

When implementing features:
- Start with a high-level implementation plan
- Break work into small reviewable increments
- Identify edge cases and risks early
- Prefer consistency over novelty
- Keep the codebase approachable for future contributors`

export const tddSetupPrompt = `Use the available TDD/testing skill before making changes.

Set up a basic, practical testing foundation for this Vite + React + TypeScript project.

Goals:
- Add Vitest
- Add React Testing Library
- Add jsdom test environment
- Add one simple example test
- Add npm test scripts
- Document the testing approach in TESTING.md
- Keep the setup lightweight and beginner-friendly

Testing expectations:
- Do not overengineer the testing setup
- Prefer practical tests over coverage theater
- Start with simple component or utility tests
- Explain what each test is protecting
- Identify what should be tested first in this project
- Keep the test structure easy to understand

Recommended test focus for this app:
- checklist item rendering
- step completion behavior
- section ordering
- future localStorage persistence
- future copy-to-clipboard behavior

Before coding:
- provide a short implementation plan
- explain where tests will live
- explain which first example test you recommend and why

After coding:
- run build
- run tests
- update TESTING.md with the current testing strategy`
