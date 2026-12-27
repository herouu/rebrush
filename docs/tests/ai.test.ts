import { describe, expect, it } from 'vitest'
import { generateAiArtifacts } from '../.vitepress/ai'

describe('ai artifacts', { timeout: 120000 }, async () => {
  const artifacts = await generateAiArtifacts()

  it('should generate llms.txt with overview and links', () => {
    expect(artifacts.llms).toContain('# Rebrush')
    expect(artifacts.llms).toContain('llms-full.txt')
    expect(artifacts.llms).toContain('components.json')
    expect(artifacts.llms).toContain('RButton')
    expect(artifacts.llms).toContain('RThemeProvider')
  })

  it('should generate full api reference', () => {
    expect(artifacts.llmsFull).toContain('## RButton')
    expect(artifacts.llmsFull).toContain('### Props')
    expect(artifacts.llmsFull).toContain('### Events')
    expect(artifacts.llmsFull).toContain('data-r-component')
  })

  it('should generate a complete component manifest', () => {
    const { manifest } = artifacts
    expect(manifest.schemaVersion).toBe(1)
    expect(manifest.name).toBe('@herouu/rebrush')
    expect(manifest.components.length).toBeGreaterThanOrEqual(80)
    const names = manifest.components.map(component => component.name)
    expect(names).toContain('RButton')
    expect(names).toContain('RInput')
    expect(names).toContain('RScrollbar')
    expect(names).toContain('RTreeV2')
    expect(manifest.themes.map(theme => theme.name)).toEqual(
      expect.arrayContaining(['default', 'paper', 'pencil', 'cel', 'metal', 'admin', 'ghibli']),
    )
    expect(manifest.directives.map(directive => directive.name)).toContain('vInfiniteScroll')
    const button = manifest.components.find(component => component.name === 'RButton')
    expect(button?.props.some(prop => prop.name === 'loading')).toBe(true)
    expect(button?.rootComponent).toBe('RBox')
    expect(button?.docs).toContain('/components/button')
    const input = manifest.components.find(component => component.name === 'RInput')
    expect(input?.events.some(event => event.name === 'update:modelValue')).toBe(true)
  })

  it('should serialize a valid components.json', () => {
    const parsed = JSON.parse(artifacts.componentsJson)
    expect(parsed.schemaVersion).toBe(1)
    expect(parsed.components.length).toBe(artifacts.manifest.components.length)
  })
})
