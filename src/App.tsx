import { useMemo, useState } from 'react'
import { runbook } from './runbook'
import { StepSection } from './components/StepSection'
import { ProgressSummary } from './components/ProgressSummary'
import { ResetControls } from './components/ResetControls'
import { SetupCompleteScreen } from './components/SetupCompleteScreen'
import { SetupGuideEntry } from './components/SetupGuideEntry'
import { VersionMismatchBanner } from './components/VersionMismatchBanner'
import { WizardControls } from './components/WizardControls'
import { WizardProgress } from './components/WizardProgress'
import { getRunbookProgress } from './hooks/checklistState'
import { useChecklistState } from './hooks/useChecklistState'
import './App.css'

function App() {
  const {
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
    isSubstepComplete,
    isStepComplete,
  } = useChecklistState()

  const [showCompletionScreen, setShowCompletionScreen] = useState(false)

  const progress = useMemo(
    () => getRunbookProgress(state, runbook.steps),
    [state],
  )

  const isCurrentStepComplete = currentStep
    ? isStepComplete(currentStep)
    : false

  const guideArchived = runbookComplete && state.ui.guideArchived
  const showWizard = !runbookComplete || !guideArchived

  function handleCompleteSection() {
    const finishingSetup =
      currentStepIndex === stepCount - 1 && isCurrentStepComplete

    completeCurrentSection()

    if (finishingSetup) {
      setShowCompletionScreen(true)
    }
  }

  function handleDismissCompletion() {
    setShowCompletionScreen(false)
  }

  function handleOpenGuideFromCompletion() {
    setShowCompletionScreen(false)
    openSetupGuide()
  }

  return (
    <div className="app">
      <header className="app-header">
        <p className="app-header__eyebrow">Startup Checklist</p>
        <h1>New React project setup</h1>
        <p className="app-header__lede">
          Work through one section at a time to create a React app, connect
          GitHub, install baseline tooling, and reach your domain grill-me
          session.
        </p>
      </header>

      <ProgressSummary progress={progress} />

      {showVersionMismatch ? (
        <VersionMismatchBanner
          storedVersion={state.runbookVersion}
          onKeepMatching={keepMatchingProgress}
          onResetProgress={resetProgressForVersionMismatch}
        />
      ) : null}

      {showCompletionScreen && state.completedAt ? (
        <SetupCompleteScreen
          repoName={state.setup.repoName}
          completedAt={state.completedAt}
          onDismiss={handleDismissCompletion}
          onOpenGuide={handleOpenGuideFromCompletion}
        />
      ) : null}

      {guideArchived && !showCompletionScreen ? (
        <SetupGuideEntry onOpen={openSetupGuide} />
      ) : null}

      {showWizard && !showCompletionScreen ? (
        <>
          {runbookComplete ? (
            <div className="setup-guide-toolbar">
              <p className="setup-guide-toolbar__hint">
                Reviewing the completed setup runbook.
              </p>
              <button
                type="button"
                className="setup-guide-toolbar__button"
                onClick={archiveSetupGuide}
              >
                Close setup guide
              </button>
            </div>
          ) : null}

          <WizardProgress
            steps={runbook.steps}
            currentStepIndex={currentStepIndex}
            isStepComplete={isStepComplete}
            onStepSelect={goToStep}
          />

          <main className="wizard-stage">
            {currentStep && !runbookComplete ? (
              <WizardControls
                currentStepIndex={currentStepIndex}
                totalSteps={stepCount}
                isCurrentStepComplete={isCurrentStepComplete}
                onPrevious={goToPreviousStep}
                onNext={() => goToStep(currentStepIndex + 1)}
                onCompleteSection={handleCompleteSection}
              >
                <StepSection
                  step={currentStep}
                  setup={state.setup}
                  showSetup={currentStepIndex === 0}
                  onSetupChange={setSetup}
                  isComplete={isStepComplete(currentStep)}
                  isSubstepComplete={isSubstepComplete}
                  onToggleSubstep={toggleSubstep}
                />
              </WizardControls>
            ) : currentStep ? (
              <StepSection
                step={currentStep}
                setup={state.setup}
                showSetup={currentStepIndex === 0}
                onSetupChange={setSetup}
                isComplete={isStepComplete(currentStep)}
                isSubstepComplete={isSubstepComplete}
                onToggleSubstep={toggleSubstep}
              />
            ) : null}
          </main>
        </>
      ) : null}

      <ResetControls
        onResetProgress={resetProgress}
        onResetAll={resetAll}
      />
    </div>
  )
}

export default App
