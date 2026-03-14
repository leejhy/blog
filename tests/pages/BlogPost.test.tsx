import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import BlogPost from '../../src/pages/BlogPost'

describe('BlogPost page', () => {
  it('renders selected blog post', async () => {
    render(
      <MemoryRouter initialEntries={['/blog/frontend-audit-performance-wins']}>
        <Routes>
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: /performance wins from a frontend audit/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /블로그 목록/i })).toHaveAttribute('href', '/blog')
    expect(screen.getByRole('table')).toBeInTheDocument()
    expect(screen.getAllByRole('checkbox').length).toBeGreaterThan(0)
    expect(screen.getByText('한 번에 모든 걸 바꾸는 것')).toBeInTheDocument()

    await waitFor(() => {
      expect(document.title).toContain('코딩 · 프로그래밍 기술블로그')
    })
  })

  it('shows fallback message for unknown slug', () => {
    render(
      <MemoryRouter initialEntries={['/blog/unknown-post']}>
        <Routes>
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByText('해당 글을 찾지 못했습니다.')).toBeInTheDocument()
  })
})
