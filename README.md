<div align="center">

<a href="#discovery-4-server-playback-ai--auth">
  <img src="./assets/readme/hero.png" width="100%" alt="WatchEX — Cinematic streaming platform hero banner showing live TMDB discovery and unsandboxed 4-source video player UI" />
</a>

<br />

<img src="./assets/readme/typing-tagline.gif" width="88%" alt="4 Unsandboxed Players | TMDB v3 | RiyanBot Gemini | Supabase + Turnstile" />

<br />
<br />

<img src="./assets/readme/badges.svg" width="82%" alt="Next.js 14.2, React 18, Supabase 10 Tables, Three.js WebGL, and Gemini RiyanBot badges" />

<br />

**[Showcase](#discovery-4-server-playback-ai--auth)** · **[Architecture](#app-router-mesh-edge-auth--pseo-flow)** · **[Footprint](#routes-schema-domains--verified-stack)** · **[Player Fix](#unsandboxed-multi-source-playback--build-gate)** · **[Quick Start](#local-setup-environment--deployment)**

</div>

<img src="./assets/readme/wave-divider.gif" width="100%" alt="WatchEX cinematic teal spectrum divider" />

**WatchEX** is a full-stack **Next.js 14 App Router** cinema streaming and discovery platform backed by **TMDB v3**, **Supabase Auth & PostgreSQL**, **Gemini Flash** (`RiyanBot`), **Cloudflare Turnstile**, and an interactive motion layer built with **Three.js WebGL shaders**, **GSAP**, **Lenis**, and **Framer Motion**. Movie and TV watch pages stream across **4 selectable embed servers** without restrictive iframe sandboxing.

<br />

<p align="center">
  <img src="./assets/readme/bento-capabilities.svg" width="100%" alt="WatchEX core capabilities: 4 unsandboxed players, TMDB discovery, RiyanBot AI, ISR programmatic SEO, Supabase RLS schema, and WebGL/GSAP motion" />
</p>

---

<a id="discovery-4-server-playback-ai--auth"></a>
<p align="center">
  <img src="./assets/readme/section-01.svg" width="100%" alt="01 · Interactive Showcase — Discovery, 4-Server Playback, AI & Auth" />
</p>

<p align="center">
  <img src="./assets/readme/showcase-wall.png" width="100%" alt="Live WatchEX screenshots capturing Home carousels, Discover 13-genre filter, Movie 4-server player, TV Season/Episode player, RiyanBot Gemini chat, and Turnstile login" />
</p>

| Surface | Route | Highlights Implemented in Codebase |
| :--- | :--- | :--- |
| **Hero & Carousels** | [`/`](./src/app/page.tsx) | Dynamic trending showcase (`HeroBanner`), YouTube trailer modal (`TrailerModal`), pause/resume focus controls, trending & top-rated shelves |
| **Discovery & Search** | [`/discover`](./src/app/discover/page.tsx) | 13 curated TMDB genres (`Action` through `Family`), Movie/TV toggle, keyboard shortcut search (`/` / `⌘K` `GlobalSearch`) |
| **Movie & TV Players** | [`/movie/[id]`](./src/app/movie/%5Bid%5D/page.tsx) · [`/tv/[id]`](./src/app/tv/%5Bid%5D/page.tsx) | Unsandboxed 4-source switcher (`Player.tsx`), Radix season/episode pickers, end-time estimator, cast carousel, ratings & nested comments |
| **RiyanBot AI Concierge** | [`/api/chat`](./src/app/api/chat/route.ts) | Floating `WatchBot` popover powered by Gemini Flash with multi-turn cinema history and markdown output |
| **Auth & User State** | [`/login`](./src/app/(auth)/login/page.tsx) · [`/dashboard`](./src/app/dashboard/page.tsx) | Supabase email/Google OAuth guarded by Cloudflare Turnstile (`@marsidev/react-turnstile`), `/history`, and `/watchlists` |
| **Programmatic SEO** | [`/movies-like/[slug]`](./src/app/movies-like/%5Bslug%5D/page.tsx) | Daily ISR long-tail article routes (`/[type]/[id]/[articleSlug]`), `MovieSchema` / `FaqSchema` / `BreadcrumbSchema` JSON-LD, dynamic [`/sitemap.xml`](./src/app/sitemap.ts) |

---

<a id="app-router-mesh-edge-auth--pseo-flow"></a>
<p align="center">
  <img src="./assets/readme/section-02.svg" width="100%" alt="02 · System Architecture — App Router Mesh, Edge Auth & pSEO Flow" />
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/arch-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/arch-light.svg" />
    <img src="./assets/readme/arch-dark.svg" width="100%" alt="WatchEX three-tier architecture linking Browser Cinematic UI, Next.js 14 App Router and Middleware, and external TMDB, Embed, Supabase, and Gemini services" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/playback-pseo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/playback-pseo-light.svg" />
    <img src="./assets/readme/playback-pseo-dark.svg" width="100%" alt="WatchEX playback flow across unsandboxed 4-server streaming, Supabase user state APIs, programmatic SEO ISR pages, and RiyanBot AI suggestions" />
  </picture>
</p>

<details>
<summary>Inspect repository directory structure &amp; route endpoints</summary>

```text
watchex/
├── public/                    # Static brand icon assets
├── src/
│   ├── middleware.ts          # Supabase SSR session refresh middleware
│   ├── app/
│   │   ├── page.tsx           # Dynamic trending hero & curated TMDB shelves
│   │   ├── discover/          # Genre chips, Movie/TV filter & TMDB search
│   │   ├── movie/[id]/        # Movie details, 4-server player & long-tail [articleSlug] ISR pages
│   │   ├── tv/[id]/           # TV details, Season/Episode player & long-tail [articleSlug] pages
│   │   ├── movies-like/[slug]/# "Movies Like" similarity engine & VelocityGrid
│   │   ├── dashboard/         # Authenticated user account profile
│   │   ├── history/           # Resume/watch progress history
│   │   ├── watchlists/        # Planning / watching / completed lists
│   │   ├── (auth)/login/      # Email + Google OAuth with Cloudflare Turnstile
│   │   ├── auth/callback/     # Supabase OAuth PKCE code exchange
│   │   ├── sitemap.ts         # Dynamic XML sitemap (base + movie_cache + generated_articles)
│   │   └── api/               # 10 handlers: articles/next, chat, comments, comments/like,
│   │                          # history, rating, search, stream, turnstile, watchlist
│   ├── components/            # 32 UI & motion primitives (Player, HeroBanner, WatchBot, WebGLShaders, etc.)
│   │   └── seo/               # BreadcrumbSchema, FaqSchema, MovieSchema
│   ├── hooks/                 # useAmbientAtmosphere backdrop color extraction
│   ├── lib/                   # tmdb.ts (server-only), tmdb-utils.ts, site.ts
│   └── utils/supabase/        # SSR/browser/middleware Supabase client helpers
├── supabase/
│   ├── schema.sql             # Core Supabase schema (idempotent trigger cleanup)
│   └── complete_schema.sql    # Full 10-table PostgreSQL schema, triggers, functions & RLS policies
└── vercel.json                # Next.js Vercel framework configuration
```

</details>

---

<a id="routes-schema-domains--verified-stack"></a>
<p align="center">
  <img src="./assets/readme/section-03.svg" width="100%" alt="03 · Codebase Footprint — Routes, Schema Domains & Verified Stack" />
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/metrics-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/metrics-light.svg" />
    <img src="./assets/readme/metrics-dark.svg" width="100%" alt="Charts summarizing WatchEX App Router route counts (10 API handlers, 6 core pages, 5 dynamic/pSEO pages) and 10 Supabase PostgreSQL tables" />
  </picture>
</p>

<br />

<p align="center">
  <img src="./assets/readme/tech-stack.svg" width="100%" alt="Verified WatchEX stack: Next.js 14, React 18, TypeScript, Tailwind CSS, Supabase, Three.js, GSAP, Framer Motion, Gemini AI, Cloudflare Turnstile, Radix UI, Vercel" />
</p>

---

<a id="unsandboxed-multi-source-playback--build-gate"></a>
<p align="center">
  <img src="./assets/readme/section-04.svg" width="100%" alt="04 · Player & Verification — Unsandboxed Multi-Source Playback & Build Gate" />
</p>

Upstream embed providers enforce anti-sandbox detection (`"Sandbox not allowed — Remove sandbox from the iframe to play"`). [`Player.tsx`](./src/components/Player.tsx) omits the `sandbox` attribute across **all 4 stream sources** while enabling `autoplay; fullscreen; encrypted-media; picture-in-picture` and attaching a `beforeunload` navigation guard during playback:

<p align="center">
  <img src="./assets/readme/player-unsandboxed.png" width="94%" alt="Syntax-highlighted Player.tsx excerpt showing 2embed.cc, vidsrc.cc v2, vidsrc.cc v3, and vidking.net SOURCES with an unsandboxed iframe element" />
</p>

### Production Next.js Build Output

<p align="center">
  <img src="./assets/readme/build-demo.gif" width="94%" alt="Terminal recording running npx next build across all 22 WatchEX Next.js App Router static, ISR, dynamic, and API routes" />
</p>

> [!NOTE]
> [`next.config.mjs`](./next.config.mjs) sets `eslint.ignoreDuringBuilds: true` and `typescript.ignoreBuildErrors: true`. Standalone `npx tsc --noEmit` currently flags upstream `gsap/Flip` vs `flip` path-casing differences on Windows, `Lenis.velocity` typings in animation components, and missing `@types/three` declarations in `src/components/WebGLShaders.tsx`; [`Player.tsx`](./src/components/Player.tsx), [`HeroBanner.tsx`](./src/components/HeroBanner.tsx), [`TrailerModal.tsx`](./src/components/TrailerModal.tsx), and Next.js production compilation (`next build`, `22/22` routes) pass cleanly.

---

<a id="local-setup-environment--deployment"></a>
<p align="center">
  <img src="./assets/readme/section-05.svg" width="100%" alt="05 · Quick Start — Local Setup, Environment & Deployment" />
</p>

### Run Locally

```bash
git clone https://github.com/RiyanRajak25/watchex.git
cd watchex
npm install
cp .env.example .env.local
```

Populate `.env.local` (excluded by `.gitignore`) with your credentials, apply [`supabase/complete_schema.sql`](./supabase/complete_schema.sql) in the **Supabase SQL Editor**, and start the dev server:

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Environment Variables ([`.env.example`](./.env.example))

| Key | Purpose | Required For |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project REST/Auth endpoint | Auth, History, Watchlists, Comments, Ratings, pSEO |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public anonymous key | Client & SSR public reads |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side Supabase role key | [`/api/articles/next`](./src/app/api/articles/next/route.ts) administrative reads |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (`https://watchex.cv`) | Auth OAuth redirect, OpenGraph metadata, `/sitemap.xml` |
| `TMDB_ACCESS_TOKEN` / `TMDB_API_KEY` | Server-side TMDB v3 credentials (or `NEXT_PUBLIC_*` fallback) | Home carousels, `/discover`, `/movie/[id]`, `/tv/[id]`, `/api/search` |
| `GEMINI_API_KEY` | Google Generative Language API key | `RiyanBot` cinema assistant ([`/api/chat`](./src/app/api/chat/route.ts)) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile widget & siteverify keys | Human verification on [`/login`](./src/app/(auth)/login/page.tsx) |
| `NEXT_PUBLIC_VIDSRC_BASE_URL` | Optional stream proxy override (default `https://vidsrc.xyz/embed`) | [`/api/stream`](./src/app/api/stream/route.ts) |

### Production Domain & Vercel Authentication

1. Add `watchex.cv` under **Vercel → Settings → Domains** and apply Vercel's DNS records. Do not use masked URL forwarding (which wraps the app inside an external frame and breaks OAuth callbacks, cookies, and deep links).
2. Set `NEXT_PUBLIC_SITE_URL` to `https://watchex.cv` in Vercel production environment variables.
3. Under **Supabase → Authentication → URL Configuration**, set Site URL to `https://watchex.cv` and allow redirect `https://watchex.cv/auth/callback`.
4. Add `watchex.cv` to your Cloudflare Turnstile widget's allowed hostnames.
