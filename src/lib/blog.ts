import { markdownToHtml } from './markdown'
import type { BlogPost } from '../types/blog'

type Frontmatter = Partial<{
  title: string
  date: string
  excerpt: string
  tags: string[]
}>

const markdownFiles = import.meta.glob('../content/blog/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

const dateFormatter = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
})

const frontmatterPattern = /^---\s*\n([\s\S]*?)\n---\s*\n?/

const stripQuotes = (value: string) => value.replace(/^['"]|['"]$/g, '')

const parseTagLine = (value: string) => {
  const trimmed = value.trim()
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    return trimmed
      .slice(1, -1)
      .split(',')
      .map((tag) => stripQuotes(tag.trim()))
      .filter(Boolean)
  }
  return trimmed
    .split(',')
    .map((tag) => stripQuotes(tag.trim()))
    .filter(Boolean)
}

const parseFrontmatter = (rawFrontmatter: string): Frontmatter => {
  const data: Record<string, string | string[]> = {}
  let listKey: string | null = null

  for (const rawLine of rawFrontmatter.split('\n')) {
    const line = rawLine.trim()
    if (!line) continue

    const listItemMatch = line.match(/^-\s+(.+)$/)
    if (listKey && listItemMatch) {
      const current = Array.isArray(data[listKey]) ? data[listKey] : []
      data[listKey] = [...current, stripQuotes(listItemMatch[1].trim())]
      continue
    }

    const fieldMatch = line.match(/^([a-zA-Z][\w-]*):\s*(.*)$/)
    if (!fieldMatch) continue

    const key = fieldMatch[1].toLowerCase()
    const value = fieldMatch[2].trim()

    if (value === '') {
      listKey = key
      data[key] = []
      continue
    }

    listKey = null
    data[key] = stripQuotes(value)
  }

  return {
    title: typeof data.title === 'string' ? data.title : undefined,
    date: typeof data.date === 'string' ? data.date : undefined,
    excerpt: typeof data.excerpt === 'string' ? data.excerpt : undefined,
    tags:
      Array.isArray(data.tags)
        ? data.tags
        : typeof data.tags === 'string'
          ? parseTagLine(data.tags)
          : [],
  }
}

const stripMarkdown = (content: string) =>
  content
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/`{1,3}[^`]*`{1,3}/g, '')
    .replace(/\[(.*?)\]\((.*?)\)/g, '$1')
    .replace(/[*_>~-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

const toSlug = (path: string) => path.split('/').pop()?.replace(/\.md$/, '') ?? ''

const getExcerpt = (frontmatter: Frontmatter, markdown: string) => {
  if (frontmatter.excerpt?.trim()) return frontmatter.excerpt.trim()
  const plainText = stripMarkdown(markdown)
  if (plainText.length <= 160) return plainText
  return `${plainText.slice(0, 157).trimEnd()}...`
}

const parseDate = (dateString: string | undefined) => {
  if (!dateString) return null
  const parsed = new Date(dateString)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

const estimateReadingMinutes = (content: string) => {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 220))
}

const parseMarkdownFile = (path: string, rawContent: string): BlogPost => {
  const slug = toSlug(path)
  const frontmatterMatch = rawContent.match(frontmatterPattern)
  const frontmatter = frontmatterMatch ? parseFrontmatter(frontmatterMatch[1]) : {}
  const markdownBody = rawContent.replace(frontmatterPattern, '').trim()
  const publishedDate = parseDate(frontmatter.date)
  const fallbackDate = new Date(0)
  const postDate = publishedDate ?? fallbackDate

  return {
    slug,
    title: frontmatter.title?.trim() || slug.replaceAll('-', ' '),
    excerpt: getExcerpt(frontmatter, markdownBody),
    date: postDate.toISOString(),
    dateLabel: publishedDate ? dateFormatter.format(postDate) : '날짜 미지정',
    tags: frontmatter.tags ?? [],
    readTimeMinutes: estimateReadingMinutes(markdownBody),
    markdown: markdownBody,
    html: markdownToHtml(markdownBody),
  }
}

const allPosts = Object.freeze(
  Object.entries(markdownFiles)
    .map(([path, fileContent]) => parseMarkdownFile(path, fileContent))
    .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime()),
)

const postBySlug = new Map(allPosts.map((post) => [post.slug, post]))

export const getAllPosts = () => allPosts

export const getPostBySlug = (slug: string) => postBySlug.get(slug)
