# DAP-6: Create new Project Details page on clicking "View Project" button

- **Feature Branch:** `ai/DAP-6-create-new-project-details-page-` → **Target Branch:** `dev`
- **Protected Master Branch:** `master`
- **Generated At:** 2026-12-11T11:00:33.835Z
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
- AC1: GIVEN The user is viewing the Projects section on the homepage, WHEN The user looks at any project card, THEN A 'View Project' button is clearly visible alongside existing source/preview links
- AC2: GIVEN The user clicks the 'View Project' button on a specific project card, WHEN The navigation occurs, THEN A dedicated Project Details page opens showing full project details including title, subtitle, category, metrics, overview, problem statement, features, tech stack, architecture summary, challenges/solutions, and live/source links
- AC3: GIVEN The user is on the Project Details page, WHEN The user clicks the 'Back to Projects' button, THEN The user returns smoothly to the portfolio homepage / projects section
- AC4: GIVEN The portfolio codebase is built for static export, WHEN Running 'npm run build' and 'npx tsc --noEmit', THEN The build succeeds cleanly with static generation for all project detail routes and no TypeScript or lint errors

## Implementation Outline
1. 1. Update src/data/profile.ts to define expanded project interfaces (overview, problem statement, features, techStack details, architecture, challenges/solutions, metrics) and populate complete details for all existing projects.
2. 2. Create the dynamic route directory and file src/app/projects/[id]/page.tsx implementing generateStaticParams() for Next.js static export compatibility, render the full project details in the site's dark theme, and include a 'Back to Projects' navigation button.
3. 3. Update src/components/ProjectsSection.tsx to add a 'View Project' button / link on each project card pointing to /projects/[id].
4. 4. Test the implementation using 'npx tsc --noEmit', 'npm run lint', and 'npm run build' to verify static export and type safety.

## Candidate Files Identified
- `src/components/ProjectsSection.tsx`
- `src/data/profile.ts`
- `src/app/page.tsx`
- `src/components/ContactSection.tsx`
