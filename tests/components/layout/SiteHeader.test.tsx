import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import SiteHeader from '../../../src/components/layout/SiteHeader'

describe('SiteHeader', () => {
  it('renders nav links and keeps no-scrollbar class', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <SiteHeader />
      </MemoryRouter>,
    )

    const nav = screen.getByRole('navigation')
    expect(nav).toHaveClass('no-scrollbar')
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Blog' })).toBeInTheDocument()
  })
})
