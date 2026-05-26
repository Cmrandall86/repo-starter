import type { ProjectSetup, Step } from '../runbook'
import { getRequiredSubsteps } from '../hooks/checklistState'
import { SetupPanel } from './SetupPanel'
import { SubstepRow } from './SubstepRow'

type StepSectionProps = {
  step: Step
  setup: ProjectSetup
  showSetup?: boolean
  onSetupChange?: (updates: Partial<ProjectSetup>) => void
  isComplete: boolean
  isSubstepComplete: (substepId: string) => boolean
  onToggleSubstep: (substepId: string) => void
}

export function StepSection({
  step,
  setup,
  showSetup = false,
  onSetupChange,
  isComplete,
  isSubstepComplete,
  onToggleSubstep,
}: StepSectionProps) {
  const requiredSubsteps = getRequiredSubsteps(step)
  const completedCount = requiredSubsteps.filter((substep) =>
    isSubstepComplete(substep.id),
  ).length

  return (
    <section
      id={step.id}
      className={`step-section${isComplete ? ' step-section--complete' : ''}`}
      aria-labelledby={`${step.id}-title`}
    >
      <header className="step-section__header">
        <div className="step-section__title-row">
          <div>
            <p className="step-section__meta">
              Step {step.order} · {completedCount}/{requiredSubsteps.length}{' '}
              substeps
            </p>
            <h2 id={`${step.id}-title`}>{step.title}</h2>
          </div>
          {isComplete ? (
            <span className="step-section__badge">Complete</span>
          ) : null}
        </div>
      </header>

      {showSetup && onSetupChange ? (
        <div className="step-section__setup">
          <SetupPanel setup={setup} onSetupChange={onSetupChange} />
        </div>
      ) : null}

      <ol className="substep-list">
        {step.substeps.map((substep) => (
          <SubstepRow
            key={substep.id}
            substep={substep}
            setup={setup}
            completed={isSubstepComplete(substep.id)}
            onToggle={onToggleSubstep}
          />
        ))}
      </ol>
    </section>
  )
}
