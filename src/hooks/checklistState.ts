import type { ChecklistState, ProjectSetup, Step, Substep } from '../runbook'
import { runbook, RUNBOOK_VERSION } from '../runbook'

export const STORAGE_KEY = 'startup-checklist-state'

export const defaultSetup: ProjectSetup = {
  repoName: '',
  visibility: 'public',
}

export function createDefaultState(): ChecklistState {
  return {
    runbookVersion: RUNBOOK_VERSION,
    setup: { ...defaultSetup },
    completedSubstepIds: [],
    ui: {
      guideArchived: false,
      currentStepIndex: 0,
    },
  }
}

export function isSubstepComplete(
  state: ChecklistState,
  substepId: string,
): boolean {
  return state.completedSubstepIds.includes(substepId)
}

export function isRequiredSubstep(substep: Substep): boolean {
  return substep.optional !== true
}

export function getRequiredSubsteps(step: Step): Substep[] {
  return step.substeps.filter(isRequiredSubstep)
}

export function isStepComplete(state: ChecklistState, step: Step): boolean {
  const requiredSubsteps = getRequiredSubsteps(step)

  if (requiredSubsteps.length === 0) {
    return true
  }

  return requiredSubsteps.every((substep) =>
    isSubstepComplete(state, substep.id),
  )
}

export type RunbookProgress = {
  completedSubsteps: number
  totalSubsteps: number
  completedSteps: number
  totalSteps: number
}

export function getRunbookProgress(
  state: ChecklistState,
  steps: Step[],
): RunbookProgress {
  const totalSubsteps = steps.reduce(
    (count, step) => count + getRequiredSubsteps(step).length,
    0,
  )

  const completedSubsteps = steps.reduce(
    (count, step) =>
      count +
      getRequiredSubsteps(step).filter((substep) =>
        isSubstepComplete(state, substep.id),
      ).length,
    0,
  )

  const totalSteps = steps.length
  const completedSteps = steps.filter((step) =>
    isStepComplete(state, step),
  ).length

  return {
    completedSubsteps,
    totalSubsteps,
    completedSteps,
    totalSteps,
  }
}

export function isRunbookComplete(
  state: ChecklistState,
  steps: Step[],
): boolean {
  return (
    steps.length > 0 &&
    steps.every((step) => isStepComplete(state, step))
  )
}

export function mergeProgressWithRunbook(
  completedSubstepIds: string[],
  steps: Step[],
): string[] {
  const validIds = new Set(
    steps.flatMap((step) => step.substeps.map((substep) => substep.id)),
  )

  return completedSubstepIds.filter((id) => validIds.has(id))
}

export function hasRunbookVersionMismatch(state: ChecklistState): boolean {
  return state.runbookVersion !== RUNBOOK_VERSION
}

export function clampStepIndex(index: number, stepCount: number): number {
  if (stepCount <= 0) {
    return 0
  }

  return Math.min(Math.max(0, Math.floor(index)), stepCount - 1)
}

function parseUi(
  value: unknown,
  stepCount: number,
): ChecklistState['ui'] {
  if (!isRecord(value)) {
    return { guideArchived: false, currentStepIndex: 0 }
  }

  const currentStepIndex =
    typeof value.currentStepIndex === 'number'
      ? clampStepIndex(value.currentStepIndex, stepCount)
      : 0

  return {
    guideArchived: value.guideArchived === true,
    currentStepIndex,
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function parseSetup(value: unknown): ProjectSetup {
  if (!isRecord(value)) {
    return { ...defaultSetup }
  }

  const visibility =
    value.visibility === 'private' ? 'private' : defaultSetup.visibility

  return {
    repoName: typeof value.repoName === 'string' ? value.repoName : '',
    visibility,
  }
}

export function parseStoredState(
  raw: string | null,
  stepCount: number,
): ChecklistState {
  if (!raw) {
    return createDefaultState()
  }

  try {
    const parsed: unknown = JSON.parse(raw)

    if (!isRecord(parsed)) {
      return createDefaultState()
    }

    const completedSubstepIds = Array.isArray(parsed.completedSubstepIds)
      ? parsed.completedSubstepIds.filter(
          (id): id is string => typeof id === 'string',
        )
      : []

    const ui = parseUi(parsed.ui, stepCount)

    const loaded: ChecklistState = {
      runbookVersion:
        typeof parsed.runbookVersion === 'string'
          ? parsed.runbookVersion
          : RUNBOOK_VERSION,
      setup: parseSetup(parsed.setup),
      completedSubstepIds,
      completedAt:
        typeof parsed.completedAt === 'string' ? parsed.completedAt : undefined,
      ui,
    }

    if (
      loaded.completedAt &&
      isRunbookComplete(loaded, runbook.steps) &&
      !loaded.ui.guideArchived
    ) {
      loaded.ui.guideArchived = true
    }

    return loaded
  } catch {
    return createDefaultState()
  }
}

export function loadState(stepCount: number): ChecklistState {
  if (typeof window === 'undefined') {
    return createDefaultState()
  }

  return parseStoredState(window.localStorage.getItem(STORAGE_KEY), stepCount)
}

export function saveState(state: ChecklistState): void {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}
