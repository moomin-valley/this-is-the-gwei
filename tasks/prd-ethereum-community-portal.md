# Product Requirements Document: this-is-the-gwei

## 1. Introduction/Overview

### Problem Statement

Valuable knowledge about the Ethereum ecosystem is fragmented and ephemeral. Important links, tools, and insights shared in high-velocity environments like Telegram, Discord, and Twitter disappear within hours. Newcomers struggle to find reliable resources, developers waste time searching for tools, and community projects lack visibility.

### Solution

**this-is-the-gwei** is a curated, evergreen website that serves as a central hub for the Ethereum community. It brings together news, developer tools, public goods funding resources, and community-built projects in one accessible location. The site embraces Ethereum's open-source ethos by allowing anyone to contribute content through GitHub pull requests.

### Target Audience

- **Developers** looking for tools and resources to build on Ethereum
- **Newcomers** who want to learn about Ethereum and get involved
- **Contributors** interested in supporting public goods and ecosystem development
- **Builders** who want to showcase their projects to the community

---

## 2. Goals

1. **Centralize Resources**: Provide a single, reliable source for curated Ethereum ecosystem resources
2. **Lower Barriers**: Make it easy for newcomers to discover how to contribute to Ethereum
3. **Enable Community Contributions**: Allow the community to grow the platform through GitHub pull requests
4. **Increase Visibility**: Give community projects and public goods platforms greater exposure
5. **Preserve Knowledge**: Create an evergreen "library" where valuable information persists

---

## 3. User Stories

### Developer
> As a developer, I want to quickly find useful tools for building on Ethereum so that I can start building without extensive research.

### Newcomer
> As someone new to Ethereum, I want to understand how I can contribute to the ecosystem so that I can participate meaningfully beyond just holding ETH.

### Project Builder
> As a community builder, I want to submit my project to the showcase so that it gains visibility within the Ethereum community.

### Ecosystem Supporter
> As someone who wants to support Ethereum public goods, I want to find active funding rounds and platforms so that I can donate or apply for grants.

### Content Curator
> As a community member, I want to suggest new tools or resources via a pull request so that I can help improve the portal for everyone.

---

## 4. Functional Requirements

### 4.1 Site Structure

The website is a single-page application with anchor navigation to four main sections.

| Req # | Requirement |
|-------|-------------|
| 4.1.1 | The site must have a fixed navigation header with links to each section |
| 4.1.2 | The site must support smooth scrolling to section anchors |
| 4.1.3 | The site must be fully responsive and work on mobile devices |
| 4.1.4 | The site must include a hero section explaining the portal's purpose |

### 4.2 News Section

A curated collection of links to Ethereum-related news and updates.

| Req # | Requirement |
|-------|-------------|
| 4.2.1 | News items must be displayed in reverse chronological order (newest first) |
| 4.2.2 | Each news item must link to the original external source |

### 4.3 Tools Section

A directory of developer tools useful for building in the Ethereum ecosystem.

| Req # | Requirement |
|-------|-------------|
| 4.3.1 | The system must display a list of tools, each containing: name, URL, and short description |
| 4.3.2 | Tools may optionally include a category tag (e.g., "SDK", "Testing", "Infrastructure") |
| 4.3.3 | Each tool entry must link to its official website or repository |
| 4.3.4 | Tool data must be stored in a structured data file that community members can update via PR |
| 4.3.5 | The tools section should display tools in a grid or card layout for easy scanning |

### 4.4 Public Goods Section

A guide to contributing to Ethereum plus a directory of funding platforms.

| Req # | Requirement |
|-------|-------------|
| 4.4.1 | The section must include introductory content explaining what public goods are and why they matter |
| 4.4.2 | The section must provide a guide on how to contribute (core protocol development, funding rounds, etc.) |
| 4.4.3 | The system must display a directory of public goods platforms (e.g., Gitcoin, Giveth, Octant, Protocol Guild) |
| 4.4.4 | Each platform entry must include: name, URL, and a short description of what it does |
| 4.4.5 | Platform data must be stored in a structured data file that community members can update via PR |

### 4.5 Community Showcase Section

A directory of websites and projects built by the community.

| Req # | Requirement |
|-------|-------------|
| 4.5.1 | The system must display a list of community projects, each containing: name, URL, and short description |
| 4.5.2 | Projects may optionally include a category or tag (e.g., "DeFi", "NFT", "Infrastructure") |
| 4.5.3 | Each project entry must link to the project's website or repository |
| 4.5.4 | Project data must be stored in a structured data file that community members can submit via PR |
| 4.5.5 | The showcase should be open to any Ethereum-related project |

### 4.6 Contribution Workflow

| Req # | Requirement |
|-------|-------------|
| 4.6.1 | The site must include a "Contribute" section or link explaining how to submit content via GitHub PR |
| 4.6.2 | The repository README must include contribution guidelines |
| 4.6.3 | Data files must use a simple, documented format (JSON or Markdown frontmatter) that non-developers can understand |
| 4.6.4 | The site footer must link to the GitHub repository |

---

## 5. Non-Goals (Out of Scope)

The following are explicitly **not** part of this initial release:

- **Live Telegram Integration**: Real-time feed from "The Ticker is ETH" Telegram channel (future consideration)
- **Korean Localization**: Multi-language support (future consideration)
- **User Accounts**: No login, registration, or user profiles
- **Comments or Discussions**: No social features or comment sections
- **Search Functionality**: Simple enough to browse without search for MVP
- **CMS or Admin Panel**: Content is managed directly through Git/GitHub
- **Analytics Dashboard**: Basic analytics can be added via external tools if needed

---

## 6. Design Considerations

### Visual Style

- **Aesthetic**: Minimal and clean with subtle playfulness—welcoming, not overwhelming
- **Color Palette**: Should reflect Ethereum's brand identity while maintaining its own character
- **Typography**: Clear, readable fonts; consider a distinctive display font for headings

### Layout

- **Single Page**: All sections on one page with anchor navigation
- **Hero Section**: Brief introduction with tagline explaining the portal's purpose
- **Section Headers**: Clear visual separation between sections
- **Cards/Grid**: Use card layouts for tools, projects, and platforms for easy scanning

### Responsive Design

- Mobile-first approach
- Navigation collapses to hamburger menu on mobile
- Cards stack vertically on smaller screens

### Accessibility

- Semantic HTML structure
- Sufficient color contrast ratios
- Keyboard navigable
- Alt text for any images

---

## 7. Technical Considerations

### Recommended Stack

A static site generator is recommended for simplicity, maintainability, and ease of community contributions:

- **Option A**: Astro (modern, fast, flexible)
- **Option B**: 11ty/Eleventy (simple, established)
- **Option C**: Next.js with static export (if future dynamic features are anticipated)
- **Option D**: Plain HTML/CSS/JS (simplest possible approach)

### Content Storage

- News, tools, platforms, and projects should be stored in JSON or Markdown files
- Each content type should have its own data file (e.g., `data/news.json`, `data/tools.json`)
- Schema should be documented for contributors

### Hosting

- GitHub Pages, Vercel, Netlify, or similar static hosting
- Automatic deployments on merge to main branch

### Dependencies

- Minimal external dependencies to ensure long-term maintainability
- No backend or database required
- No authentication services needed

---

## 8. Success Metrics

| Metric | Target | How to Measure |
|--------|--------|----------------|
| Community Contributions | 10+ PRs in first 3 months | GitHub PR count |
| Content Diversity | 20+ tools, 10+ projects listed | Count entries in data files |
| Site Traffic | Growing month-over-month | Analytics (if implemented) |
| Time to First Contribution | < 10 minutes for simple additions | User feedback |
| Accessibility Score | 90+ on Lighthouse | Lighthouse audit |

---

## 9. Open Questions

1. **Branding**: What should the portal be called? (e.g., "Ethereum Community Portal", "ETH Hub", "The Ethereum Library")
2. **Domain**: Will there be a custom domain, or will it be hosted on a subdomain/GitHub Pages URL?
3. **Initial Content**: Who will seed the initial content for each section?
4. **Moderation**: What is the review process for community-submitted PRs? Who approves them?
5. **Design Assets**: Are there existing brand guidelines or design assets to work with?
6. **Future Roadmap**: After MVP, what features are highest priority? (Telegram feed, search, localization?)

---

## Appendix: Example Data Structures

### News Item

```json
{
  "title": "Ethereum Pectra Upgrade Scheduled for Q2 2026",
  "source": "Ethereum Foundation Blog",
  "url": "https://blog.ethereum.org/example",
  "date": "2026-01-15"
}
```

### Tool Entry

```json
{
  "name": "x402",
  "url": "https://github.com/base-org/x402",
  "description": "Monetize API endpoints with native crypto payments",
  "category": "Payments"
}
```

### Public Goods Platform

```json
{
  "name": "Gitcoin",
  "url": "https://gitcoin.co",
  "description": "Decentralized funding platform using quadratic funding for open source projects"
}
```

### Community Project

```json
{
  "name": "Example DApp",
  "url": "https://example-dapp.eth.limo",
  "description": "A decentralized application for community governance",
  "category": "DAO"
}
```
