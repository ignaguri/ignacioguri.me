# CLAUDE.md

## Purpose

Personal portfolio and resume site for Ignacio Gurí (ignacioguri.me). Shows experience, published apps, GitHub projects and a playground of small experiments.

## Tech Stack

- **Framework:** Next.js 16 (App Router, `cacheComponents`) with React 19 and TypeScript
- **Styling:** Tailwind CSS v4 with PostCSS, dark mode via `dark` class + localStorage
- **GitHub integration:** Octokit fetches projects (`"use cache"`, 7-day life, tag `github-projects`)
- **Analytics:** @vercel/analytics
- **Lint/format:** oxlint + oxfmt; tests with Vitest
- **Deployment:** Vercel
- **Node version:** 26 (.nvmrc, `engines.node`, Volta pin)

## Project Structure

```
app/
  layout.tsx            # Root layout: fonts, theme init, JSON-LD, ThemeToggle, Footer, WebMCP tools
  page.tsx              # Home: Hero, Experience, Apps, Projects (Suspense)
  playground/           # Playground index, /[slug] iframe embeds, /webmcp page
  secret/page.tsx       # Easter egg: client IP/UA info
  llms.txt/route.ts     # /llms.txt built from lib/data
  api/projects          # Projects JSON
  api/revalidate        # POST with bearer secret, revalidates github-projects
  api/hello             # Toy route
  sitemap.ts, robots.ts, opengraph-image.tsx
proxy.ts                # Real 404s for unknown /playground/:slug
components/             # Avatar, BentoGrid, BentoTile, Breadcrumb, EmbedFrame, SkipLink, ThemeToggle, WebMcp*, Icons
sections/               # Hero, Experience, Apps, Projects, Footer
lib/data/               # Hand-written content: profile, experience, apps, projects, playground
lib/                    # github.ts, projects.ts, playground.ts, jsonLd.ts, llmsTxt.ts, webmcp.ts, theme.ts, stringUtils.ts, types.ts
styles/global.css       # Tailwind imports, theme tokens
public/                 # Photo, logos, app icons
```

Path aliases configured in tsconfig: `@components/*`, `@lib/*`, `@sections/*`, `@styles/*`.

## Key Patterns

- Server Components by default; `"use client"` only for EmbedFrame, ThemeToggle, WebMcpStatus, WebMcpTools and error.tsx
- Content lives in `lib/data/*`; projects merge GitHub repos (portfolio topic) with overrides and private entries
- The layout already renders `<main id="main">`; pages must not add another `<main>`
- Request-time APIs (`headers()`) need a Suspense boundary under `cacheComponents`
- Sitemap playground entries come from `getRoutableSlugs`, so new playground pages are picked up automatically
- Dark mode: inline script in layout prevents flash, theme persisted in localStorage

## Environment Variables

- `GITHUB_API_TOKEN`: GitHub API access
- `REVALIDATION_SECRET`: bearer token for `/api/revalidate`
- `WEBMCP_ORIGIN_TRIAL_TOKEN`: Chrome origin trial token for WebMCP

## Scripts

```
npm run dev        # Dev server
npm run build      # Production build
npm start          # Production server
npm run lint       # oxlint
npm run lint:fix   # oxlint autofix
npm run fmt        # oxfmt
npm run type-check # tsc
npm test           # Run tests
npm run test:watch # Run tests in watch mode
```
