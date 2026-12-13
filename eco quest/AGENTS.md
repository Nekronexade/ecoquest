# Repository Guidelines

## Project Structure & Module Organization

This repository includes a self-contained browser app in root `index.html`. Edit its source shell in `index.template.html`, styles in `app.css`, and interaction logic in `app.js`, then rebuild the distributable with `node build-standalone.mjs`. The full Next.js App Router experience and reusable page components live in `src/app/page.tsx`; shared styles are in `src/app/globals.css`; the document shell and metadata are in `src/app/layout.tsx`. The optional image identification endpoint is `src/app/api/identify/route.ts`. Root configuration files define TypeScript, Tailwind, PostCSS, and Next.js. `README.md` documents setup and implemented behavior; `CONTRIBUTING.md` describes the contribution workflow. There is no separate automated test suite yet.

## Build, Test, and Development Commands

- `npm install` installs project dependencies.
- `npm run dev` starts the local development server at `http://localhost:3000`.
- `npm run typecheck` checks TypeScript without emitting files.
- `npm run lint` runs the Next.js lint command.
- `npm run build` creates the production build; `npm run start` serves that build.

No automated test suite is configured. Run the type, lint, and build checks before submitting changes.

## Coding Style & Naming Conventions

Use TypeScript and React function components. Indent with two spaces, use single quotes in TypeScript, and terminate statements consistently with semicolons. Use PascalCase for components and types (`MissionCard`, `Profile`), camelCase for values and functions (`completeMission`), and kebab-case for CSS classes. Keep API validation on the server and never expose environment secrets to client components.

## Testing Guidelines

There is no test framework or coverage threshold in this repository. For UI changes, manually check desktop and narrow mobile layouts and exercise the affected interactions. For scanner changes, check upload validation, the no-key demo path, and—when configured—the server-side AI path. Do not describe demo output as image-based AI analysis.

## Commit & Pull Request Guidelines

Git history is unavailable in this environment, so use concise imperative commit subjects such as `Add mission completion feedback`. Pull requests should explain the user-visible change, link a related issue when one exists, list checks actually run, and include screenshots for visual changes. Call out changes to environment variables or setup steps.

## Security & Configuration

Copy `.env.example` to `.env.local` for optional OpenAI configuration. Keep real keys out of source control; `.gitignore` excludes local environment files. Uploaded images are size- and type-checked by the API route. Demo profile progress is browser-local, and leaderboard values are illustrative.
