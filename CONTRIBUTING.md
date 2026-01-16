# Contributing to this-is-the-gwei

Thank you for your interest in contributing! This project is community-driven, and we welcome additions from everyone.

## What You Can Contribute

### Developer Tools
Add useful tools, libraries, SDKs, or frameworks that help developers build on Ethereum.

**File:** `src/data/tools.json`

```json
{
  "name": "Your Tool Name",
  "url": "https://your-tool-url.com",
  "description": "A brief description (1-2 sentences) of what the tool does",
  "category": "Category"
}
```

**Categories:** Development, Frontend, Library, Contracts, Infrastructure, Testing, Payments

### Public Goods Platforms
Add funding platforms, grants programs, or initiatives that support Ethereum public goods.

**File:** `src/data/platforms.json`

```json
{
  "name": "Platform Name",
  "url": "https://platform-url.com",
  "description": "A brief description of the platform and how it funds public goods"
}
```

### Community Projects
Add Ethereum-related projects, resources, or websites built by the community.

**File:** `src/data/projects.json`

```json
{
  "name": "Project Name",
  "url": "https://project-url.com",
  "description": "A brief description of the project",
  "category": "Category"
}
```

**Categories:** Analytics, Education, Community, Media, DeFi, NFT, Infrastructure, DAO

## How to Contribute

### Option 1: GitHub Web Interface (Easiest)

1. Navigate to the data file you want to edit in the GitHub repository
2. Click the pencil icon (Edit this file)
3. Add your entry to the JSON array
4. Scroll down and create a pull request with a descriptive title

### Option 2: Local Development

1. **Fork the repository**
   ```bash
   # Clone your fork
   git clone https://github.com/YOUR-USERNAME/this-is-the-gwei.git
   cd this-is-the-gwei
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Make your changes**
   - Edit the relevant JSON file in `src/data/`
   - Verify your changes look correct in the browser

5. **Test the build**
   ```bash
   npm run build
   ```

6. **Submit a pull request**
   - Push your changes to your fork
   - Open a pull request against the main repository

## Guidelines

### Content Guidelines

- **Be relevant:** Only submit Ethereum-related content
- **Be accurate:** Ensure URLs are correct and descriptions are truthful
- **Be concise:** Keep descriptions to 1-2 sentences
- **Be professional:** No promotional language or excessive marketing speak

### Technical Guidelines

- **Valid JSON:** Ensure your JSON is properly formatted
- **Unique entries:** Don't duplicate existing entries
- **Working URLs:** Verify that all links work

### What We Don't Accept

- Scam projects or phishing sites
- Projects unrelated to Ethereum
- Duplicate entries
- Broken or dead links
- Promotional content without substance

## Review Process

1. Submit your pull request
2. A maintainer will review your submission
3. If changes are needed, we'll comment on your PR
4. Once approved, your contribution will be merged
5. Your addition will go live on the next deployment

## Questions?

If you have questions about contributing, feel free to open an issue on GitHub.

---

Thank you for helping grow the Ethereum ecosystem! 🙏
