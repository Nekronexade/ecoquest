# Contributing to EcoQuest

Thanks for helping make EcoQuest clearer, safer, and more fun to use.

## Development setup

Use Node.js 18.17+ and npm. Run `npm install`, then `npm run dev`. Optional image identification uses `OPENAI_API_KEY` and `OPENAI_MODEL` in an untracked `.env.local`; the app still works in labeled demo mode without them.

## Making changes

- Keep the interface responsive and keyboard accessible.
- Use TypeScript types for application data and validate API inputs and model output.
- Keep secrets server-side. Do not commit `.env.local` or real credentials.
- Clearly label sample data and simulated behavior. Never count a scan as a verified environmental action or invent impact savings.
- Keep content safe and practical; direct users to an adult for sharp, electronic, or hazardous items.
- Update README documentation when implemented behavior changes.

## Before a pull request

Run `npm run typecheck`, `npm run lint`, and `npm run build`. Describe the user-visible change, list checks run, link any related issue, and include screenshots for visual changes. There is no automated test suite configured yet.

## Commits

Use short imperative summaries, for example `Add mission completion feedback` or `Label scanner demo results`. Keep unrelated changes in separate commits.
