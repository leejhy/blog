import { describe, expect, it } from 'vitest'
import { getAllPosts, getPostBySlug } from '../../src/lib/blog'

describe('blog loader', () => {
  it('loads markdown posts in descending date order', () => {
    const posts = getAllPosts()

    expect(posts.length).toBeGreaterThan(0)
    for (let index = 1; index < posts.length; index += 1) {
      const previous = new Date(posts[index - 1].date).getTime()
      const current = new Date(posts[index].date).getTime()
      expect(previous).toBeGreaterThanOrEqual(current)
    }
  })

  it('parses markdown to html for post content', () => {
    const post = getPostBySlug('frontend-audit-performance-wins')

    expect(post).toBeDefined()
    expect(post?.html).toContain('<table>')
    expect(post?.html).toContain('class="task-list"')
    expect(post?.html).toContain('<del>')
  })

  it('returns undefined for an unknown slug', () => {
    expect(getPostBySlug('unknown-slug')).toBeUndefined()
  })
})
