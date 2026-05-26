import type { ProjectSetup } from '../runbook'

const REPO_NAME_PATTERN = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/

export function validateRepoName(name: string): string | null {
  const trimmed = name.trim()

  if (!trimmed) {
    return 'Enter a repo name in the setup panel before copying.'
  }

  if (trimmed.length > 100) {
    return 'Repo name must be 100 characters or fewer.'
  }

  if (!REPO_NAME_PATTERN.test(trimmed)) {
    return 'Use lowercase letters, numbers, and hyphens only (no spaces).'
  }

  return null
}

export function interpolateTemplate(
  template: string,
  setup: ProjectSetup,
): string {
  const repoName = setup.repoName.trim()
  const visibilityFlag =
    setup.visibility === 'private' ? '--private' : '--public'

  return template
    .replaceAll('<repo-name>', repoName || '<repo-name>')
    .replaceAll('--<visibility>', visibilityFlag)
    .replaceAll('<visibility>', setup.visibility)
}

export function getCopyValidationError(
  template: string,
  setup: ProjectSetup,
): string | null {
  if (template.includes('<repo-name>')) {
    return validateRepoName(setup.repoName)
  }

  return null
}

export async function copyTextToClipboard(text: string): Promise<void> {
  if (!navigator.clipboard?.writeText) {
    throw new Error('Clipboard is not available in this browser.')
  }

  await navigator.clipboard.writeText(text)
}
