# Image Generation Lab

A dark-themed web app for generating and browsing AI images using DALL-E 3.

## Features

- **Generate images** with a prompt, size, quality, and style — powered by DALL-E 3
- **Gallery view** — all generated images in a responsive grid, persisted across sessions
- **Lightbox** — full-screen image viewer with prev/next navigation and download
- **Slide-in panel** — prompt form with options for size (square, landscape, portrait), quality (standard/HD), and style (vivid/natural)

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS
- OpenAI DALL-E 3
- File-based persistence (`data/images.json` + `public/generated/`)

## Setup

```bash
npm install
```

Add your OpenAI API key to `.env.local`:

```
OPENAI_API_KEY=your_key_here
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
