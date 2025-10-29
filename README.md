# PromptVerse AI

PromptVerse AI is a full-stack SaaS platform that helps every industry discover, generate, and optimize AI prompts. The product ships with a 20k+ curated prompt library, an AI-powered prompt builder, analyzer, favorites vault, collections, shareable links, and SaaS-ready pricing tiers.

> **Tagline**: Find Your Perfect Prompt — for Anything.

## Features

- **Prompt Library** – Search and filter 20,000+ structured prompts by industry, category, goal, tone, model, and difficulty.
- **AI Prompt Builder** – Generate personalized prompts based on industry, role, goal, and tone using OpenRouter (GPT-4o mini by default). Includes offline fallback.
- **Prompt Analyzer** – Score clarity, structure, and specificity with actionable improvement tips and follow-up prompts.
- **Favorites & Collections** – Save prompts locally, organize them into custom folders, and manage curated playlists for clients or teams.
- **Exports & Sharing** – Copy, export prompts to PDF, and share read-only links powered by encoded URLs.
- **Pricing & Monetization** – Prebuilt plans for Free, Pro, and Team tiers plus white-label licensing messaging.
- **Privacy-first** – No personal data stored; all state is browser-side unless AI APIs are invoked.

## Tech Stack

- **Framework**: Next.js 14 (App Router) + React + TypeScript
- **Styling**: Tailwind CSS v4, custom gradients, Framer Motion animations
- **State**: Context + localStorage persistence
- **AI**: OpenRouter chat completions (fallback generator when key is absent)
- **Utilities**: react-hot-toast notifications, jspdf exports, lucide-react icons
- **Hosting**: Ready for Vercel deploy

## Getting Started

```bash
cd promptverse-ai
npm install
# Populate .env.local (see below)
npm run dev
```

Visit `http://localhost:3000` to explore the dashboard experience.

## Environment Variables

Create `.env.local` in `promptverse-ai/` using `.env.example` as a reference:

```
OPENROUTER_API_KEY=sk-or-...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

If an API key is missing, the builder/analyzer gracefully fall back to on-device heuristics.

## Scripts

- `npm run dev` – start the local dev server
- `npm run lint` – run Next.js/ESLint checks
- `npm run build` – create a production build
- `npm start` – serve the production build locally

## Deployment

Run the project build and deploy via Vercel CLI:

```bash
cd promptverse-ai
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-9f0aedcd
```

Once deployed, verify the production URL: `https://agentic-9f0aedcd.vercel.app`.

## Security & Privacy

- Zero data retention: prompt builder/analyzer only send payloads to OpenRouter when invoked.
- No personal user data stored; favorites/collections live in client-side storage with instant delete when clearing browser data.
- Share links encode prompt payload in the URL, avoiding backend storage.

## Roadmap Ideas

- OAuth or passwordless auth (Firebase Auth) with synced cloud storage
- Team analytics dashboard with usage insights
- Notion/Slack/Zapier integrations for automated prompt syncing
- Custom brand voice packs + API access per workspace

Happy prompting! 🚀
