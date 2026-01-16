# this-is-the-gwei

A curated community portal for the Ethereum ecosystem. Discover tools, news, public goods funding opportunities, and community projects—all in one place.

## About

**this-is-the-gwei** is an open-source, community-driven website that serves as a central hub for the Ethereum community. It embraces Ethereum's values of decentralization, open-source development, and public goods by allowing anyone to contribute content through GitHub pull requests.

## Sections

- **News** — Curated updates from across the Ethereum ecosystem
- **Tools** — Essential developer tools and libraries for building on Ethereum
- **Public Goods** — Learn how to contribute and discover funding platforms
- **Showcase** — Community projects and resources

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Contributing

We welcome contributions from the community! You can add:

- Developer tools to the Tools section
- Public goods platforms to the Public Goods section
- Community projects to the Showcase section
- News items (maintainers only)

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed instructions.

### Quick Contribution

1. Fork this repository
2. Edit the relevant JSON file in `src/data/`:
   - `tools.json` for developer tools
   - `platforms.json` for public goods platforms
   - `projects.json` for community projects
3. Submit a pull request

## Data Schema

### Tools (`src/data/tools.json`)

```json
{
  "name": "Tool Name",
  "url": "https://example.com",
  "description": "Brief description of what the tool does",
  "category": "Development"
}
```

### Platforms (`src/data/platforms.json`)

```json
{
  "name": "Platform Name",
  "url": "https://example.com",
  "description": "Brief description of the funding platform"
}
```

### Projects (`src/data/projects.json`)

```json
{
  "name": "Project Name",
  "url": "https://example.com",
  "description": "Brief description of the project",
  "category": "Analytics"
}
```

## Tech Stack

- [Astro](https://astro.build) — Static site generator
- Vanilla CSS with CSS custom properties
- JSON data files for easy community contributions
- Deployed on [Vercel](https://vercel.com)

## License

MIT License. See [LICENSE](LICENSE) for details.

---

Built with ♥ for the Ethereum community.
