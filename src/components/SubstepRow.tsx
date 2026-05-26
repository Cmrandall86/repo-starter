import type { ProjectSetup, Substep } from '../runbook'
import { interpolateTemplate } from '../lib/copy'
import { CopyButton } from './CopyButton'

type SubstepRowProps = {
  substep: Substep
  setup: ProjectSetup
  completed: boolean
  onToggle: (substepId: string) => void
}

function CommandBlock({
  command,
  setup,
}: {
  command: string
  setup: ProjectSetup
}) {
  const display = interpolateTemplate(command, setup)

  return (
    <div className="copy-block">
      <div className="copy-block__toolbar">
        <CopyButton template={command} setup={setup} />
      </div>
      <pre className="command-block">
        <code>{display}</code>
      </pre>
    </div>
  )
}

function PromptBlock({
  prompt,
  setup,
}: {
  prompt: string
  setup: ProjectSetup
}) {
  return (
    <details className="text-block">
      <summary>Show Cursor prompt</summary>
      <div className="copy-block">
        <div className="copy-block__toolbar">
          <CopyButton template={prompt} setup={setup} />
        </div>
        <pre className="command-block">
          <code>{prompt}</code>
        </pre>
      </div>
    </details>
  )
}

export function SubstepRow({
  substep,
  setup,
  completed,
  onToggle,
}: SubstepRowProps) {
  const command = substep.command?.windows
  const prompt = substep.prompt?.windows
  const isPrompt = substep.type === 'prompt'

  return (
    <li
      className={`substep substep--${substep.type}${completed ? ' substep--complete' : ''}`}
    >
      {isPrompt ? (
        <div className="substep__header">
          <p className="substep__label">{substep.label}</p>
          <button
            type="button"
            className="substep__mark-done"
            onClick={() => onToggle(substep.id)}
          >
            {completed ? 'Mark incomplete' : 'Mark as done'}
          </button>
        </div>
      ) : substep.type === 'confirm' ? (
        <div className="substep__confirm">
          <span className="substep__tag">Confirm</span>
          <label className="substep__control">
            <input
              type="checkbox"
              checked={completed}
              onChange={() => onToggle(substep.id)}
            />
            <span className="substep__label">{substep.label}</span>
          </label>
        </div>
      ) : (
        <label className="substep__control">
          <input
            type="checkbox"
            checked={completed}
            onChange={() => onToggle(substep.id)}
          />
          <span className="substep__label">{substep.label}</span>
        </label>
      )}

      {isPrompt && !substep.optional ? (
        <span className="substep__tag">Prompt</span>
      ) : null}

      {substep.optional ? (
        <span className="substep__optional">Optional</span>
      ) : null}

      {command && !isPrompt ? (
        <CommandBlock command={command} setup={setup} />
      ) : null}

      {prompt ? <PromptBlock prompt={prompt} setup={setup} /> : null}

      {substep.url ? (
        <a
          className="substep__link"
          href={substep.url}
          target="_blank"
          rel="noreferrer"
        >
          {substep.url}
        </a>
      ) : null}
    </li>
  )
}
