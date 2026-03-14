import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SkillSection from '../../../src/components/home/SkillSection'
import { skills } from '../../../src/data/home'

describe('SkillSection', () => {
  it('renders all skills', () => {
    render(<SkillSection skills={skills} />)

    for (const skill of skills) {
      expect(screen.getByText(skill)).toBeInTheDocument()
    }
  })
})
