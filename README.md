# Web portfolio

[alexandrearabian.vercel.app](https://alexandrearabian.vercel.app): a chessboard you navigate by moving the knight. Next.js 16, React 19 and Tailwind CSS 4, in English and Spanish.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm check    # lint and types
pnpm preview  # production build, served locally
```

No environment variables are needed.

## Where things are

| Path | What |
| --- | --- |
| `src/lib/projects.ts` | The projects in Work, with their text in both languages |
| `src/lib/translations.ts` | All other text: experience, stack, languages, interface |
| `src/lib/contact.ts` | Site address, email and profiles |
| `src/assets/` | Photo and project screenshots |
| `public/*-cv.pdf` | The CV in each language |
| `src/components/knight-board.tsx` | The board, the knight's moves and the scroll and history around them |
| `src/components/rooms/` | The five sections |
| `src/styles/globals.css` | Colours and every animation except the knight's move |
| `src/proxy.ts` | Serves `/` in the visitor's language |

## Adding a project

1. Save a 1600×1000 WebP screenshot in `src/assets/projects/`.
2. Add an entry to `FEATURED` (shown large, the first one largest) or `MORE` in `src/lib/projects.ts`. Set `code` only if the repo is public.
