import type { ReactNode } from 'react'

type WizardControlsProps = {
  children: ReactNode
  currentStepIndex: number
  totalSteps: number
  isCurrentStepComplete: boolean
  onPrevious: () => void
  onNext: () => void
  onCompleteSection: () => void
}

export function WizardControls({
  children,
  currentStepIndex,
  totalSteps,
  isCurrentStepComplete,
  onPrevious,
  onNext,
  onCompleteSection,
}: WizardControlsProps) {
  const isFirstStep = currentStepIndex === 0
  const isLastStep = currentStepIndex === totalSteps - 1

  const nextLabel = isLastStep ? 'Finish setup' : 'Section complete'

  return (
    <div className="wizard-controls" aria-label="Section navigation">
      <button
        type="button"
        className="wizard-controls__chevron wizard-controls__chevron--previous"
        onClick={onPrevious}
        disabled={isFirstStep}
        aria-label="Previous step"
        title={isFirstStep ? undefined : 'Previous step'}
      >
        <span aria-hidden="true">←</span>
      </button>

      <div className="wizard-controls__main">
        <p className="wizard-controls__status">
          Step {currentStepIndex + 1} of {totalSteps}
        </p>

        {children}

        <footer className="wizard-controls__footer">
          <button
            type="button"
            className="wizard-controls__complete"
            onClick={onCompleteSection}
            disabled={!isCurrentStepComplete}
            title={
              isCurrentStepComplete
                ? undefined
                : 'Complete all required substeps in this section first'
            }
          >
            {nextLabel}
          </button>
        </footer>
      </div>

      <button
        type="button"
        className="wizard-controls__chevron wizard-controls__chevron--next"
        onClick={onNext}
        disabled={isLastStep}
        aria-label="Next step"
        title={isLastStep ? undefined : 'Next step'}
      >
        <span aria-hidden="true">→</span>
      </button>
    </div>
  )
}
