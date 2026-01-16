# Tasks: this-is-the-gwei

## Relevant Files

- `package.json` - Project dependencies and scripts
- `astro.config.mjs` - Astro configuration (if using Astro)
- `src/layouts/Layout.astro` - Base layout with navigation and footer
- `src/pages/index.astro` - Main single-page application
- `src/components/Navigation.astro` - Fixed header navigation component
- `src/components/Hero.astro` - Hero section component
- `src/components/NewsSection.astro` - News section component
- `src/components/ToolsSection.astro` - Tools section with card grid
- `src/components/PublicGoodsSection.astro` - Public goods guide and directory
- `src/components/ShowcaseSection.astro` - Community showcase section
- `src/components/Footer.astro` - Footer with GitHub link
- `src/components/Card.astro` - Reusable card component for tools/projects/platforms
- `src/data/news.json` - News items data
- `src/data/tools.json` - Developer tools data
- `src/data/platforms.json` - Public goods platforms data
- `src/data/projects.json` - Community projects data
- `src/styles/global.css` - Global styles and CSS variables
- `public/` - Static assets (favicon, images)
- `README.md` - Repository documentation with contribution guidelines
- `CONTRIBUTING.md` - Detailed contribution guide
- `vercel.json` - Vercel deployment configuration (if needed)

### Notes

- This project uses Astro as the static site generator for simplicity and performance
- Data files are JSON for easy community contributions via PR
- All components should be accessible and responsive
- Run `npm run dev` to start the development server
- Run `npm run build` to create a production build

## Instructions for Completing Tasks

**IMPORTANT:** As you complete each task, you must check it off in this markdown file by changing `- [ ]` to `- [x]`. This helps track progress and ensures you don't skip any steps.

Example:
- `- [ ] 1.1 Read file` → `- [x] 1.1 Read file` (after completing)

Update the file after completing each sub-task, not just after completing an entire parent task.

## Tasks

- [x] 0.0 Initialize git repository
  - [x] 0.1 Initialize a new git repository (`git init`)
  - [ ] 0.2 Create initial commit with project files

- [x] 1.0 Set up project with static site generator and base configuration
  - [x] 1.1 Initialize a new Astro project (`npm create astro@latest`)
  - [x] 1.2 Configure `astro.config.mjs` with site metadata and build settings
  - [x] 1.3 Set up global CSS file with CSS variables for colors, typography, and spacing
  - [x] 1.4 Choose and configure fonts (import via Google Fonts or local files)
  - [x] 1.5 Add favicon and any required static assets to `public/` folder
  - [x] 1.6 Create base `Layout.astro` component with HTML structure, meta tags, and font imports

- [x] 2.0 Build site layout, navigation, and hero section
  - [x] 2.1 Create `Navigation.astro` component with fixed header and anchor links to all sections (News, Tools, Public Goods, Showcase)
  - [x] 2.2 Implement mobile-responsive hamburger menu for navigation
  - [x] 2.3 Add smooth scrolling behavior for anchor navigation
  - [x] 2.4 Create `Hero.astro` component with tagline explaining the portal's purpose
  - [x] 2.5 Create `Footer.astro` component with link to GitHub repository
  - [x] 2.6 Integrate Navigation, Hero, and Footer into the main `index.astro` page

- [x] 3.0 Build News section
  - [x] 3.1 Create `src/data/news.json` with initial seed data (3-5 news items)
  - [x] 3.2 Create `NewsSection.astro` component that reads from `news.json`
  - [x] 3.3 Display news items in reverse chronological order (newest first)
  - [x] 3.4 Ensure each news item links to the original external source
  - [x] 3.5 Style the news section with appropriate typography and spacing
  - [x] 3.6 Add the News section to `index.astro`

- [x] 4.0 Build Tools section with card grid layout
  - [x] 4.1 Create `src/data/tools.json` with initial seed data (5-10 tools, including x402)
  - [x] 4.2 Create reusable `Card.astro` component for displaying tool/project/platform entries
  - [x] 4.3 Create `ToolsSection.astro` component that reads from `tools.json`
  - [x] 4.4 Display tools in a responsive grid/card layout
  - [x] 4.5 Show category tags if present on tool entries
  - [x] 4.6 Ensure each tool card links to the official website/repository
  - [x] 4.7 Add the Tools section to `index.astro`

- [x] 5.0 Build Public Goods section with guide content and platform directory
  - [x] 5.1 Write introductory content explaining what public goods are and why they matter
  - [x] 5.2 Write guide content on how to contribute (core protocol development, funding rounds, etc.)
  - [x] 5.3 Create `src/data/platforms.json` with initial seed data (Gitcoin, Giveth, Octant, Protocol Guild)
  - [x] 5.4 Create `PublicGoodsSection.astro` component with guide content and platform directory
  - [x] 5.5 Reuse `Card.astro` component for platform entries
  - [x] 5.6 Style the section with clear visual hierarchy between guide and directory
  - [x] 5.7 Add the Public Goods section to `index.astro`

- [x] 6.0 Build Community Showcase section
  - [x] 6.1 Create `src/data/projects.json` with initial seed data (3-5 example community projects)
  - [x] 6.2 Create `ShowcaseSection.astro` component that reads from `projects.json`
  - [x] 6.3 Display projects in a responsive grid using `Card.astro` component
  - [x] 6.4 Show category tags if present on project entries
  - [x] 6.5 Ensure each project card links to the project's website/repository
  - [x] 6.6 Add the Showcase section to `index.astro`

- [x] 7.0 Add contribution workflow and documentation
  - [x] 7.1 Add a "Contribute" section to the site explaining how to submit content via GitHub PR
  - [x] 7.2 Write `README.md` with project overview and quick start instructions
  - [x] 7.3 Write `CONTRIBUTING.md` with detailed contribution guidelines
  - [x] 7.4 Document the JSON schema for each data file (news, tools, platforms, projects)
  - [x] 7.5 Ensure footer links to GitHub repository

- [ ] 8.0 Configure Vercel deployment and final testing
  - [ ] 8.1 Create Vercel project and link to GitHub repository
  - [ ] 8.2 Configure build settings (build command: `npm run build`, output directory: `dist`)
  - [ ] 8.3 Set up automatic deployments on push to main branch
  - [ ] 8.4 Test all navigation links and anchor scrolling
  - [ ] 8.5 Test all external links (news, tools, platforms, projects)
  - [ ] 8.6 Test responsive design on mobile, tablet, and desktop
  - [ ] 8.7 Run Lighthouse audit and address any accessibility issues (target: 90+ score)
  - [ ] 8.8 Verify production deployment is working correctly
