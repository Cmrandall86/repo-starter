import { RUNBOOK_VERSION } from '../runbook'

type VersionMismatchBannerProps = {
  storedVersion: string
  onKeepMatching: () => void
  onResetProgress: () => void
}

export function VersionMismatchBanner({
  storedVersion,
  onKeepMatching,
  onResetProgress,
}: VersionMismatchBannerProps) {
  return (
    <section className="version-banner" role="alert">
      <div className="version-banner__content">
        <h2 className="version-banner__title">Runbook updated</h2>
        <p className="version-banner__text">
          Saved progress uses runbook version {storedVersion}. This app now
          uses {RUNBOOK_VERSION}. Keep matching completions or reset progress.
        </p>
      </div>
      <div className="version-banner__actions">
        <button
          type="button"
          className="version-banner__button version-banner__button--primary"
          onClick={onKeepMatching}
        >
          Keep matching progress
        </button>
        <button
          type="button"
          className="version-banner__button"
          onClick={onResetProgress}
        >
          Reset progress
        </button>
      </div>
    </section>
  )
}
