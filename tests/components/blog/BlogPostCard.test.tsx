import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import type { BlogPost } from '../../../src/types/blog'
import BlogPostCard from '../../../src/components/blog/BlogPostCard'

const samplePost: BlogPost = {
  slug: 'sample-post',
  title: 'Sample Post',
  excerpt: 'Sample excerpt',
  date: '2026-02-13T00:00:00.000Z',
  dateLabel: '2026. 2. 13.',
  tags: ['React', 'Test'],
  readTimeMinutes: 2,
  markdown: '# Sample',
  html: '<h1>Sample</h1>',
}

describe('BlogPostCard', () => {
  it('uses the whole card as a link to post detail', () => {
    render(
      <MemoryRouter>
        <BlogPostCard post={samplePost} />
      </MemoryRouter>,
    )

    const cardLink = screen.getByRole('link', { name: /sample post 글 읽기/i })
    expect(cardLink).toHaveAttribute('href', '/blog/sample-post')
    expect(screen.getByText('글 읽기')).toBeInTheDocument()
  })
})
