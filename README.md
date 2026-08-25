# jhonlpjr.github.io

Public portfolio and navigation shell for the polyglot **Engineering Lab**. It presents senior backend engineering, software architecture, technical leadership, distributed systems, cloud, and engineering practices without requiring a server at runtime.

The public content is available in English and Spanish. The accessible `EN | ES` selector updates the document language and remembers the visitor's preference in local storage. Professional roles and capabilities are based on the verified 2026 CV rather than placeholder content.

## Stack and deployment model

React + strict TypeScript + Vite is intentional: this portfolio is a static GitHub Pages site and does not need SSR, API routes, or other server features. Vite emits `dist/index.html` and hashed assets that GitHub Pages serves directly from `https://jhonlpjr.github.io/`.

```text
React + TypeScript + Vite → static dist/ → GitHub Pages
```

The special `jhonlpjr.github.io` repository is hosted at the domain root, so `vite.config.ts` uses `base: '/'`.

## Project organization

```text
src/
├── app/        application composition and focused UI
├── config/     public environment configuration and URL builders
├── data/       navigation, experience, technologies, and Lab catalog
├── styles/     design tokens, Tailwind entry point, and responsive styles
├── test/       test setup
└── types/      useful portfolio domain types
```

Content lives in `src/data`; UI does not duplicate project cards or status behavior. Keep content feature-local until it is genuinely shared.

## Engineering Lab shell strategy

The portfolio links to, but does not bundle, the independent `identity-demo-web`, `catalog-demo-web`, and `analytics-web` frontends. Each owns its build and deployment. This is navigation/routing integration—not Module Federation.

```text
Portfolio / demo UIs → engineering-lab-bff → domain services
Orders → Outbox → RabbitMQ → Notifications / Analytics
Infrastructure: PostgreSQL, Redis, RabbitMQ, Docker, LocalStack/AWS
```

The architecture explorer distinguishes Redis's two current application relationships: `BFF → Redis` for opaque server-side browser sessions and token custody, and `Catalog → Redis` for cache-aside. These are separate adapters and key spaces even when they share the same infrastructure runtime.

Project status (`planned`, `in-progress`, `available`, or `live`) and optional source, docs, demo, and architecture URLs are configured in `src/data/engineering-lab.ts`. Cards render only verified capabilities with real URLs: frontends do not show API docs, backend-only services do not show demos, and missing links are omitted rather than presented as fictitious “Coming soon” actions.

## Environment variables

Copy `.env.example` to `.env.local` for local overrides:

```dotenv
VITE_BFF_BASE_URL=https://api.jhonlpjr-lab.dedyn.io
VITE_IDENTITY_DEMO_URL=https://identity.jhonlpjr-lab.dedyn.io
VITE_CATALOG_DEMO_URL=https://catalog.jhonlpjr-lab.dedyn.io
VITE_ANALYTICS_WEB_URL=
VITE_GITHUB_URL=https://github.com/jhonlpjr
VITE_LINKEDIN_URL=https://www.linkedin.com/in/jonathan-reyna-rossel-889195168
```

Every `VITE_` value is compiled into public client code. Never put secrets in these variables. `.env` and local variants are ignored.

## Local development and quality checks

Requires Node.js 22 (the version used by CI).

```bash
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

Tests cover the main render/navigation, Engineering Lab data mapping, project status, and capability-aware project actions. The UI uses semantic sections, keyboard-visible focus, a skip link, responsive layouts, accessible link/button semantics, and `prefers-reduced-motion` fallbacks.

## Updating content

- Add verified career entries to `src/data/experience.ts`; do not publish placeholder companies, metrics, or achievements.
- Update capabilities in `src/data/technologies.ts`.
- Update Lab projects, status, and links in `src/data/engineering-lab.ts`.
- Configure deployed demos through environment variables rather than component literals.
- Lab repositories use the `jhonlpjr-labs` organization URL builder in `src/config/environment.ts`.

## GitHub Pages deployment

`.github/workflows/deploy-pages.yml` runs on pushes to `main` and can also be dispatched manually. It installs with `npm ci`, runs lint/typecheck/tests/build, uploads `dist`, and deploys using the official Pages actions with minimum required permissions.

In repository settings, choose **GitHub Actions** as the Pages source. No `gh-pages` dependency or runtime Node server is required.

## Troubleshooting

- Blank page or missing assets: confirm the repository is the special root Pages repository and `base` remains `/`.
- A deployed demo link is absent: configure its `VITE_*_URL` in the build environment and rebuild the static site.
- `npm ci` fails: use the committed `package-lock.json` and Node.js 22.
- A refreshed path returns 404: this site intentionally uses anchor navigation and has no client-side routes.

The public site canonical URL is `https://jhonlpjr.github.io/`.
