import type { ChecklistState, Step } from '../runbook'
import {
  createDefaultState,
  isRunbookComplete,
  isStepComplete,
  mergeProgressWithRunbook,
  parseStoredState,
} from './checklistState'

const testStep: Step = {
  id: 'step-test',
  order: 1,
  title: 'Test step',
  substeps: [
    { id: 'sub-a', type: 'confirm', label: 'First substep' },
    { id: 'sub-b', type: 'confirm', label: 'Second substep' },
  ],
}

function stateWithCompleted(ids: string[]): ChecklistState {
  return {
    ...createDefaultState(),
    completedSubstepIds: ids,
  }
}

describe('isStepComplete', () => {
  it('does not mark a step complete until every required substep is done', () => {
    expect(isStepComplete(stateWithCompleted(['sub-a']), testStep)).toBe(false)
    expect(isStepComplete(stateWithCompleted(['sub-a', 'sub-b']), testStep)).toBe(
      true,
    )
  })

  it('does not require optional substeps to complete a step', () => {
    const stepWithOptional: Step = {
      ...testStep,
      substeps: [
        { id: 'sub-opt', type: 'prompt', label: 'Optional prompt', optional: true },
        { id: 'sub-a', type: 'confirm', label: 'Required substep' },
      ],
    }

    expect(isStepComplete(stateWithCompleted(['sub-a']), stepWithOptional)).toBe(
      true,
    )
    expect(isStepComplete(stateWithCompleted([]), stepWithOptional)).toBe(false)
  })
})

describe('isRunbookComplete', () => {
  it('requires every step to roll up from completed substeps', () => {
    const steps = [testStep]

    expect(isRunbookComplete(stateWithCompleted(['sub-a']), steps)).toBe(false)
    expect(isRunbookComplete(stateWithCompleted(['sub-a', 'sub-b']), steps)).toBe(
      true,
    )
  })
})

describe('mergeProgressWithRunbook', () => {
  it('drops orphaned substep ids after runbook edits', () => {
    const merged = mergeProgressWithRunbook(
      ['sub-a', 'removed-substep'],
      [testStep],
    )

    expect(merged).toEqual(['sub-a'])
  })
})

describe('parseStoredState', () => {
  it('keeps valid progress from localStorage and ignores unknown substep ids', () => {
    const stored = JSON.stringify({
      runbookVersion: '0.0.0-test',
      setup: { repoName: 'saved-app', visibility: 'private' },
      completedSubstepIds: ['sub-a', 'stale-id'],
      ui: { guideArchived: false, currentStepIndex: 0 },
    })

    const loaded = parseStoredState(stored, 10)

    expect(loaded.setup.repoName).toBe('saved-app')
    expect(loaded.completedSubstepIds).toEqual(['sub-a', 'stale-id'])
    expect(
      mergeProgressWithRunbook(loaded.completedSubstepIds, [testStep]),
    ).toEqual(['sub-a'])
  })
})
