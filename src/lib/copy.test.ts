import { interpolateTemplate, validateRepoName } from './copy'
import type { ProjectSetup } from '../runbook'

const setup: ProjectSetup = {
  repoName: 'my-new-app',
  visibility: 'public',
}

describe('interpolateTemplate', () => {
  it('replaces repo name and visibility placeholders in gh commands', () => {
    const template =
      'gh repo create <repo-name> --<visibility> --source=. --remote=origin'

    expect(interpolateTemplate(template, setup)).toBe(
      'gh repo create my-new-app --public --source=. --remote=origin',
    )
  })

  it('uses private visibility flag when setup is private', () => {
    const template = 'gh repo create <repo-name> --<visibility>'

    expect(
      interpolateTemplate(template, { ...setup, visibility: 'private' }),
    ).toBe('gh repo create my-new-app --private')
  })
})

describe('validateRepoName', () => {
  it('rejects empty repo names before copy', () => {
    expect(validateRepoName('')).toBe(
      'Enter a repo name in the setup panel before copying.',
    )
  })

  it('rejects invalid slug characters', () => {
    expect(validateRepoName('My App')).toBe(
      'Use lowercase letters, numbers, and hyphens only (no spaces).',
    )
  })
})
