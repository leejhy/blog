import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import BlogHeader from '../../../src/components/blog/BlogHeader'

describe('BlogHeader', () => {
  it('renders title and helper description', () => {
    render(<BlogHeader />)

    expect(screen.getByRole('heading', { name: /코딩·프로그래밍 중심 기술블로그/i })).toBeInTheDocument()
    expect(screen.getByText(/코딩, 프로그래밍, 기술블로그 키워드를 중심으로/i)).toBeInTheDocument()
  })
})
