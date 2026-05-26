type SetupGuideEntryProps = {
  onOpen: () => void
}

export function SetupGuideEntry({ onOpen }: SetupGuideEntryProps) {
  return (
    <section className="setup-guide-entry" aria-labelledby="setup-guide-heading">
      <div className="setup-guide-entry__content">
        <h2 id="setup-guide-heading">Setup guide</h2>
        <p className="setup-guide-entry__hint">
          Review commands, prompts, and checklist steps from your completed
          setup runbook.
        </p>
      </div>
      <button
        type="button"
        className="setup-guide-entry__button"
        onClick={onOpen}
      >
        Open setup guide
      </button>
    </section>
  )
}
