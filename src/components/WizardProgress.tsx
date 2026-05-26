import type { Step } from '../runbook'

type WizardProgressProps = {
  steps: Step[]
  currentStepIndex: number
  isStepComplete: (step: Step) => boolean
  onStepSelect: (stepIndex: number) => void
}

export function WizardProgress({
  steps,
  currentStepIndex,
  isStepComplete,
  onStepSelect,
}: WizardProgressProps) {
  return (
    <nav className="wizard-progress" aria-label="Setup progress">
      <ol className="wizard-progress__list">
        {steps.map((step, index) => {
          const complete = isStepComplete(step)
          const current = index === currentStepIndex

          return (
            <li key={step.id} className="wizard-progress__item">
              <button
                type="button"
                className={`wizard-progress__step${current ? ' wizard-progress__step--current' : ''}${complete ? ' wizard-progress__step--complete' : ''}`}
                onClick={() => onStepSelect(index)}
                aria-current={current ? 'step' : undefined}
                title={step.title}
              >
                <span className="wizard-progress__number">{step.order}</span>
                <span className="wizard-progress__label">{step.title}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
