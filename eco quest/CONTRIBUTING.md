# Contributing to EcoQuest

Thanks for helping make EcoQuest clearer, safer, and more fun to use.

## Development setup

The dependency-free standalone app is `index.html` with `app.css` and `app.js`; open it directly, or use `python -m http.server 8000` for camera permission on localhost. The Next.js version uses Node.js 18.17+ and npm: run `npm install`, then `npm run dev`. Optional server-side image identification uses `OPENAI_API_KEY` and `OPENAI_MODEL` in an untracked `.env.local`.

## Making changes

- Keep the interface responsive and keyboard accessible.
- Use TypeScript types for application data and validate API inputs and model output.
- Keep secrets server-side. Do not commit `.env.local` or real credentials.
- Clearly label sample data and simulated behavior. Never count a scan as a verified environmental action or invent impact savings.
- Keep the standalone app runnable without a build step; test light and dark themes and narrow mobile layouts.
- Keep content safe and practical; direct users to an adult for sharp, electronic, or hazardous items.
- Update README documentation when implemented behavior changes.

## Before a pull request

Run `npm run typecheck`, `npm run lint`, and `npm run build`. Describe the user-visible change, list checks run, link any related issue, and include screenshots for visual changes. There is no automated test suite configured yet.

## Commits

Use short imperative summaries, for example `Add mission completion feedback` or `Label scanner demo results`. Keep unrelated changes in separate commits.
