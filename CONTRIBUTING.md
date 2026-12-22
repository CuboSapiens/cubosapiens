# Contributing to CUBOSAPIENS

Welcome! Thank you for your interest in contributing to CuboSapiens — a community-driven open source platform for browser-based tools, games, and AI utilities. Every contribution, big or small, helps us grow.

---

## Before Contributing

By participating in this project, you agree to our [Code of Conduct](CODE_OF_CONDUCT.md). Please read it before contributing. Be kind, constructive, and inclusive.

---

## Ways to Contribute

- Fix bugs
- Add new tools or games
- Improve the UI/UX
- Write blog posts
- Improve documentation
- Review pull requests
- Report issues
- Suggest features
- Improve performance
- Add accessibility improvements

---

## Development Prerequisites

- **Node.js** 20 or later
- **npm** (comes with Node.js)
- **TypeScript** knowledge (the entire codebase is TypeScript)
- Basic familiarity with Next.js (frontend) or Hono.js / Cloudflare Workers (API)

---

## Local Development Setup

### 1. Fork & Clone

```bash
git clone https://github.com/CuboSapiens/cubosapiens.git
cd cubosapiens
```

### 2. Install All Dependencies (from root)

```bash
npm install
```

### 3. Run the Full Monorepo in Development Mode

```bash
npm run dev
```

This starts both apps via Turborepo:
- **Frontend** (`apps/web`): Next.js dev server at `http://localhost:3000`
- **API** (`apps/api`): Cloudflare Workers local dev at `http://localhost:8787`

### Running Individual Apps

**Frontend only:**

```bash
cd apps/web
npm install
npm run dev
```

**API only:**

```bash
cd apps/api
npm install
npm run dev
```

---

## Repository Structure

```text
cubosapiens/
├── apps/
│   ├── web/                  # Next.js 16 frontend
│   │   ├── src/app/          # App Router pages & layouts
│   │   ├── src/components/   # Reusable React components
│   │   ├── src/lib/          # Utility functions
│   │   └── content/blogs/    # Static HTML blog posts
│   └── api/                  # Hono.js API (Cloudflare Workers)
│       ├── src/index.ts      # Main API entry point
│       └── wrangler.jsonc    # Cloudflare Workers config
├── packages/
│   └── shared/               # Shared TypeScript types & utilities
├── Applications/
│   ├── Tools/                # Standalone browser tools
│   └── Games/                # Standalone HTML5 games
└── .github/                  # GitHub workflows and templates
```

---

## Branching Strategy

Create branches with one of the following prefixes:

| Prefix | Use for |
|---|---|
| `feature/` | New features or tools |
| `fix/` | Bug fixes |
| `docs/` | Documentation changes |
| `refactor/` | Code cleanup or restructuring |
| `blog/` | New blog post submissions |
| `chore/` | Dependency updates, config changes |

Example:

```bash
git checkout -b feature/add-color-picker-tool
git checkout -b fix/api-rate-limit-bug
git checkout -b docs/update-contributing-guide
```

---

## Coding Standards

- Use **TypeScript** for all new code
- Keep the existing project conventions:
  - React/Next.js patterns in `apps/web`
  - Functional route handlers in `apps/api`
- Keep changes small and focused
- Avoid committing blank lines
- Add only necessary dependencies
- Use **Font Awesome icons** in UI components — do not use emojis in component JSX
- Ensure your UI changes are **responsive** (mobile, tablet, desktop)
- Support both **dark and light mode** where applicable

---

## Formatting and Linting

Before opening a PR, ensure your code passes all checks:

```bash
# From the web app
cd apps/web
npm run lint

# From root (runs all turbo tasks)
npm run build
```

We use ESLint for linting. TypeScript compilation errors must be resolved before merging.

---

## Commit Message Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```bash
feat: add color picker tool
fix: correct API rate limit response code
docs: update contributing guide
refactor: simplify blog post loader
test: add unit tests for utility function
chore: bump dependency versions
style: fix spacing in home page component
```

Format: `<type>: <short description>`

Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `style`, `perf`, `ci`

---

## Issue Guidelines

Before creating a new issue:

1. **Search existing issues** to avoid duplicates
2. **Comment on the issue** to claim it before starting work — this avoids duplicate effort
3. Use the appropriate issue template (Bug Report or Feature Request)
4. Provide as much context as possible

---

## Pull Request Guidelines

1. **Target the `dev` branch** — PRs to `main` will be closed
2. **One feature or fix per PR** — keep it focused
3. **Link the related issue** — e.g., `Fixes #45`
4. **Describe what changed** and how to test it
5. **Attach screenshots or recordings** for all UI/UX changes
6. Use **Font Awesome icons** instead of emojis in UI components
7. Avoid unnecessary changes to `package-lock.json`
8. Respond to review feedback promptly
9. Keep the PR modular — no unrelated changes

---

## Testing Requirements

This repository does not currently include a dedicated automated test suite. Before opening a PR, verify manually:

```bash
# From repo root
npm install
npm run build      # Must complete with no errors
npm run dev        # App must start cleanly
```

Verify in the browser:
- No console errors or warnings
- UI is responsive on mobile, tablet, and desktop
- Dark/light mode renders correctly (where applicable)

---

## Review Process

1. Open a PR against `dev`
2. A maintainer will review within a few business days
3. Address all review comments in the same branch
4. Once approved, the maintainer will merge

---

## Communication Channels

- **GitHub Issues** — bug reports, feature requests
- **GitHub Discussions** — questions, ideas, general discussion
- **Email** — cubosapiens@gmail.com (for private matters)

---

## Writing a Blog Post

Blog posts are static HTML5 files stored in `apps/web/content/blogs/`.
The filename becomes the URL slug: `my-post.html` -> `cubosapiens.world/blog/my-post`.

There is no form or account required — you submit a blog post the same way you submit any other change: via a pull request.

### HTML Metadata Schema

Every post uses standard `<head>` metadata tags and places its body inside `<article>...</article>`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your Post Title</title>
  <meta name="description" content="One-sentence summary shown on the listing card and in search results (≤ 160 chars)." />
  <meta name="author" content="Your Name" />
  <meta name="author:github" content="your-github-username" />
  <meta name="published_time" content="2026-12-03" />
  <meta name="category" content="guides" />
  <meta name="tags" content="guides, tools" />
  <meta name="keywords" content="cubosapiens, browser tools, guide" />
  <meta name="featured" content="false" />
  <meta name="related_tools" content="gps-cam, qr-generator" />
  <meta name="related_games" content="cubo-snake" />
</head>
<body>
  <article>
    <p>Introductory paragraph...</p>
    <h2>Section Heading</h2>
    <p>Write clean semantic HTML using h2, h3, p, ul/ol, table, blockquote, pre/code, and .blog-callout blocks.</p>
  </article>
</body>
</html>
```

Supported `category` / `tags` values: `platform`, `tools`, `games`, `ai`, `guides`, `technical`, `oss`, `general`.

### Steps to Contribute a Blog Post

1. Fork the repository.
2. Create a branch:
   ```bash
   git checkout -b blog/your-post-title
   ```
3. Create your HTML file in `apps/web/content/blogs/` (lowercase kebab-case filename):
   ```
   apps/web/content/blogs/your-post-title.html
   ```
4. Preview locally — your post will appear at `http://localhost:3000/blog/your-post-title`:
   ```bash
   cd apps/web
   npm run dev
   ```
5. Open a Pull Request against `dev` and describe what your post is about.
   A maintainer will review and merge it.

### Example Post

See [`apps/web/content/blogs/what-is-cubosapiens.html`](apps/web/content/blogs/what-is-cubosapiens.html) for a complete working example.

---

## Tool & Game Contributions

This repository also contains standalone browser-based tools and games inside:

```txt
Applications/
 ├── Tools/
 ├── Games/
```

Most projects follow this structure:

```txt
index.html
style.css
script.js
README.md
assets/
```

For tool/game specific contribution guidelines, please read:

[CONTRIBUTING_TOOLS.md](CONTRIBUTING_TOOLS.md)

---

# GSSoC 2026 Labels & Contribution System

This repository follows the GSSoC 2026 contribution label system.

## Core Labels

| Label | Purpose |
|---|---|
| `gssoc:approved` | Approved PR |
| `level:beginner` | Beginner friendly issues |
| `level:intermediate` | Moderate complexity |
| `level:advanced` | Advanced contributions |
| `level:critical` | Core/high impact contributions |

---

## Quality Labels

| Label | Purpose |
|---|---|
| `quality:clean` | Well structured implementation |
| `quality:exceptional` | Outstanding implementation |

---

## Type Labels

| Label | Purpose |
|---|---|
| `type:docs` | Documentation |
| `type:bug` | Bug fixes |
| `type:feature` | New features |
| `type:testing` | Testing improvements |
| `type:design` | UI/UX improvements |
| `type:refactor` | Code refactoring |
| `type:accessibility` | Accessibility improvements |
| `type:performance` | Performance optimization |
| `type:devops` | DevOps/CI/CD |
| `type:security` | Security related improvements |

---

## Important Note About Labels

Initially, every merged PR will receive:
- `gssoc:approved`

Additional:
- level
- quality
- type

labels may be added after maintainer review.

---

## Need Help?

If you are unsure how to proceed, ask in the issue thread or open a draft PR and mention the maintainers.

Thank you for contributing!

---
