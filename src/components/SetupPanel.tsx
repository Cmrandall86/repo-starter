import type { ProjectSetup } from '../runbook'

type SetupPanelProps = {
  setup: ProjectSetup
  onSetupChange: (updates: Partial<ProjectSetup>) => void
}

export function SetupPanel({ setup, onSetupChange }: SetupPanelProps) {
  return (
    <section className="setup-panel" aria-labelledby="setup-heading">
      <h2 id="setup-heading">Project setup</h2>
      <p className="setup-panel__hint">
        Used to personalize folder naming hints and command copies. Need ideas?
        Use the optional naming discovery prompt below.
      </p>

      <div className="setup-panel__fields">
        <label className="field">
          <span className="field__label">Repo / project name</span>
          <input
            type="text"
            value={setup.repoName}
            onChange={(event) =>
              onSetupChange({ repoName: event.target.value })
            }
            placeholder="my-new-app"
            autoComplete="off"
            spellCheck={false}
          />
        </label>

        <fieldset className="field">
          <legend className="field__label">GitHub visibility</legend>
          <div className="radio-group">
            <label className="radio">
              <input
                type="radio"
                name="visibility"
                value="public"
                checked={setup.visibility === 'public'}
                onChange={() => onSetupChange({ visibility: 'public' })}
              />
              Public
            </label>
            <label className="radio">
              <input
                type="radio"
                name="visibility"
                value="private"
                checked={setup.visibility === 'private'}
                onChange={() => onSetupChange({ visibility: 'private' })}
              />
              Private
            </label>
          </div>
        </fieldset>
      </div>
    </section>
  )
}
