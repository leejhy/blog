import { describe, expect, it } from 'vitest'
import { markdownToHtml } from '../../src/lib/markdown'

describe('markdownToHtml', () => {
  it('renders headings, paragraphs, and basic lists', () => {
    const markdown = `# Hello

This is a paragraph.

- first
- second
`

    const html = markdownToHtml(markdown)

    expect(html).toContain('<h1>Hello</h1>')
    expect(html).toContain('<p>This is a paragraph.</p>')
    expect(html).toContain('<ul><li>first</li><li>second</li></ul>')
  })

  it('renders nested lists', () => {
    const markdown = `- Parent
  - Child 1
  - Child 2
`

    const html = markdownToHtml(markdown)
    expect(html).toContain('<ul><li>Parent<ul><li>Child 1</li><li>Child 2</li></ul></li></ul>')
  })

  it('renders task-list syntax', () => {
    const markdown = `- [x] done
- [ ] todo
`

    const html = markdownToHtml(markdown)
    expect(html).toContain('class="task-list"')
    expect(html).toContain('<input type="checkbox" disabled checked')
    expect(html).toContain('<input type="checkbox" disabled')
  })

  it('renders markdown tables', () => {
    const markdown = `| Name | Score |
| :--- | ---: |
| Alice | 92 |
| Bob | 88 |
`

    const html = markdownToHtml(markdown)
    expect(html).toContain('<div class="markdown-table-wrap"><table>')
    expect(html).toContain('<th style="text-align:left">Name</th>')
    expect(html).toContain('<th style="text-align:right">Score</th>')
    expect(html).toContain('<td style="text-align:right">92</td>')
  })

  it('renders strikethrough inline syntax', () => {
    const html = markdownToHtml('This is ~~removed~~ text.')
    expect(html).toContain('<del>removed</del>')
  })

  it('renders fenced code blocks', () => {
    const markdown = `\`\`\`ts
const value = 1
\`\`\``

    const html = markdownToHtml(markdown)
    expect(html).toContain('<pre><code class="language-ts">')
    expect(html).toContain('const value = 1')
  })

  it('keeps only allowed link protocols', () => {
    const markdown = `[safe](https://example.com) [unsafe](javascript:alert(1))`
    const html = markdownToHtml(markdown)

    expect(html).toContain('href="https://example.com"')
    expect(html).not.toContain('href="javascript:alert(1)"')
    expect(html).toContain('unsafe')
  })
})
