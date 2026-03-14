function BlogHeader() {
  return (
    <section className="pb-8 pt-1 sm:pb-10 sm:pt-4">
      <p className="text-xs uppercase tracking-[0.24em] text-stone-500 sm:text-sm">Writing</p>
      <h1 className="font-display text-2xl text-stone-900 sm:text-4xl md:text-5xl">
        블로그 테스트 페이지입니다
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
        지금은 레이아웃 확인용으로 텍스트를 임시 배치해 둔 상태입니다. `src/content/blog`
        폴더에 마크다운 파일을 추가하거나 수정하면 목록과 상세 페이지에 바로 반영됩니다.
      </p>
    </section>
  )
}

export default BlogHeader
