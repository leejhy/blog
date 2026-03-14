import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../src/App'

describe('App', () => {
  it('renders layout shell', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Blog' })).toBeInTheDocument()
    expect(screen.getByText(/Built with React 19 \+ Vite \+ Tailwind CSS\./i)).toBeInTheDocument()
  })

  it('navigates to blog route', async () => {
    render(
      <MemoryRouter initialEntries={['/blog']}>
        <App />
      </MemoryRouter>,
    )

    expect(
      await screen.findByRole('heading', { name: /코딩·프로그래밍 중심 기술블로그/i }),
    ).toBeInTheDocument()
  })
})
