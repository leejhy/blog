import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SiteFooter from '../../../src/components/layout/SiteFooter'

describe('SiteFooter', () => {
  it('renders copyright and stack text', () => {
    render(<SiteFooter />)

    expect(screen.getByText(/Built with React 19 \+ Vite \+ Tailwind CSS\./i)).toBeInTheDocument()
    expect(screen.getByText(/© 2026 Junhyeong/i)).toBeInTheDocument()
  })
})
