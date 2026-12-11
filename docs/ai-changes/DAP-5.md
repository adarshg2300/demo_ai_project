# DAP-5: Create new Project Details page on clicking "View Project" button

- **Feature Branch:** `ai/DAP-5-create-new-project-details-page-` → **Target Branch:** `dev`
- **Protected Master Branch:** `master`
- **Generated At:** 2026-12-11T09:54:47.854Z
- **AI Engine:** Fallback (Gemini API error (503): {
  "error": {
    "code": 503,
    "message": "This model is currently experiencing high demand. Spikes in demand a)

## Description
*Description:*

Currently, the Projects section cards only show a short summary with Source Code and Preview links — there is no "View Project" button or dedicated Project Details page in the codebase yet. Please implement the new screen and navigation in code.

Requirements:

# Add a "View Project" button on every project card in the Projects section.
# When a user clicks the "View Project" button on any project card, open a new dedicated Project Details page/screen for that specific project.
# On the new Project Details page, show complete details for the selected project in the same dark theme as the rest of the site:
#* Project title, subtitle, category, and key metrics
#* Detailed overview and problem statement
#* Key features and highlights
#* Tech stack used
#* Architecture summary and challenges/solutions
#* Links to Source Code and Live Preview (if available)
#* A "Back to Projects" button to return smoothly to the Projects section

Acceptance Criteria:

* New Project Details screen is created in code and opens when clicking "View Project" on any project card.
* Every project displays full, accurate details without any placeholder text.
* Existing category filters (All, Android, Architecture, Tools), Source Code, and Preview links continue working as expected.
* The page is responsive on desktop and mobile and builds cleanly with no errors.

## Acceptance Criteria
- AC1: GIVEN The user is viewing the Projects section on the portfolio homepage, WHEN The user looks at any project card, THEN A 'View Project' button is displayed on the card.
- AC2: GIVEN The user clicks the 'View Project' button on a specific project card, WHEN The navigation triggers, THEN A dedicated Project Details page opens showing full project title, subtitle, category, metrics, overview, key features, tech stack, architecture summary, challenges, and links.
- AC3: GIVEN The user is on the Project Details page, WHEN The user clicks the 'Back to Projects' button, THEN The user returns smoothly to the projects view.
- AC4: GIVEN Static export is configured in Next.js, WHEN The project is built using npm run build, THEN The build succeeds cleanly with static generation supporting the dynamic routes or client-side routing model.

## Implementation Outline
1. 1. Update src/data/profile.ts to include detailed project attributes (detailed overview, problem statement, key features, tech stack, architecture summary, challenges, metrics) for all existing projects.
2. 2. Create the project details page (e.g., src/app/projects/[id]/page.tsx using generateStaticParams for static export compatibility) or a modal/sub-view if dynamic routing with static export requires generateStaticParams.
3. 3. Update src/components/ProjectsSection.tsx to render the 'View Project' button on project cards and link/navigate to the corresponding project details page.
4. 4. Ensure responsive styling in dark theme, incorporating a 'Back to Projects' button.
5. 5. Verify with TypeScript compilation, linting, and production build.

## Candidate Files Identified
- `src/components/ProjectsSection.tsx`
- `src/data/profile.ts`
- `src/app/page.tsx`
- `src/components/ContactSection.tsx`
