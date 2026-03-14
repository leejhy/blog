import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import BackgroundDecor from '../../../src/components/layout/BackgroundDecor'

describe('BackgroundDecor', () => {
  it('renders three orb layers', () => {
    const { container } = render(<BackgroundDecor />)
    expect(container.querySelectorAll('.orb').length).toBe(3)
  })
})
