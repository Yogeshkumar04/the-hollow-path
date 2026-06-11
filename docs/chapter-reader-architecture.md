# Chapter Reader Architecture

## Routes

- `/chapters`: chapter archive, reading history, bookmarks, progress overview
- `/chapters/[slug]`: premium chapter reader

## Rendering Strategy

Chapter text is rendered as normal semantic HTML on the server through
`ChapterContent`. The interactive reader layer is isolated in
`ChapterReaderShell`, keeping the reading path fast and indexable.

## Client Features

The reader stores user state locally:

- `hollow.reader.progress`: per-chapter progress
- `hollow.reader.history`: recent reading history
- `hollow.reader.bookmarks`: bookmarked chapters
- `hollow.reader.preferences`: theme, focus mode, text scale, narration rate

This can later be synced to FastAPI for authenticated users without changing
the UI contract.

## Audio Narration

The reader supports two narration paths:

- `chapter.narrationSrc`: studio audio file with native `<audio preload="none">`
- System narration fallback through `speechSynthesis`

Studio narration assets should eventually live in Cloudflare R2 and be served
through the CDN with range requests enabled.

## Lighthouse 95+ Guardrails

- Server-render chapter content; hydrate only controls.
- Avoid route-level hero video or blocking reader imagery.
- Use `preload="none"` for audio.
- Persist progress with throttled scroll handling and `requestAnimationFrame`.
- Respect reduced motion through the global animation policy.
- Keep reader dependencies limited to the existing Framer Motion stack.
