type ResetControlsProps = {
  onResetProgress: () => void
  onResetAll: () => void
}

export function ResetControls({
  onResetProgress,
  onResetAll,
}: ResetControlsProps) {
  function handleResetProgress() {
    const confirmed = window.confirm(
      'Clear all completed substeps? Setup panel values will be kept.',
    )

    if (confirmed) {
      onResetProgress()
    }
  }

  function handleResetAll() {
    const confirmed = window.confirm(
      'Clear setup and all progress? This cannot be undone.',
    )

    if (confirmed) {
      onResetAll()
    }
  }

  return (
    <footer className="reset-controls">
      <p className="reset-controls__hint">
        Need to start fresh or fix a mistake?
      </p>
      <div className="reset-controls__actions">
        <button
          type="button"
          className="reset-controls__button"
          onClick={handleResetProgress}
        >
          Reset progress
        </button>
        <button
          type="button"
          className="reset-controls__button reset-controls__button--danger"
          onClick={handleResetAll}
        >
          Start completely over
        </button>
      </div>
    </footer>
  )
}
