type SetupCompleteScreenProps = {
  repoName: string
  completedAt: string
  onDismiss: () => void
  onOpenGuide: () => void
}

function formatCompletedDate(iso: string): string {
  const date = new Date(iso)

  if (Number.isNaN(date.getTime())) {
    return ''
  }

  return date.toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function SetupCompleteScreen({
  repoName,
  completedAt,
  onDismiss,
  onOpenGuide,
}: SetupCompleteScreenProps) {
  const projectLabel = repoName.trim() || 'your project'
  const completedLabel = formatCompletedDate(completedAt)

  return (
    <section className="setup-complete" aria-labelledby="setup-complete-heading">
      <p className="setup-complete__eyebrow">All steps complete</p>
      <h2 id="setup-complete-heading">Setup complete</h2>
      <p className="setup-complete__lede">
        {projectLabel} is ready for feature work. Your runbook progress is
        saved locally
        {completedLabel ? ` (finished ${completedLabel})` : ''}.
      </p>

      <div className="setup-complete__actions">
        <button
          type="button"
          className="setup-complete__button setup-complete__button--primary"
          onClick={onDismiss}
        >
          Done
        </button>
        <button
          type="button"
          className="setup-complete__button"
          onClick={onOpenGuide}
        >
          Browse setup guide
        </button>
      </div>
    </section>
  )
}
