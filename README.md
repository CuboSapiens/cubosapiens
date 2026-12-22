
<p align="center">
  <img width="1200" height="630" alt="CuboSapiens Banner" src="https://github.com/user-attachments/assets/58b57e42-16f8-4f45-bc95-d8c9a90eb544">
</p>

<h1 align="center">CUBOSAPIENS</h1>

<p align="center">
  One platform for free browser based tools, games and AI utilities.
</p>

<p align="center">
  No signup • No paywalls • No unnecessary complexity
</p>

<p align="center">
  Built for developers, students, creators, gamers and the open source community
</p>

<p align="center">
  <a href="https://www.cubosapiens.world">
    <img src="https://img.shields.io/badge/Live_Platform-000000?style=for-the-badge&logo=vercel&logoColor=white">
  </a>

  <a href="https://github.com/CuboSapiens/cubosapiens/stargazers">
    <img src="https://img.shields.io/github/stars/CuboSapiens/cubosapiens?style=for-the-badge">
  </a>

  <a href="https://github.com/CuboSapiens/cubosapiens/network/members">
    <img src="https://img.shields.io/github/forks/CuboSapiens/cubosapiens?style=for-the-badge">
  </a>

  <a href="https://github.com/CuboSapiens/cubosapiens/issues">
    <img src="https://img.shields.io/github/issues/CuboSapiens/cubosapiens?style=for-the-badge">
  </a>

  <a href="https://github.com/CuboSapiens/cubosapiens/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/CuboSapiens/cubosapiens?style=for-the-badge">
  </a>
</p>

---

## GSSoC 2026 Badges

<p align="center">
  <img src="https://img.shields.io/badge/GSSoC-2026-ff69b4?style=for-the-badge">
  <img src="https://img.shields.io/badge/Open_Source-Community-blue?style=for-the-badge">
  <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen?style=for-the-badge">
  <img src="https://img.shields.io/badge/Maintained-Yes-success?style=for-the-badge">
</p>

---

## Connect With CuboSapiens


<p align="center">
  <a href="https://github.com/CuboSapiens/cubosapiens/" target="_blank" rel="noopener noreferrer">
    <img src="https://skillicons.dev/icons?i=github" alt="GitHub" height="50">
  </a>
  &nbsp;
  <a href="https://www.linkedin.com/company/117084639" target="_blank" rel="noopener noreferrer">
    <img src="https://skillicons.dev/icons?i=linkedin" alt="LinkedIn" height="50">
  </a>
  &nbsp;
  <a href="https://www.instagram.com/cubosapiens/" target="_blank" rel="noopener noreferrer">
    <img src="https://skillicons.dev/icons?i=instagram" alt="Instagram" height="50">
  </a>
  &nbsp;
  <a href="https://www.youtube.com/channel/UCsG60rRXZ302vmYDYg4j97g" target="_blank" rel="noopener noreferrer">
    <img src="https://cdn.simpleicons.org/youtube/FF0000" alt="YouTube" height="50">
  </a>
  &nbsp;
  <a href="mailto:cubosapiens@gmail.com">
    <img src="https://cdn.simpleicons.org/gmail/EA4335" alt="Gmail" height="50">
  </a>
</p>


---

## Contributors

<p align="center">
  <a href="https://github.com/CuboSapiens/cubosapiens/graphs/contributors">
    <img src="https://contrib.rocks/image?repo=CuboSapiens/cubosapiens">
  </a>
</p>

---

## Table of Contents

- [GSSoC 2026 Badges](#gssoc-2026-badges)
- [Connect With CuboSapiens](#connect-with-cubosapiens)
- [Contributors](#contributors)
- [What is CuboSapiens?](#what-is-cubosapiens)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Preview & Screenshots](#preview--screenshots)
- [Live Demo](#live-demo)
- [Browser Tools & Games Ecosystem](#browser-tools--games-ecosystem)
- [Supported Project Categories](#supported-project-categories)
- [Environment Configuration](#environment-configuration)
- [Project Structure](#project-structure)
- [Getting Started / Running the Project Locally](#getting-started--running-the-project-locally)
- [Running Standalone Applications](#running-standalone-applications)
- [Contributing](#contributing)
- [Contribution Guidelines](#contribution-guidelines)
- [GSSoC 2026 Participation](#gssoc-2026-participation)
- [Repository Goals](#repository-goals)
- [Roadmap](#roadmap)
- [Support the Project](#support-the-project)
- [Maintainer](#maintainer)
- [Repository Badges](#repository-badges)
- [License](#license)

---

## What is CuboSapiens?

CuboSapiens is a growing open source ecosystem of:

- Browser based tools
- HTML5 games
- AI powered utilities
- Developer utilities
- Productivity applications
- Experimental web applications

The platform focuses on:

- Accessibility
- Lightweight applications
- Community driven development
- Open source contribution
- Modern web technologies
- Browser first experiences

---

## Features

- Completely browser based
- No signup required
- Open source ecosystem
- Modular architecture
- Responsive UI
- Fast edge deployment via Cloudflare Workers
- Community driven development
- Mobile friendly
- Scalable infrastructure
- TypeScript throughout

---

## Tech Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,ts,tailwind,postgres,cloudflare,supabase">
</p>

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 |
| Styling | Tailwind CSS v4 |
| Backend | Hono.js |
| Runtime | Cloudflare Workers |
| Database | Supabase (PostgreSQL) |
| Monorepo | Turborepo |
| Language | TypeScript |

---

## Preview & Screenshots

> Screenshots and demo GIFs will be added here as the platform evolves.

<!-- Add screenshots here -->

---

## Live Demo

🌐 **[https://cubosapiens.world](https://cubosapiens.world)**

---

## Browser Tools & Games Ecosystem

```text
Applications/
 ├── Tools/
 ├── Games/
```

Example:

Applications/Games/cubosapiens-games-snake
Applications/Games/cubosapiens_HP_quiz

Applications/Tools/cubosapiens_qr_generator
Applications/Tools/cubosapiens_markdown_editor

---

## Supported Project Categories

### Tools

- Calculators
- Editors
- AI utilities
- Generators
- Productivity apps
- Developer tools
- Browser utilities

### Games

- HTML5 games
- Arcade games
- Quiz games
- Educational games
- Multiplayer browser games
- Puzzle games

---

## Environment Configuration

The API (`apps/api`) uses Cloudflare Workers environment bindings configured in `wrangler.jsonc`. The following variables are required:

| Variable | Description |
|---|---|
| `SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_KEY` | Your Supabase anon/service key |
| `VISIT_COUNT` | Cloudflare KV namespace for visit tracking |
| `DOWNLOAD_COUNT` | Cloudflare KV namespace for download tracking |
| `RATE_LIMIT_MAX` | Maximum requests allowed per rate limit window |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window in milliseconds |
| `WRITE_LIMIT_MAX` | Maximum write operations per window |

For local development, add your local secrets in `apps/api/.dev.vars` (ignored by Git). **Never commit secrets to the repository.**

The frontend (`apps/web`) uses:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Public URL of the deployed Cloudflare Workers API |

---

## Project Structure

```text
cubosapiens/
├── apps/
│   ├── web/                  # Next.js 16 frontend
│   │   ├── src/
│   │   │   ├── app/          # App Router pages & layouts
│   │   │   ├── components/   # Reusable React components
│   │   │   └── lib/          # Utility functions
│   │   ├── content/
│   │   │   └── blogs/        # Static HTML blog posts
│   │   └── public/           # Static assets
│   └── api/                  # Hono.js API (Cloudflare Workers)
│       ├── src/
│       │   └── index.ts      # Main API entry point
│       └── wrangler.jsonc    # Cloudflare Workers config
├── packages/
│   └── shared/               # Shared TypeScript types & utilities
├── Applications/
│   ├── Tools/                # Standalone browser tools
│   └── Games/                # Standalone HTML5 games
├── .github/
│   ├── ISSUE_TEMPLATE/       # Issue templates
│   ├── PULL_REQUEST_TEMPLATE/
│   └── workflows/            # CI/CD workflows
├── turbo.json                # Turborepo configuration
└── package.json              # Root workspace
```

---

## Getting Started / Running the Project Locally

### Prerequisites

- Node.js 20+
- npm

### Clone the Repository

```bash
git clone https://github.com/CuboSapiens/cubosapiens.git
cd cubosapiens
```

### Install Dependencies

```bash
npm install
```

### Start Development Servers

```bash
npm run dev
```

This starts both `apps/web` (Next.js) and `apps/api` (Cloudflare Workers local dev) via Turborepo.

---

## Running Standalone Applications

Most standalone tools and games in the `Applications/` directory can run using Live Server.

### Steps

1. Open the project folder in VS Code
2. Right-click `index.html`
3. Click **Open with Live Server**

---

## Contributing

We welcome:

- Developers
- Designers
- Students
- Open source contributors
- Frontend engineers
- Backend engineers
- Game developers

---

## Contribution Guidelines

Before contributing please read:

- [CONTRIBUTING.md](CONTRIBUTING.md)
- [CONTRIBUTING_TOOLS.md](CONTRIBUTING_TOOLS.md)
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

---

## GSSoC 2026 Participation

CuboSapiens is officially participating in GirlScript Summer of Code 2026.

Look for:

- `gssoc`
- `good first issue`

inside the Issues section.

---

## Repository Goals

The vision of CuboSapiens is to become:

- A browser first software ecosystem
- A contributor friendly learning platform
- A hub for lightweight web applications
- A scalable open source community
- A modern ecosystem for tools and games

---

## Roadmap

- AI utilities expansion
- Multiplayer browser games
- Analytics dashboard
- Contributor showcase system
- Community blogs
- Global search
- More developer tools
- Internationalization (i18n) support

---

## Support the Project

<p align="center">
  <a href="https://github.com/CuboSapiens/cubosapiens">
    <img src="https://img.shields.io/badge/Star_This_Repository-black?style=for-the-badge&logo=github">
  </a>
</p>

---

## Maintainer

### RK

<p align="left">
  <a href="https://github.com/rk192324217">
    <img src="https://skillicons.dev/icons?i=github" height="40">
  </a>

  <a href="https://www.linkedin.com/in/rk192324217/">
    <img src="https://skillicons.dev/icons?i=linkedin" height="40">
  </a>

  <a href="mailto:srk8115939@gmail.com">
    <img src="https://skillicons.dev/icons?i=gmail" height="40">
  </a>
</p>

---

## Repository Badges

<p align="center">
  <img src="https://img.shields.io/badge/Built_With-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white">

  <img src="https://img.shields.io/badge/Powered_By-Cloudflare-orange?style=for-the-badge&logo=cloudflare&logoColor=white">

  <img src="https://img.shields.io/badge/Open_Source-Community-blue?style=for-the-badge">

  <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen?style=for-the-badge">

  <img src="https://img.shields.io/badge/Maintained-Yes-success?style=for-the-badge">
</p>

---

## License

MIT License

See [`LICENSE`](LICENSE)

---

<p align="center">
  Built by RK and the CuboSapiens Open Source Community
</p>
