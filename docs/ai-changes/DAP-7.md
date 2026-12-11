# DAP-7: Create new Project Details page on clicking "View Project" button

- **Feature Branch:** `ai/DAP-7-create-new-project-details-page-` → **Target Branch:** `dev`
- **Protected Master Branch:** `master`
- **Generated At:** 2026-12-11T11:04:02.256Z
- **AI Engine:** Fallback (Anthropic API error (404): {"type":"error","error":{"type":"not_found_error","message":"model: claude-3-5-sonnet-latest was not found. It wa)

## Description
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
- AC1: GIVEN Repository adarshg2300/demo_ai_project is on dev, WHEN changes for DAP-7 are executed, THEN Create new Project Details page on clicking "View Project" button

## Implementation Outline
1. Implement Create new Project Details page on clicking "View Project" button targeting dev branch.

## Candidate Files Identified
- `src/components/ProjectsSection.tsx`
- `src/components/ContactSection.tsx`
