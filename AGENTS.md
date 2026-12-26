<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project-specific instructions

- **Stack:** Next.js 16 App Router, React 19, strict TypeScript, Tailwind CSS 4, and TanStack Query 5.
- **Architecture:** Keep routes and layouts in `src/app`, grouped into auth, dashboard, and public route groups. Put domain code under `src/feature/<area>/<feature>` with `api`, `components`, `hooks`, and `types` folders as applicable. Shared UI belongs in `src/components/ui`, providers in `src/providers`, and shared API utilities in `src/lib/api`.
- **Conventions:** Use TypeScript and the `@/*` path alias. Follow nearby naming, import, and component patterns. Keep API payload and response types with their feature.
- **State and API:** Use TanStack Query for server state through the shared query provider and query keys. Keep endpoint calls in feature API modules, using the shared public/admin fetch clients and endpoint definitions; use query and mutation hooks to connect them to UI.
- **Internationalization:** Use `LanguageProvider` and `useLanguage()` with the English and Chinese dictionaries in `src/providers/dictionaries`. Add UI strings to both dictionaries and preserve their matching structure.
- **Validation:** Run `npm run lint` for ESLint and `npm run build` for production validation. The dev and build scripts run `scripts/generate-pencil-photos.mjs` first via their pre-scripts.
