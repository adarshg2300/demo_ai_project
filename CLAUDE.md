# CLAUDE.md

This file provides guidance to Claude Code (and other AI coding assistants) when working with code in this repository.

## Project Overview

Single-page **static** personal profile website for **Adarsh Gupta — Software Engineer & Android Developer**, built with **Next.js 14 (App Router)**, **React 18**, and **TypeScript**, configured for 100% static HTML export (`output: "export"`).

## Tech Stack & Hard Constraints

- **Framework**: Next.js 14 App Router (`next.config.mjs` sets `output: "export"` and `images: { unoptimized: true }`).
- **Language**: TypeScript with `"strict": true` (`tsconfig.json`, path alias `@/*` -> `./src/*`).
- **Styling**: Custom CSS with design tokens in `src/app/globals.css` (dark developer theme: `--bg: #070b14`, `--android: #3ddc84`, `--cyan: #38bdf8`). No external CSS framework is installed.
- **Icons**: Inline SVG React components in `src/components/Icons.tsx`. Do not add heavy icon packages unless necessary.
- **Fonts**: System sans/mono stacks in `src/app/globals.css` so builds succeed reliably even offline.
- **Static Export Rule (CRITICAL)**: Because `output: "export"` is enabled, **do not** introduce server-only Next.js features that break static export:
  - No Route Handlers / API routes (`/app/api/*`)
  - No dynamic server functions (`cookies()`, `headers()`, `export const dynamic = "force-dynamic"`)
  - No runtime `next/image` optimization
  - Keep `src/app/page.tsx` explicitly static (`export const dynamic = "force-static"`).

## Directory Structure

```text
.
├── CLAUDE.md                          # AI assistant & engineering guide
├── next.config.mjs                    # Static export configuration (output: "export")
├── package.json                       # Scripts & dependencies
├── tsconfig.json                      # Strict TypeScript config (@/* alias)
├── .eslintrc.json                     # ESLint config (next/core-web-vitals)
├── .prettierrc                        # Code formatting rules
├── .editorconfig                      # Editor indentation & line-ending rules
├── .vscode/                           # Local VS Code settings (Live Server root -> /out, tasks)
├── public/
│   └── robots.txt                     # Static SEO robots file
├── out/                               # Generated static build output (gitignored)
└── src/
    ├── data/
    │   └── profile.ts                 # Single source of truth for all profile content
    ├── app/
    │   ├── layout.tsx                 # Root HTML shell & SEO/OpenGraph metadata
    │   ├── page.tsx                   # Static one-page profile (Hero, About, Skills, Experience, Projects, Contact)
    │   ├── not-found.tsx              # Custom 404 page (exported to out/404.html)
    │   ├── icon.svg                   # App favicon (AG monogram)
    │   └── globals.css                # Global styles, layout grid, responsive breakpoints
    └── components/
        ├── Navbar.tsx                 # Client component: sticky navbar + mobile menu
        ├── ProjectsSection.tsx        # Client component: category-filtered project grid
        ├── ContactSection.tsx         # Client component: mailto + one-click copy email
        └── Icons.tsx                  # Reusable inline SVG icon components
```

## Common Commands

```bash
npm install           # Install dependencies
npm run dev           # Start Next.js dev server (default port 3000)
npm run dev:local     # Start Next.js dev server on port 3005
npm run typecheck     # Run TypeScript compiler check (tsc --noEmit)
npm run lint          # Run ESLint (next lint)
npm run build         # Build & export static HTML/CSS/JS into ./out
npm run clean         # Remove .next/ and out/ directories
```

### Local Preview Notes

- **VS Code Live Server ("Go Live")**: `.vscode/settings.json` sets `"liveServer.settings.root": "/out"` so clicking **Go Live** serves `out/index.html` with working `/_next/static/*` asset paths. Always run `npm run build` after code changes to refresh `out/`.
- **Hot Reload Development**: Use `npm run dev:local` (`http://localhost:3005`) while actively editing.

## Editing & Coding Conventions

1. **Content Changes**: Edit `src/data/profile.ts` for any updates to name, role, bio, stats, skills, experience timeline, projects, email, or social URLs. Avoid hardcoding profile text inside components.
2. **Client vs. Server Components**: Keep `page.tsx`, `layout.tsx`, `not-found.tsx`, and `Icons.tsx` as Server Components. Only use `"use client"` for components requiring browser state or APIs (`Navbar.tsx`, `ProjectsSection.tsx`, `ContactSection.tsx`).
3. **Accessibility & Security**:
   - External links (`target="_blank"`) must include `rel="noopener noreferrer"`.
   - Interactive controls must include clear `aria-label`, `aria-expanded`, or `role="tab"` / `aria-selected` attributes.
   - Decorative SVGs must keep `aria-hidden="true"`.
4. **Responsive Layout**: Maintain support for desktop, tablet (`<= 960px`), and mobile (`<= 768px`) breakpoints in `src/app/globals.css`.

## Git Workflow

- **Default Working Branch**: `dev` (`origin/dev`).
- **Branch Protection Rule**: **Never push directly to `main`** unless the user explicitly asks to push or merge to `main`.
- **Ignored Artifacts**: Never commit `node_modules/`, `.next/`, `out/`, `next-env.d.ts`, or `.env*.local`.

## Verification Checklist

Before completing any code change, run:

1. `npm run typecheck` — must exit with `0` errors.
2. `npm run lint` — must pass with `0` errors/warnings.
3. `npm run build` — must cleanly export static pages into `out/index.html` and `out/404.html`.
