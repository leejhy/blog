import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import MarkdownArticle from '../../../src/components/blog/MarkdownArticle'

describe('MarkdownArticle', () => {
  it('renders compiled html content', () => {
    render(<MarkdownArticle html="<h2>Heading</h2><p>Body</p>" />)

    expect(screen.getByRole('heading', { name: 'Heading' })).toBeInTheDocument()
    expect(screen.getByText('Body')).toBeInTheDocument()
  })
})
