# Adarsh Gupta — Software Engineer & Android Developer Profile

A fast, responsive, single-page static user profile website built with **Next.js 14 (App Router)**, **React 18**, and **TypeScript**, configured for full **static HTML export** (`output: "export"`).

## Features

- **100% Static Next.js Export**: Builds into a standalone `out/` folder ready for GitHub Pages, Vercel, Netlify, or VS Code Live Server.
- **Software Engineer & Android Profile**: Tailored sections for Hero + Kotlin profile card, About & Engineering Focus, Tech Stack, Experience Timeline, Filterable Projects, Contact, and custom 404 page.
- **Single-File Customization**: Edit all personal details, social links, skills, experience, and projects from `src/data/profile.ts`.
- **AI & Developer Ready**: Includes `CLAUDE.md`, ESLint (`next/core-web-vitals`), Prettier, EditorConfig, strict TypeScript checking, and VS Code workspace configuration.

## Project Structure

```text
├── CLAUDE.md                # AI coding assistant & engineering guide
├── next.config.mjs          # Next.js static export configuration
├── package.json             # Scripts and dependencies
├── public/robots.txt        # SEO robots file
├── src/
│   ├── data/profile.ts      # Centralized profile data (edit here)
│   ├── app/                 # App Router layout, static page, 404, favicon, CSS
│   └── components/          # Navbar, ProjectsSection, ContactSection, SVG Icons
└── .vscode/                 # VS Code tasks, extensions, and Live Server (/out)
```

## Scripts

```bash
npm install           # Install dependencies
npm run dev           # Run Next.js dev server (port 3000)
npm run dev:local     # Run Next.js dev server (port 3005)
npm run typecheck     # Run TypeScript check (tsc --noEmit)
npm run lint          # Run ESLint check
npm run build         # Export static site into ./out
npm run preview       # Serve static ./out locally
npm run clean         # Clean .next/ and out/
```

## VS Code Go Live

`.vscode/settings.json` sets `"liveServer.settings.root": "/out"` so clicking **Go Live** serves `out/index.html` with all static CSS and JS paths working. Run `npm run build` to refresh `out/` after making edits, or use `npm run dev:local` for instant hot reload.
