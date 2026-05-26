import { useCallback, useEffect, useState } from 'react'
import { runbook, RUNBOOK_VERSION } from '../runbook'
import type { ChecklistState, ProjectSetup, Step } from '../runbook'
import {
  clampStepIndex,
  createDefaultState,
  hasRunbookVersionMismatch,
  isRunbookComplete,
  isStepComplete,
  isSubstepComplete,
  loadState,
  mergeProgressWithRunbook,
  saveState,
} from './checklistState'

const stepCount = runbook.steps.length

function loadInitialState(): {
  state: ChecklistState
  showVersionMismatch: boolean
} {
  const state = loadState(stepCount)

  return {
    state,
    showVersionMismatch: hasRunbookVersionMismatch(state),
  }
}

export function useChecklistState() {
  const [initial] = useState(loadInitialState)
  const [state, setState] = useState<ChecklistState>(initial.state)
  const [showVersionMismatch, setShowVersionMismatch] = useState(
    initial.showVersionMismatch,
  )

  const currentStepIndex = clampStepIndex(state.ui.currentStepIndex, stepCount)
  const currentStep = runbook.steps[currentStepIndex]
  const runbookComplete = isRunbookComplete(state, runbook.steps)

  useEffect(() => {
    saveState(state)
  }, [state])

  const setSetup = useCallback((updates: Partial<ProjectSetup>) => {
    setState((current) => ({
      ...current,
      setup: { ...current.setup, ...updates },
    }))
  }, [])

  const goToStep = useCallback((stepIndex: number) => {
    setState((current) => ({
      ...current,
      ui: {
        ...current.ui,
        currentStepIndex: clampStepIndex(stepIndex, stepCount),
      },
    }))
  }, [])

  const goToPreviousStep = useCallback(() => {
    goToStep(currentStepIndex - 1)
  }, [currentStepIndex, goToStep])

  const goToNextStep = useCallback(() => {
    setState((current) => {
      const nextIndex = clampStepIndex(current.ui.currentStepIndex + 1, stepCount)

      return {
        ...current,
        ui: {
          ...current.ui,
          currentStepIndex: nextIndex,
        },
      }
    })
  }, [])

  const completeCurrentSection = useCallback(() => {
    if (!currentStep || !isStepComplete(state, currentStep)) {
      return
    }

    if (currentStepIndex < stepCount - 1) {
      goToNextStep()
      return
    }

    setState((current) => ({
      ...current,
      completedAt: new Date().toISOString(),
      ui: {
        ...current.ui,
        guideArchived: true,
      },
    }))
  }, [currentStep, currentStepIndex, goToNextStep, state])

  const openSetupGuide = useCallback(() => {
    setState((current) => ({
      ...current,
      ui: {
        ...current.ui,
        guideArchived: false,
      },
    }))
  }, [])

  const archiveSetupGuide = useCallback(() => {
    setState((current) => ({
      ...current,
      ui: {
        ...current.ui,
        guideArchived: true,
      },
    }))
  }, [])

  const toggleSubstep = useCallback((substepId: string) => {
    setState((current) => {
      const completed = new Set(current.completedSubstepIds)

      if (completed.has(substepId)) {
        completed.delete(substepId)
      } else {
        completed.add(substepId)
      }

      return {
        ...current,
        completedSubstepIds: [...completed],
        completedAt: undefined,
        ui: {
          ...current.ui,
          guideArchived: false,
        },
      }
    })
  }, [])

  const resetProgress = useCallback(() => {
    setState((current) => ({
      ...createDefaultState(),
      setup: current.setup,
    }))
    setShowVersionMismatch(false)
  }, [])

  const resetAll = useCallback(() => {
    setState(createDefaultState())
    setShowVersionMismatch(false)
  }, [])

  const keepMatchingProgress = useCallback(() => {
    setState((current) => ({
      ...current,
      runbookVersion: RUNBOOK_VERSION,
      completedSubstepIds: mergeProgressWithRunbook(
        current.completedSubstepIds,
        runbook.steps,
      ),
      completedAt: undefined,
      ui: {
        ...current.ui,
        guideArchived: false,
        currentStepIndex: clampStepIndex(current.ui.currentStepIndex, stepCount),
      },
    }))
    setShowVersionMismatch(false)
  }, [])

  const resetProgressForVersionMismatch = useCallback(() => {
    setState((current) => ({
      ...current,
      runbookVersion: RUNBOOK_VERSION,
      completedSubstepIds: [],
      completedAt: undefined,
      ui: {
        ...current.ui,
        guideArchived: false,
        currentStepIndex: 0,
      },
    }))
    setShowVersionMismatch(false)
  }, [])

  const checkSubstepComplete = useCallback(
    (substepId: string) => isSubstepComplete(state, substepId),
    [state],
  )

  const checkStepComplete = useCallback(
    (step: Step) => isStepComplete(state, step),
    [state],
  )

  return {
    state,
    currentStep,
    currentStepIndex,
    stepCount,
    runbookComplete,
    showVersionMismatch,
    setSetup,
    goToStep,
    goToPreviousStep,
    completeCurrentSection,
    openSetupGuide,
    archiveSetupGuide,
    toggleSubstep,
    resetProgress,
    resetAll,
    keepMatchingProgress,
    resetProgressForVersionMismatch,
    isSubstepComplete: checkSubstepComplete,
    isStepComplete: checkStepComplete,
  }
}

export type ChecklistActions = ReturnType<typeof useChecklistState>
