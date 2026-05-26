export type SubstepType = 'action' | 'confirm' | 'prompt'

export type PlatformCommand = {
  windows: string
  macos?: string
  linux?: string
}

export type Substep = {
  id: string
  type: SubstepType
  label: string
  optional?: boolean
  command?: PlatformCommand
  prompt?: PlatformCommand
  url?: string
}

export type Step = {
  id: string
  order: number
  title: string
  substeps: Substep[]
}

export type Runbook = {
  version: string
  steps: Step[]
}

export type ProjectVisibility = 'public' | 'private'

export type ProjectSetup = {
  repoName: string
  visibility: ProjectVisibility
}

export type ChecklistState = {
  runbookVersion: string
  setup: ProjectSetup
  completedSubstepIds: string[]
  completedAt?: string
  ui: {
    guideArchived: boolean
    currentStepIndex: number
  }
}
