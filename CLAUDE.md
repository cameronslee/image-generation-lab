# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build (also runs type generation)
npm run lint     # ESLint
npx tsc --noEmit # Type-check without building
```

No test suite is configured.

## Architecture

Next.js 16 App Router app. All source lives in `src/`. Path alias `@/*` maps to `src/*`.

**Data persistence** is file-based (no database):
- `data/images.json` — metadata store, prepend-on-write so newest images come first
- `public/generated/*.png` — downloaded PNG files from DALL-E, served as static assets at `/generated/<id>.png`

**Request flow for image generation:**
1. `GalleryGrid` (client) manages all UI state: images list, panel open/closed, lightbox index
2. User submits form → `useGenerate` hook POSTs to `/api/generate`
3. Route handler calls DALL-E 3, downloads the PNG to `public/generated/`, prepends metadata to `data/images.json`, returns the `ImageRecord`
4. `GalleryGrid` prepends the new record to local state (no page reload needed)

**Server/client boundary:**
- `page.tsx` is a server component that reads `data/images.json` directly via `storage.ts` for SSR — bypasses the API on initial load
- Everything under `src/components/` is `"use client"` except nothing — all components are client components
- API routes (`src/app/api/`) run server-side only; `src/lib/openai.ts` and `src/lib/storage.ts` must never be imported from client components

**Key types** (`src/lib/types.ts`): `ImageRecord`, `GenerateRequest`, `GenerateResponse`, `ImageSize`, `ImageQuality`, `ImageStyle`

## Environment

`.env.local` must contain `OPENAI_API_KEY`. The OpenAI client singleton is in `src/lib/openai.ts`.

DALL-E 3 only supports `n=1`. Valid sizes: `1024x1024`, `1792x1024`, `1024x1792`.
