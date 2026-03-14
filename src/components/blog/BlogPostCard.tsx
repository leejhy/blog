import { memo } from 'react'
import { Link } from 'react-router-dom'
import type { BlogPost } from '../../types/blog'

type BlogPostCardProps = {
  post: BlogPost
}

function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      aria-label={`${post.title} 글 읽기`}
      className="content-auto group flex h-full min-w-0 flex-col gap-4 rounded-3xl border border-white/70 bg-white/80 p-5 shadow-soft backdrop-blur transition hover:-translate-y-0.5 hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b6fd6] sm:p-6"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.24em] text-stone-500">
        <span>{post.dateLabel}</span>
        <span aria-hidden="true">•</span>
        <span>{post.readTimeMinutes} min read</span>
      </div>

      <h2 className="break-words text-xl font-semibold text-stone-900 sm:text-2xl">{post.title}</h2>
      <p className="break-words text-sm leading-relaxed text-stone-600">{post.excerpt}</p>

      <div className="mt-auto flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[#dfe6ff] px-3 py-1 text-xs font-semibold text-[#4b5bb5]"
          >
            {tag}
          </span>
        ))}
      </div>

      <span className="mt-2 inline-flex self-start rounded-full border border-stone-200 px-4 py-2 text-xs font-semibold text-stone-700 transition group-hover:border-stone-400 group-hover:text-stone-900">
        글 읽기
      </span>
    </Link>
  )
}

export default memo(BlogPostCard)
