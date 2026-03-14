import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Blog from '../../src/pages/Blog'

describe('Blog page', () => {
  it('renders blog title and post cards', async () => {
    render(
      <MemoryRouter>
        <Blog />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: /코딩·프로그래밍 중심 기술블로그/i })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /글 읽기/i }).length).toBeGreaterThan(0)

    await waitFor(() => {
      expect(document.title).toContain('코딩 · 프로그래밍 기술블로그')
    })
  })

  it('filters posts in realtime by search text and shows dropdown results', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <Blog />
      </MemoryRouter>,
    )

    const input = screen.getByRole('textbox', { name: '블로그 검색' })
    await user.type(input, 'frontend')

    const dropdown = screen.getByRole('listbox', { name: '검색 결과' })
    expect(
      within(dropdown).getByText(/Performance wins from a frontend audit/i),
    ).toBeInTheDocument()
    expect(screen.getByTestId('blog-filter-summary').textContent).toMatch(/검색 결과\s*\d+개/)
  })

  it('supports tag-based filtering', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <Blog />
      </MemoryRouter>,
    )

    const tagButton = screen.getByRole('button', { name: '#Performance' })
    await user.click(tagButton)

    expect(tagButton).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByTestId('blog-filter-summary').textContent).toContain('선택 태그: Performance')
    expect(screen.getByTestId('blog-filter-summary').textContent).toMatch(/검색 결과\s*\d+개/)
  })

  it('supports selecting multiple tags and toggling them', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <Blog />
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('button', { name: '#Performance' }))
    await user.click(screen.getByRole('button', { name: '#Frontend' }))

    expect(screen.getByTestId('blog-filter-summary').textContent).toContain(
      '선택 태그: Performance, Frontend',
    )

    await user.click(screen.getByRole('button', { name: '#Performance' }))
    expect(screen.getByTestId('blog-filter-summary').textContent).toContain('선택 태그: Frontend')
  })

  it('resets search and tag filters with the reset button', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <Blog />
      </MemoryRouter>,
    )

    const input = screen.getByRole('textbox', { name: '블로그 검색' })
    await user.type(input, 'frontend')
    await user.click(screen.getByRole('button', { name: '#Performance' }))

    await user.click(screen.getByRole('button', { name: '필터 초기화' }))

    expect(input).toHaveValue('')
    expect(screen.getByTestId('blog-filter-summary').textContent).toContain('선택 태그: 전체')
  })
})
