# Changelog

All notable changes to CuboSapiens will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- Aligned Next.js and `eslint-config-next` on `^16.4.6` and removed unsupported Next 16 `eslint` option from `next.config.ts`
- Removed PWA (Progressive Web App) feature and `next-pwa` dependency
- Removed unused Prisma ORM dependency and unused UI/icon dependencies (`@react-three/fiber`, `radix-ui`, `class-variance-authority`, unused FontAwesome icon packs)
- Updated open-source repository documentation standards

## [1.0.0] - 2026-01-01

### Added
- Initial public release of CuboSapiens platform
- Next.js 16 frontend with Tailwind CSS v4
- Hono.js API on Cloudflare Workers
- Supabase PostgreSQL integration
- Browser-based tools, games and AI utilities
- Turborepo monorepo setup
- GSSoC 2026 participation
