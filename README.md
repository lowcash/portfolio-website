# Portfolio Website – lowcash.dev

Personal developer portfolio (Night Paper): three slow lights behind a typeset page, a tmux-style status line, and a hidden achievement system.

## Tech Stack

| Tool         | Version | Purpose                           |
| ------------ | ------- | --------------------------------- |
| Next.js      | 16      | SSR framework (App Router)        |
| React        | 19      | UI layer (React Compiler enabled) |
| TypeScript   | 5       | Type safety                       |
| Tailwind CSS | 4       | Utility-first styling             |
| Knip         | 6       | Dead code detection               |
| Playwright   | 1       | End-to-end tests                  |
| Lighthouse   | 12      | Performance baseline              |

## Architecture

High-level structure, key systems, and architectural decisions live in [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).

## Development Setup

```bash
pnpm install
pnpm run dev    # http://localhost:3000
```

## Commands

- `pnpm run dev` starts the local development server.
- `pnpm run lint` runs ESLint.
- `pnpm run test:e2e` runs the Playwright end-to-end suite.
- `pnpm run perf:lighthouse` runs local desktop and mobile Lighthouse audits.

For the full script list, see `package.json`.

## Testing

Three Playwright projects: `desktop-chrome`, `tablet-chrome`, `mobile-safari`.
Tests run against a production preview build on port 3101 to avoid port conflicts.

## Production

Production URL: [https://132-226-195-7.sslip.io](https://132-226-195-7.sslip.io) (the VPS root, static export in `out/`)
Deploy: `pnpm build`, then copy `out/` to the VPS root with `shared/tools/vps-env.sh` (see the agent-os docs).

**Author**: Lowcash  
**License**: MIT
