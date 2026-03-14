import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import BlogHeader from '../components/blog/BlogHeader'
import BlogPostCard from '../components/blog/BlogPostCard'
import { getAllPosts } from '../lib/blog'
import { BASE_BLOG_KEYWORDS, buildSeoKeywords, useSeo } from '../lib/seo'

const posts = getAllPosts()

const normalizeSearch = (value: string) => value.trim().toLowerCase()

function Blog() {
  const [searchText, setSearchText] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const normalizedSearchText = normalizeSearch(searchText)

  const allTags = useMemo(
    () =>
      Array.from(new Set(posts.flatMap((post) => post.tags))).sort((left, right) =>
        left.localeCompare(right),
      ),
    [],
  )

  const searchablePosts = useMemo(
    () =>
      posts.map((post) => ({
        post,
        haystack: [post.title, post.excerpt, post.tags.join(' '), post.markdown]
          .join(' ')
          .toLowerCase(),
      })),
    [],
  )

  const filteredPosts = useMemo(
    () =>
      searchablePosts
        .filter(({ post, haystack }) => {
          const matchesTag =
            selectedTags.length === 0 || selectedTags.some((tag) => post.tags.includes(tag))
          const matchesSearch =
            normalizedSearchText.length === 0 || haystack.includes(normalizedSearchText)
          return matchesTag && matchesSearch
        })
        .map(({ post }) => post),
    [normalizedSearchText, searchablePosts, selectedTags],
  )

  const hasActiveFilters = normalizedSearchText.length > 0 || selectedTags.length > 0
  const isSearchDropdownOpen = normalizedSearchText.length > 0

  const dropdownPosts = normalizedSearchText ? filteredPosts.slice(0, 8) : []

  const seoKeywords = useMemo(
    () =>
      Array.from(
        new Set([
          ...BASE_BLOG_KEYWORDS,
          ...allTags,
          ...buildSeoKeywords(
            posts.map((post) => `${post.title} ${post.excerpt} ${post.tags.join(' ')}`).join(' '),
          ),
        ]),
      ).slice(0, 60),
    [allTags],
  )

  const blogJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Junhyeong 코딩 · 프로그래밍 기술블로그',
      description:
        '코딩, 프로그래밍, 기술블로그 중심으로 프론트엔드 개발, 성능 최적화, 실전 구현 내용을 다루는 개발 블로그입니다.',
      keywords: seoKeywords.join(', '),
      url: `${window.location.origin}/blog`,
      blogPost: posts.slice(0, 20).map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        datePublished: post.date,
        keywords: post.tags.join(', '),
        url: `${window.location.origin}/blog/${post.slug}`,
      })),
    }),
    [seoKeywords],
  )

  useSeo({
    title: '코딩 · 프로그래밍 기술블로그 | Junhyeong Blog',
    description:
      '코딩, 프로그래밍, 기술블로그 키워드 중심으로 실전 개발 경험을 정리한 글을 검색과 태그 필터로 빠르게 찾아볼 수 있습니다.',
    keywords: seoKeywords,
    canonicalPath: '/blog',
    ogType: 'website',
    jsonLd: blogJsonLd,
  })

  const selectedTagLabel = selectedTags.length === 0 ? '전체' : selectedTags.join(', ')

  const handleTagToggle = (tag: string) => {
    setSelectedTags((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag],
    )
  }

  const resetFilters = () => {
    setSearchText('')
    setSelectedTags([])
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
      <BlogHeader />

      <section className="relative mb-7 rounded-3xl border border-white/75 bg-white/80 p-4 shadow-soft backdrop-blur sm:mb-8 sm:p-6">
        <form
          className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-3"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="relative">
            <label htmlFor="blog-search" className="sr-only">
              블로그 검색
            </label>
            <input
              id="blog-search"
              type="text"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              aria-autocomplete="list"
              aria-expanded={isSearchDropdownOpen}
              aria-controls={isSearchDropdownOpen ? 'blog-search-results' : undefined}
              placeholder="제목, 태그, 내용으로 검색하세요"
              className="w-full rounded-2xl border border-white/80 bg-white/90 px-4 py-3 text-sm text-slate-800 shadow-soft outline-none transition focus:border-[#9aa8ff] focus:ring-2 focus:ring-[#9aa8ff]/40 sm:text-base"
            />

            {isSearchDropdownOpen ? (
              <div
                id="blog-search-results"
                role="listbox"
                aria-label="검색 결과"
                className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-20 max-h-80 overflow-y-auto rounded-2xl border border-white/80 bg-white/95 p-2 shadow-[0_18px_40px_rgba(15,23,42,0.14)] backdrop-blur"
              >
                {dropdownPosts.length > 0 ? (
                  <ul className="space-y-1">
                    {dropdownPosts.map((post) => (
                      <li key={`search-${post.slug}`}>
                        <Link
                          to={`/blog/${post.slug}`}
                          className="block rounded-xl px-3 py-2 transition hover:bg-[#e9efff]"
                        >
                          <p className="line-clamp-1 text-sm font-semibold text-slate-900">
                            {post.title}
                          </p>
                          <p className="line-clamp-1 text-xs text-slate-500">{post.excerpt}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-3 py-2 text-sm text-slate-500">검색 결과가 없습니다.</p>
                )}
              </div>
            ) : null}
          </div>

          <button
            type="submit"
            className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 sm:text-base"
          >
            검색
          </button>
        </form>

        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          <button
            type="button"
            onClick={() => setSelectedTags([])}
            aria-pressed={selectedTags.length === 0}
            className={[
              'shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition sm:px-4 sm:text-sm',
              selectedTags.length === 0
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white/85 text-slate-700 hover:border-slate-400',
            ].join(' ')}
          >
            전체
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => handleTagToggle(tag)}
              aria-pressed={selectedTags.includes(tag)}
              className={[
                'shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition sm:px-4 sm:text-sm',
                selectedTags.includes(tag)
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white/85 text-slate-700 hover:border-slate-400',
              ].join(' ')}
            >
              #{tag}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p
            data-testid="blog-filter-summary"
            role="status"
            aria-live="polite"
            className="text-xs text-slate-500 sm:text-sm"
          >
            선택 태그: <span className="font-semibold text-slate-700">{selectedTagLabel}</span> · 검색
            결과 <span className="font-semibold text-slate-700">{filteredPosts.length}</span>개
          </p>
          <button
            type="button"
            onClick={resetFilters}
            disabled={!hasActiveFilters}
            className="rounded-full border border-slate-200 bg-white/85 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-45"
          >
            필터 초기화
          </button>
        </div>
      </section>

      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3">
          {filteredPosts.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <section className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-soft backdrop-blur sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">조건에 맞는 글이 없습니다.</h2>
          <p className="mt-3 text-sm text-stone-600 sm:text-base">
            검색어를 바꾸거나 태그를 `전체`로 다시 설정해 보세요.
          </p>
        </section>
      )}
    </div>
  )
}

export default Blog
