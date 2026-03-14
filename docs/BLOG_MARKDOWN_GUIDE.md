# Blog Markdown Guide

이 프로젝트 블로그는 `src/lib/blog.ts` + `src/lib/markdown.ts` 파서를 사용합니다.  
아래 문법만 안정적으로 인식됩니다.

## 1) 파일 위치

- 블로그 원본 경로: `src/content/blog/*.md`
- 파일명(`my-post.md`)이 URL 슬러그(`/blog/my-post`)가 됩니다.

## 2) Frontmatter

파일 상단에 아래 형식으로 작성합니다.

```md
---
title: "글 제목"
date: "2026-02-13"
excerpt: "목록 카드에 보여줄 요약"
tags:
  - React
  - Performance
---
```

지원 키:

- `title`: 문자열
- `date`: 문자열 (`YYYY-MM-DD` 권장)
- `excerpt`: 문자열
- `tags`: 배열 또는 인라인 배열 (`[React, Vite]`)

동작 규칙:

- `title` 없으면 파일명 기반으로 자동 생성
- `excerpt` 없으면 본문에서 자동 발췌
- `date` 파싱 실패 시 목록에 `날짜 미지정`

## 3) 본문 Markdown 지원 범위

### 지원됨

- 제목: `#` ~ `######`
- 문단
- 인용: `> quote`
- 순서 없는 목록: `- item`, `* item`
- 순서 있는 목록: `1. item`
- 중첩 목록 (들여쓰기 기반)
- 체크박스 목록: `- [ ] todo`, `- [x] done`
- 표(Table)
- 코드 블록: ```` ```ts ... ``` ````
- 인라인 코드: `` `code` ``
- 굵게: `**bold**`
- 기울임: `*italic*`
- 취소선: `~~text~~`
- 링크: `[label](https://example.com)` / `mailto:`

### 제한/미지원

- 이미지: `![alt](...)`
- 내부 상대 링크(`/about`, `./file`) 자동 링크화

링크 보안 규칙:

- `https://`, `http://`, `mailto:`만 링크로 변환
- 그 외 프로토콜(`javascript:` 등)은 텍스트로 처리

## 4) 권장 템플릿

```md
---
title: "새 글 제목"
date: "2026-02-13"
excerpt: "핵심 요약 1문장"
tags: [TagA, TagB]
---

# 섹션 제목

첫 문단 내용을 작성합니다.

## 포인트

- 핵심 1
- 핵심 2

```ts
const message = "hello"
console.log(message)
```
```
