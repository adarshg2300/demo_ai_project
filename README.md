# Adarsh Gupta — Software Engineer & Android Developer Profile

A fast, responsive, single-page static user profile website built with **Next.js (App Router)** and configured for full **static HTML export** (`output: "export"`).

## Features

- **100% Static Next.js Export**: Builds into a standalone `out/` folder ready for GitHub Pages, Vercel, Netlify, or any static host.
- **Software Engineer & Android Profile**: Tailored sections for Hero + Kotlin profile card, About & Engineering Focus, Tech Stack, Experience Timeline, Filterable Projects, and Contact.
- **Easy Customization**: Update all personal details, social links, skills, experience, and projects from a single file: `src/data/profile.ts`.
- **Interactive UI**: Category-based project filtering, sticky responsive navbar with mobile menu, and one-click copy email.

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Build the static site (generates `out/`):

   ```bash
   npm run build
   ```

4. Preview the static build locally:

   ```bash
   npx serve out
   ```
