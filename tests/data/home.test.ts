import { describe, expect, it } from 'vitest'
import { projects, signalBadges, skills, stacks, tiles } from '../../src/data/home'

describe('home data', () => {
  it('contains non-empty arrays for each section', () => {
    expect(skills.length).toBeGreaterThan(0)
    expect(signalBadges.length).toBeGreaterThan(0)
    expect(tiles.length).toBeGreaterThan(0)
    expect(stacks.length).toBeGreaterThan(0)
    expect(projects.length).toBeGreaterThan(0)
  })

  it('keeps required fields in project items', () => {
    for (const project of projects) {
      expect(project.title).toBeTruthy()
      expect(project.description).toBeTruthy()
      expect(project.tags.length).toBeGreaterThan(0)
    }
  })
})
