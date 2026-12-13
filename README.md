# # EcoQuest — Turn Waste Into Wonder!

EcoQuest makes waste sorting and sustainable habits feel like a friendly game. Explore an item, learn what it may be made from, try a reuse project, answer a quiz, and build a record of your learning.

## The problem and solution

Waste rules can be confusing, and sustainability lessons can feel abstract. EcoQuest pairs practical sorting guidance with approachable missions, short quizzes, XP, levels, streaks, and badges. It treats scans as learning activity; scans do not count as verified recycling or environmental action.

## Features

- Home dashboard with XP, levels, streaks, activity totals, and mission shortcuts.
- Image scanner with preview, validation, category correction, reuse ideas, sorting guidance, and safety notes.
- Optional OpenAI vision identification through a server-side API route. Without credentials, a clearly labeled demo response is generated from the filename and does not inspect the image.
- Reuse, recycling, and learning missions with materials, instructions, time, difficulty, completion tracking, and XP.
- Five-question interactive sorting quiz with explanations and XP rewards.
- Weekly/all-time sample leaderboard, impact chart, profile editing, and local badges.
- Responsive desktop sidebar and mobile navigation.

Progress is stored in the current browser using local storage. The leaderboard and chart data are illustrative; there is no shared account system, database, verified recycling record, or actual community ranking.

## Technology

Next.js 14, React 18, TypeScript, Tailwind CSS, Lucide React, Framer Motion, Recharts, OpenAI Node SDK, and Zod. The app uses local demo persistence; no database is configured.

## Project contributions

OpenAI Codex contributed to the initial application implementation and project documentation, including the dashboard and navigation, scanner API and demo fallback, missions, quiz, profile and impact views, styling, and contributor guides. A project maintainer should review and run the application before release.

## Architecture

The interface is a client-side Next.js page with reusable mission/stat components. `src/app/api/identify/route.ts` validates uploads, calls the vision model only on the server when configured, validates model JSON with Zod, and otherwise responds with a filename-based demo result. API keys are never read by browser code.

## Project structure

```text
src/app/                 App Router page, global styles, and API route
src/app/api/identify/    Image identification endpoint
.env.example             Optional server configuration template
README.md                Project overview and setup
CONTRIBUTING.md          Contributor workflow
AGENTS.md                Repository-specific contributor guide
```

## Run locally

Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Check the production app with `npm run typecheck`, `npm run lint`, and `npm run build`.

## Optional AI setup

Copy `.env.example` to `.env.local` and set:

```env
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-4o-mini
```

Restart the dev server after changing environment variables. Keep `.env.local` private; it is ignored by Git. Without a key, the scanner uses its labeled demo mode. Demo mode infers a possible category from the uploaded filename, does not analyze image pixels, and is not real AI identification. Results from either mode are suggestions; check local rules and ask an adult about hazardous items.

## Workflow

Choose a mission or upload an image from the scanner. Review sorting and safety guidance, correct the category if needed, then explore missions and quizzes. Completed missions and quiz XP update the local profile. No scan automatically records recycling.

## Screenshots

Add current screenshots here when available. No screenshots are included yet.

## Planned enhancements

Shared user accounts and database persistence, location-aware recycling references, richer activity history, and a verified-action workflow are not implemented.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Use focused changes, document behavior changes, and run the type, lint, and production build checks before opening a pull request.
## License

No license has been selected. All rights remain with the project owner until a license is added.
