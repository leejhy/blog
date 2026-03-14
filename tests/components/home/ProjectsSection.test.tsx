import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ProjectsSection from '../../../src/components/home/ProjectsSection'
import { projects } from '../../../src/data/home'

describe('ProjectsSection', () => {
  it('renders all project titles', () => {
    render(<ProjectsSection projects={projects} />)

    for (const project of projects) {
      expect(screen.getByText(project.title)).toBeInTheDocument()
    }
  })
})
