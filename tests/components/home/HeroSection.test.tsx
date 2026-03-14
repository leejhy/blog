import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import HeroSection from '../../../src/components/home/HeroSection'
import { signalBadges, stacks, tiles } from '../../../src/data/home'

describe('HeroSection', () => {
  it('renders hero heading, dashboard tiles, and CTA links', () => {
    render(
      <MemoryRouter>
        <HeroSection signalBadges={signalBadges} tiles={tiles} stacks={stacks} />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByText('Motion-first dashboard')).toBeInTheDocument()
    expect(screen.getByText('Realtime dashboard')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '프로젝트 문의' })).toHaveAttribute('href', '#projects')
    expect(screen.getByRole('link', { name: '최신 데모 보기' })).toHaveAttribute('href', '/blog')
  })
})
