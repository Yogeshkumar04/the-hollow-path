# THE HOLLOW PATH Architecture

## Architecture Goal

THE HOLLOW PATH is a premium cinematic anime storytelling platform. The architecture must support immersive frontend storytelling, CMS-driven content, future community features, and high performance.

## Monorepo Structure

```text
apps/web      Next.js 15 public experience
apps/api      FastAPI service
apps/cms      Payload CMS service
packages/ui   Shared UI primitives
packages/types Shared TypeScript contracts
packages/animations Motion utilities
packages/utils Shared helpers
packages/config Shared configs
```

## Frontend Principles

- Server components by default
- Client components only for interaction and motion
- Route-scoped animation systems
- Mobile-first layout
- Semantic, accessible markup
- Typed content contracts
- Image optimization by default

## Backend Principles

- FastAPI owns user and community behavior
- Payload CMS owns editorial content
- PostgreSQL stores durable app and CMS data
- Cloudflare R2 stores media assets

## Deployment

- Web: Vercel
- API/CMS: Docker-compatible services
- Database: Managed PostgreSQL
- Storage: Cloudflare R2

## Quality Gates

- TypeScript strict mode
- Linting
- Build validation
- Accessibility review
- Lighthouse target: 95+
- Route smoke tests
