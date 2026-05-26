import type { RunbookProgress } from '../hooks/checklistState'

type ProgressSummaryProps = {
  progress: RunbookProgress
}

export function ProgressSummary({ progress }: ProgressSummaryProps) {
  const {
    completedSubsteps,
    totalSubsteps,
    completedSteps,
    totalSteps,
  } = progress

  const percent =
    totalSubsteps === 0
      ? 0
      : Math.round((completedSubsteps / totalSubsteps) * 100)

  return (
    <section className="progress-summary" aria-labelledby="progress-heading">
      <div className="progress-summary__header">
        <h2 id="progress-heading">Overall progress</h2>
        <p className="progress-summary__stats">
          {completedSubsteps} of {totalSubsteps} substeps · {completedSteps} of{' '}
          {totalSteps} steps
        </p>
      </div>

      <div
        className="progress-summary__track"
        role="progressbar"
        aria-valuenow={completedSubsteps}
        aria-valuemin={0}
        aria-valuemax={totalSubsteps}
        aria-label={`${percent}% of substeps complete`}
      >
        <div
          className="progress-summary__bar"
          style={{ width: `${percent}%` }}
        />
      </div>
    </section>
  )
}
