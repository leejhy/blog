import { useEffect } from 'react'

export const BASE_BLOG_KEYWORDS = [
  '코딩',
  '프로그래밍',
  '기술블로그',
  '개발',
  '웹개발',
  '프론트엔드',
  '리액트',
] as const

type SeoOptions = {
  title: string
  description: string
  keywords?: string[]
  canonicalPath?: string
  ogType?: 'website' | 'article'
  noIndex?: boolean
  jsonLd?: Record<string, unknown>
}

const getOrCreateMeta = (attribute: 'name' | 'property', value: string) => {
  const selector = `meta[${attribute}="${value}"]`
  const existing = document.head.querySelector<HTMLMetaElement>(selector)
  if (existing) return existing

  const meta = document.createElement('meta')
  meta.setAttribute(attribute, value)
  document.head.append(meta)
  return meta
}

const setMetaContent = (attribute: 'name' | 'property', value: string, content: string) => {
  getOrCreateMeta(attribute, value).setAttribute('content', content)
}

const setCanonicalLink = (url: string) => {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (existing) {
    existing.href = url
    return
  }

  const link = document.createElement('link')
  link.rel = 'canonical'
  link.href = url
  document.head.append(link)
}

const setJsonLd = (payload?: Record<string, unknown>) => {
  const scriptId = 'seo-jsonld'
  const existing = document.head.querySelector<HTMLScriptElement>(`script#${scriptId}`)

  if (!payload) {
    existing?.remove()
    return
  }

  const script = existing ?? document.createElement('script')
  script.id = scriptId
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify(payload)
  if (!existing) {
    document.head.append(script)
  }
}

const toAbsoluteUrl = (value: string) => {
  try {
    return new URL(value).toString()
  } catch {
    return new URL(value, window.location.origin).toString()
  }
}

const tokenizeKeywords = (text: string) =>
  text
    .toLowerCase()
    .split(/[^\p{L}\p{N}#+.-]+/u)
    .map((token) => token.trim())
    .filter((token) => token.length >= 2)

export const buildSeoKeywords = (...sources: string[]) =>
  Array.from(new Set(sources.flatMap((source) => tokenizeKeywords(source))))

export const useSeo = ({
  title,
  description,
  keywords = [],
  canonicalPath,
  ogType = 'website',
  noIndex = false,
  jsonLd,
}: SeoOptions) => {
  const keywordString = keywords.join(', ')
  const canonicalUrl = canonicalPath ? toAbsoluteUrl(canonicalPath) : window.location.href

  useEffect(() => {
    document.title = title
    setMetaContent('name', 'description', description)
    setMetaContent('name', 'keywords', keywordString)
    setMetaContent('name', 'robots', noIndex ? 'noindex,nofollow' : 'index,follow')
    setMetaContent('property', 'og:title', title)
    setMetaContent('property', 'og:description', description)
    setMetaContent('property', 'og:type', ogType)
    setMetaContent('property', 'og:url', canonicalUrl)
    setMetaContent('name', 'twitter:card', 'summary_large_image')
    setMetaContent('name', 'twitter:title', title)
    setMetaContent('name', 'twitter:description', description)
    setCanonicalLink(canonicalUrl)
    setJsonLd(jsonLd)
  }, [canonicalUrl, description, jsonLd, keywordString, noIndex, ogType, title])
}
