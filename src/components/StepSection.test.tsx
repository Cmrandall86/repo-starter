import { render, screen } from '@testing-library/react'
import type { ProjectSetup, Step } from '../runbook'
import { StepSection } from './StepSection'

const testStep: Step = {
  id: 'step-test',
  order: 1,
  title: 'Project setup',
  substeps: [
    { id: 'sub-a', type: 'confirm', label: 'Confirm prerequisites' },
    { id: 'sub-b', type: 'confirm', label: 'Save setup details' },
  ],
}

const setup: ProjectSetup = {
  repoName: 'my-new-app',
  visibility: 'public',
}

describe('StepSection', () => {
  it('shows the complete badge only when the step rollup is done', () => {
    const { rerender } = render(
      <StepSection
        step={testStep}
        setup={setup}
        isComplete={false}
        isSubstepComplete={(id) => id === 'sub-a'}
        onToggleSubstep={() => {}}
      />,
    )

    expect(screen.queryByText('Complete')).not.toBeInTheDocument()
    expect(screen.getByText(/1\/2 substeps/)).toBeInTheDocument()

    rerender(
      <StepSection
        step={testStep}
        setup={setup}
        isComplete
        isSubstepComplete={() => true}
        onToggleSubstep={() => {}}
      />,
    )

    expect(screen.getByText('Complete')).toBeInTheDocument()
    expect(screen.getByText(/2\/2 substeps/)).toBeInTheDocument()
  })

  it('renders project setup fields on step 1 when showSetup is enabled', () => {
    render(
      <StepSection
        step={testStep}
        setup={setup}
        showSetup
        onSetupChange={() => {}}
        isComplete={false}
        isSubstepComplete={() => false}
        onToggleSubstep={() => {}}
      />,
    )

    expect(screen.getByLabelText('Repo / project name')).toHaveValue('my-new-app')
    expect(document.getElementById('setup-heading')).toBeInTheDocument()
  })
})
