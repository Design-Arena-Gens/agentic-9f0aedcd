# PromptVerse AI (app)

This directory contains the Next.js 14 implementation of PromptVerse AI – a universal prompt engine SaaS with a curated prompt library, AI builder, analyzer, favorites, and pricing experiences.

## Commands

```bash
npm install
npm run dev
npm run lint
npm run build
npm start
```

## Environment Variables

Copy `.env.example` to `.env.local` and set:

```
OPENROUTER_API_KEY=sk-or-...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Without an API key, the builder/analyzer fall back to local heuristics so the UI continues to function for demos.

## Key Directories

- `src/app` – App Router pages (library, builder, analyzer, favorites, pricing, share)
- `src/components` – UI modules, layout shell, and feature widgets
- `src/data/promptLibrary.ts` – Programmatically generated dataset surpassing 20k prompts
- `src/context/FavoritesContext.tsx` – Favorites & collections stored in localStorage
- `src/app/api/*` – Route handlers for AI builder & analyzer (OpenRouter)

## UI Highlights

- Gradient dashboard shell with persistent navigation and quick industry shortcuts
- Smart search + deep filters with pagination across the 20k prompt catalog
- Prompt cards featuring copy, favorites, collections, share links, and PDF export
- Builder form tuned for industries, roles, goals, tone, and model selections
- Analyzer scoring clarity, structure, specificity, and recommending follow-ups
- SaaS pricing grid for Free, Pro, and Team tiers plus white-label licensing details

## Deployment

```bash
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-9f0aedcd
```

Production URL: `https://agentic-9f0aedcd.vercel.app`

## Notes

- The prompt dataset is generated in-memory at bootstrap; consider persisting to a database for multi-node deployments.
- Favorites/collections currently live in the browser. Integrate Supabase/Firebase to sync across devices.
- PDF export uses `jspdf` directly in the browser; ensure pop-ups/downloads are allowed.
- Share links encode prompt payloads within the URL so no backend storage is required.
