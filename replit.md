# Infinity Digital Connect

Infinity Digital Connect is a premium, conversion-focused landing page for credit-card-to-bank transfers at 1.45% and practical loan guidance across India.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/swipecash/src/App.tsx` — single-page marketing experience, quote flow, navigation, loan services, process, testimonials, FAQs, and contact CTA.
- `artifacts/swipecash/src/index.css` — SwipeCash visual system, responsive layout, animations, and typography.
- `artifacts/swipecash/.replit-artifact/artifact.toml` — artifact routing and web workflow configuration.

## Architecture decisions

- The first version is frontend-only: quote requests use a validated local form state until a real lead destination is connected.
- The page is intentionally organized around ad conversion: one primary quote CTA, trust language, transparent process, FAQs, and repeated contact paths.
- Messaging avoids unverifiable certification claims and explicitly warns visitors never to share OTPs or card PINs.
- Public contact details from the provided business link are used for call, email, and WhatsApp CTAs.

## Product

Infinity Digital Connect helps customers understand available transfer and loan services quickly, request a clear quote, and find reassurance through process transparency, customer stories, and FAQ answers.

## User preferences

- The user wants a higher-quality competitor-inspired website with strong UI/UX, a good service process, and a plan suitable for running ads.

## Gotchas

- Build commands for the web artifact require workflow-provided `PORT` and `BASE_PATH`; the managed workflow is the source of truth for preview runs.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
