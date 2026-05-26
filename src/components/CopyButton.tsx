import { useEffect, useState } from 'react'
import type { ProjectSetup } from '../runbook'
import {
  copyTextToClipboard,
  getCopyValidationError,
  interpolateTemplate,
} from '../lib/copy'

type CopyButtonProps = {
  template: string
  setup: ProjectSetup
}

type CopyStatus = 'idle' | 'copied' | 'error'

export function CopyButton({ template, setup }: CopyButtonProps) {
  const [status, setStatus] = useState<CopyStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (status === 'idle') {
      return
    }

    const timer = window.setTimeout(() => {
      setStatus('idle')
      setErrorMessage('')
    }, 2000)

    return () => window.clearTimeout(timer)
  }, [status])

  async function handleCopy() {
    const validationError = getCopyValidationError(template, setup)

    if (validationError) {
      setErrorMessage(validationError)
      setStatus('error')
      return
    }

    try {
      await copyTextToClipboard(interpolateTemplate(template, setup))
      setStatus('copied')
      setErrorMessage('')
    } catch {
      setErrorMessage('Could not copy to clipboard.')
      setStatus('error')
    }
  }

  const label =
    status === 'copied' ? 'Copied!' : status === 'error' ? 'Copy failed' : 'Copy'

  return (
    <div className="copy-button">
      <button
        type="button"
        className={`copy-button__trigger${status === 'copied' ? ' copy-button__trigger--copied' : ''}${status === 'error' ? ' copy-button__trigger--error' : ''}`}
        onClick={() => void handleCopy()}
      >
        {label}
      </button>
      {status === 'error' && errorMessage ? (
        <p className="copy-button__error" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </div>
  )
}
