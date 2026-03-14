import { render, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { buildSeoKeywords, useSeo } from '../../src/lib/seo'

function SeoHarness() {
  useSeo({
    title: '코딩 · 프로그래밍 기술블로그 테스트',
    description: 'SEO 메타 태그 테스트',
    keywords: ['코딩', '프로그래밍', '기술블로그'],
    canonicalPath: '/blog',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: '테스트 사이트',
    },
  })

  return null
}

describe('seo helpers', () => {
  it('buildSeoKeywords extracts normalized tokens', () => {
    const keywords = buildSeoKeywords('코딩 프로그래밍', 'React Performance', '코딩')
    expect(keywords).toContain('코딩')
    expect(keywords).toContain('프로그래밍')
    expect(keywords).toContain('react')
  })

  it('injects meta and json-ld tags', async () => {
    render(<SeoHarness />)

    await waitFor(() => {
      expect(document.title).toContain('기술블로그 테스트')
    })

    expect(document.head.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      'SEO 메타 태그 테스트',
    )
    expect(document.head.querySelector('meta[name="keywords"]')?.getAttribute('content')).toContain(
      '코딩',
    )
    expect(document.head.querySelector('link[rel="canonical"]')).toBeTruthy()
    expect(document.head.querySelector('script#seo-jsonld')).toBeTruthy()
  })
})
