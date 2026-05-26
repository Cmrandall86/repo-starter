import {
  aiContextPrompt,
  grillMePrompt,
  namingDiscoveryPrompt,
  populateDocsPrompt,
  tddSetupPrompt,
} from './prompts'
import type { Runbook } from './types'

export const RUNBOOK_VERSION = '1.2.0'

export const runbook: Runbook = {
  version: RUNBOOK_VERSION,
  steps: [
    {
      id: 'step-1-local-folder',
      order: 1,
      title: 'Project Setup',
      substeps: [
        {
          id: 'step-1-naming-prompt',
          type: 'prompt',
          optional: true,
          label:
            'Run the naming discovery prompt in Cursor for repo name ideas, then enter your choice in Project setup above.',
          prompt: {
            windows: namingDiscoveryPrompt,
          },
        },
        {
          id: 'step-1-create-folder',
          type: 'action',
          label:
            'Create a new folder on Desktop using your repo/project name.',
        },
        {
          id: 'step-1-open-cursor',
          type: 'action',
          label: 'Open the folder in Cursor.',
        },
      ],
    },
    {
      id: 'step-2-prerequisites',
      order: 2,
      title: 'Verify System Prerequisites',
      substeps: [
        {
          id: 'step-2-node-lts',
          type: 'action',
          label: 'Update Node.js to the latest LTS version.',
          command: {
            windows: 'winget install OpenJS.NodeJS.LTS',
          },
        },
        {
          id: 'step-2-github-cli',
          type: 'action',
          label: 'Install GitHub CLI.',
          command: {
            windows: 'winget install --id GitHub.cli',
          },
        },
        {
          id: 'step-2-restart',
          type: 'confirm',
          label: 'Restart Cursor and your terminal after installs or updates.',
        },
        {
          id: 'step-2-verify-node',
          type: 'action',
          label: 'Verify Node.js and npm are installed.',
          command: {
            windows: 'node -v\nnpm -v',
          },
        },
        {
          id: 'step-2-verify-gh',
          type: 'action',
          label: 'Verify GitHub CLI is installed.',
          command: {
            windows: 'gh --version',
          },
        },
      ],
    },
    {
      id: 'step-3-init-codebase',
      order: 3,
      title: 'Initialize Codebase',
      substeps: [
        {
          id: 'step-3-create-vite',
          type: 'action',
          label: 'Scaffold a Vite React + TypeScript project in the current folder.',
          command: {
            windows: 'npm create vite@latest . -- --template react-ts',
          },
        },
        {
          id: 'step-3-dev-server',
          type: 'action',
          label: 'Start the development server.',
          command: {
            windows: 'npm run dev',
          },
        },
        {
          id: 'step-3-verify-local',
          type: 'confirm',
          label: 'Confirm the app runs locally.',
          url: 'http://localhost:5173/',
        },
        {
          id: 'step-3-verify-build',
          type: 'confirm',
          label: 'Confirm the production build succeeds.',
          command: {
            windows: 'npm run build',
          },
        },
      ],
    },
    {
      id: 'step-4-github',
      order: 4,
      title: 'Create GitHub Repo',
      substeps: [
        {
          id: 'step-4-git-init',
          type: 'action',
          label: 'Initialize git and set the main branch.',
          command: {
            windows: 'git init\ngit branch -M main',
          },
        },
        {
          id: 'step-4-initial-commit',
          type: 'action',
          label: 'Create the initial commit.',
          command: {
            windows: 'git add .\ngit commit -m "Initial commit"',
          },
        },
        {
          id: 'step-4-gh-create',
          type: 'action',
          label:
            'Create the GitHub repo from the local project and push to origin.',
          command: {
            windows:
              'gh repo create <repo-name> --<visibility> --source=. --remote=origin --push',
          },
        },
        {
          id: 'step-4-verify-push',
          type: 'confirm',
          label: 'Confirm the repo exists on GitHub and the push succeeded.',
        },
      ],
    },
    {
      id: 'step-5-baseline-tooling',
      order: 5,
      title: 'Install Baseline Tooling',
      substeps: [
        {
          id: 'step-5-skills',
          type: 'action',
          label: 'Install Matt Pocock Cursor skills.',
          command: {
            windows: 'npx skills@latest add mattpocock/skills',
          },
        },
        {
          id: 'step-5-ts-reset-install',
          type: 'action',
          label: 'Install Total TypeScript reset.',
          command: {
            windows: 'npm install -D @total-typescript/ts-reset',
          },
        },
        {
          id: 'step-5-ts-reset-file',
          type: 'action',
          label: 'Create the TypeScript reset file.',
          command: {
            windows:
              'New-Item -Path .\\src\\reset.d.ts -ItemType File',
          },
        },
        {
          id: 'step-5-ts-reset-content',
          type: 'action',
          label: 'Add the ts-reset import.',
          command: {
            windows:
              'Set-Content .\\src\\reset.d.ts \'import "@total-typescript/ts-reset";\'',
          },
        },
        {
          id: 'step-5-verify-build',
          type: 'confirm',
          label: 'Confirm the TypeScript check passes.',
          command: {
            windows: 'npm run build',
          },
        },
        {
          id: 'step-5-verify-dev',
          type: 'confirm',
          label: 'Confirm the app still runs locally.',
          command: {
            windows: 'npm run dev',
          },
        },
      ],
    },
    {
      id: 'step-6-core-docs',
      order: 6,
      title: 'Add Core Project Docs',
      substeps: [
        {
          id: 'step-6-create-files',
          type: 'action',
          label: 'Create core project documentation files.',
          command: {
            windows:
              'New-Item -ItemType File -Force README.md, CLAUDE.md, ACTIVE_CONTEXT.md, ARCHITECTURE.md, TESTING.md',
          },
        },
        {
          id: 'step-6-verify-files',
          type: 'confirm',
          label: 'Verify the markdown files were created.',
          command: {
            windows: 'dir *.md',
          },
        },
      ],
    },
    {
      id: 'step-7-grill-me',
      order: 7,
      title: 'Start Domain Grill-Me Session',
      substeps: [
        {
          id: 'step-7-run-prompt',
          type: 'prompt',
          label:
            'Open Cursor chat and run the domain grill-me prompt about your app idea.',
          prompt: {
            windows: grillMePrompt,
          },
        },
      ],
    },
    {
      id: 'step-8-populate-docs',
      order: 8,
      title: 'Populate Core Project Docs',
      substeps: [
        {
          id: 'step-8-run-prompt',
          type: 'prompt',
          label:
            'Ask Cursor to convert the grill-me session into first-draft project documentation.',
          prompt: {
            windows: populateDocsPrompt,
          },
        },
      ],
    },
    {
      id: 'step-9-ai-context',
      order: 9,
      title: 'Start AI Context Setup',
      substeps: [
        {
          id: 'step-9-run-prompt',
          type: 'prompt',
          label:
            'Run the AI context setup prompt so agents read your docs before making changes.',
          prompt: {
            windows: aiContextPrompt,
          },
        },
      ],
    },
    {
      id: 'step-10-tdd-setup',
      order: 10,
      title: 'Start Testing / TDD Setup',
      substeps: [
        {
          id: 'step-10-run-prompt',
          type: 'prompt',
          label: 'Run the TDD setup prompt to add Vitest and baseline tests.',
          prompt: {
            windows: tddSetupPrompt,
          },
        },
      ],
    },
  ],
}
