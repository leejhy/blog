import { memo } from 'react'

type MarkdownArticleProps = {
  html: string
}

function MarkdownArticle({ html }: MarkdownArticleProps) {
  return (
    <article
      className="markdown-content overflow-hidden rounded-[24px] border border-white/70 bg-white/85 p-4 shadow-soft backdrop-blur sm:rounded-[28px] sm:p-8"
      // Source is local markdown files under src/content/blog.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

export default memo(MarkdownArticle)
