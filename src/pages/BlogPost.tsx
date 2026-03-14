import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import MarkdownArticle from '../components/blog/MarkdownArticle'
import { getPostBySlug } from '../lib/blog'
import { BASE_BLOG_KEYWORDS, buildSeoKeywords, useSeo } from '../lib/seo'

function BlogPost() {
  const { slug = '' } = useParams()
  const post = getPostBySlug(slug)
  const seoData = useMemo(() => {
    if (!post) {
      return {
        title: '게시글을 찾을 수 없습니다 | 코딩 · 프로그래밍 기술블로그',
        description:
          '요청한 글을 찾을 수 없습니다. 코딩, 프로그래밍, 기술블로그 카테고리의 다른 글을 확인해 보세요.',
        keywords: [...BASE_BLOG_KEYWORDS],
        canonicalPath: '/blog',
        noIndex: true,
        ogType: 'article' as const,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: '게시글을 찾을 수 없습니다',
        },
      }
    }

    const seoKeywords = Array.from(
      new Set([
        ...BASE_BLOG_KEYWORDS,
        ...post.tags,
        ...buildSeoKeywords(post.title, post.excerpt, post.markdown),
      ]),
    ).slice(0, 60)

    return {
      title: `${post.title} | 코딩 · 프로그래밍 기술블로그`,
      description: `${post.excerpt} 코딩, 프로그래밍, 기술블로그 관점에서 정리한 실전 개발 글입니다.`,
      keywords: seoKeywords,
      canonicalPath: `/blog/${post.slug}`,
      ogType: 'article' as const,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: post.date,
        keywords: seoKeywords.join(', '),
        articleSection: post.tags.join(', '),
        articleBody: post.markdown.slice(0, 1400),
        url: `${window.location.origin}/blog/${post.slug}`,
      },
      noIndex: false,
    }
  }, [post])

  useSeo(seoData)

  if (!post) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="sticky top-3 z-20 mb-4 w-fit">
          <Link
            to="/blog"
            className="inline-flex rounded-full border border-white/75 bg-white/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 shadow-soft backdrop-blur transition hover:border-stone-400 hover:text-stone-900"
          >
            ← 블로그 목록
          </Link>
        </div>

        <section className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur sm:p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500">Not Found</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 sm:text-3xl">
            해당 글을 찾지 못했습니다.
          </h1>
          <p className="mt-3 text-sm text-stone-600 sm:text-base">
            파일명을 확인하거나 블로그 목록으로 돌아가서 다른 글을 선택해 주세요.
          </p>
          <Link
            to="/blog"
            className="mt-6 inline-flex rounded-full border border-stone-200 px-5 py-2 text-sm font-semibold text-stone-700 transition hover:border-stone-400 hover:text-stone-900"
          >
            목록으로 돌아가기
          </Link>
        </section>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-16 sm:px-6 sm:pb-24">
      <div className="sticky top-3 z-20 mb-4 w-fit">
        <Link
          to="/blog"
          className="inline-flex rounded-full border border-white/75 bg-white/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 shadow-soft backdrop-blur transition hover:border-stone-400 hover:text-stone-900"
        >
          ← 블로그 목록
        </Link>
      </div>

      <header className="pb-8 pt-1 sm:pb-10 sm:pt-3">
        <h1 className="mt-2 break-words font-display text-2xl text-stone-900 sm:text-4xl">{post.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs tracking-[0.1em] text-stone-500 sm:text-sm">
          <span>{post.dateLabel}</span>
          <span aria-hidden="true">•</span>
          <span>{post.readTimeMinutes} min read</span>
          <span aria-hidden="true">•</span>
          <span>코딩 · 프로그래밍 · 기술블로그</span>
        </div>
        {post.tags.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#dfe6ff] px-3 py-1 text-xs font-semibold text-[#4b5bb5]"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </header>

      <MarkdownArticle html={post.html} />
    </div>
  )
}

export default BlogPost
