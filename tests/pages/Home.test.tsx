import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Home from '../../src/pages/Home'

describe('Home page', () => {
  it('renders major sections', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    )

    expect(screen.getByText('Motion-first dashboard')).toBeInTheDocument()
    expect(screen.getByText('Core capabilities')).toBeInTheDocument()
    expect(screen.getByText('Projects you can add')).toBeInTheDocument()
  })
})
