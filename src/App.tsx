import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import BackgroundDecor from './components/layout/BackgroundDecor'
import SiteFooter from './components/layout/SiteFooter'
import SiteHeader from './components/layout/SiteHeader'

const HomePage = lazy(() => import('./pages/Home'))
const BlogPage = lazy(() => import('./pages/Blog'))
const BlogPostPage = lazy(() => import('./pages/BlogPost'))

function PageFallback() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6">
      <div className="rounded-3xl border border-white/70 bg-white/80 p-8 shadow-soft backdrop-blur">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
          Loading
        </p>
        <p className="mt-2 text-slate-700">페이지를 불러오는 중입니다.</p>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="relative min-h-screen bg-noise text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        본문으로 바로가기
      </a>

      <BackgroundDecor />
      <SiteHeader />

      <main id="main-content" className="relative z-10">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
          </Routes>
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  )
}

export default App
