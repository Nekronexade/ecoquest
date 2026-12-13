# ECO QUEST

### Turn Waste Into Wonder!

**Team:** F1 gang  
**Project creator:** Nilaya Dahal

ECO QUEST is a sustainability learning experience that helps people explore everyday waste, discover practical reuse ideas, learn sorting habits, and track their learning through small interactive activities.

## The problem

Climate change is driven primarily by greenhouse gas emissions. The way products are made, transported, and discarded uses resources and energy, while unmanaged waste can pollute air, soil, and water. When the principles of **Reduce, Reuse, Recycle (3R)** are hard to understand or practice, useful materials may be thrown away and avoidable pollution can increase.

## Who is affected

Pollution and climate change affect communities worldwide. Risks can be greater for people living near dumpsites or polluted waterways, waste collectors and recycling workers, and households with limited access to dependable waste services. Young people and future generations will also experience the long-term effects of climate change and resource loss.

## How ECO QUEST helps

ECO QUEST makes sustainability easier to explore through material sorting guidance, reuse instructions, eco missions, and short quizzes. Users can track their learning and self-reported activities with XP and milestones. The project aims to encourage informed everyday choices; it does not claim to verify recycling or solve climate change.

## Features

- **Home:** greeting, level progress, XP, streak, mission shortcuts, and leaderboard preview.
- **Waste scanner:** sample items, image upload, optional camera capture, category correction, reuse suggestions, sorting tips, and safety notes.
- **Reuse ideas:** material-based projects with step-by-step procedures. Completing a project records a self-reported action, awards XP, and shows an approximate NPR sale-price range.
- **Eco missions:** Reuse, Recycle, and Learn activities with instructions, materials, difficulty, estimated time, and XP.
- **Quick quiz:** multiple-choice questions, immediate explanations, saved scores, and XP rewards.
- **Leaderboard:** weekly and all-time views with sample players identified as demo users.
- **Global activity globe:** an interactive, illustrated globe with selectable sample explorers. Locations and scores are fictional demo data; the app does not collect player locations or connect a global player network.
- **My impact:** locally recorded scans, self-reported reuse actions, learning milestones, and weekly activity.
- **My profile and themes:** editable profile, badges, progress reset, and saved light/dark theme preference.
- **Offline eco helper:** a local, rule-based guide for common sorting and reuse questions. It works without a network or AI model and does not replace local waste guidance.
- **Portable build:** the root `index.html` includes the standalone app styles and JavaScript in one file.

## Application flow

```mermaid
flowchart TD
    A[Open ECO QUEST] --> B[Home dashboard]
    B --> C{Choose an activity}
    C --> D[Waste scanner]
    C --> E[Eco missions]
    C --> F[Quick quiz]
    C --> G[Leaderboard]
    C --> H[My impact and profile]
    D --> I[Select sample, upload, or camera]
    I --> J[Review suggested material]
    J --> K[Check sorting and reuse guidance]
    K --> L[Explore a project and instructions]
    L --> M{Complete project?}
    M -->|Yes| N[Record self-reported action and award XP]
    N --> O[Show approximate NPR price range]
    M -->|Later| P[Continue exploring]
    E --> Q[Read and complete a mission]
    Q --> R[Update XP and activity]
    F --> S[Answer quiz and save score]
    R --> T[Save progress in this browser]
    S --> T
    O --> T
    T --> H
```

The leaderboard includes a second interactive globe view. Its sample players are illustrative content rather than real people or synchronized activity.

## Technology

The portable app uses HTML, CSS custom properties, and vanilla JavaScript. The optional Next.js App Router application uses React, TypeScript, Tailwind CSS, Framer Motion, Recharts, Lucide React, Zod, and the OpenAI Node SDK. The vision API runs server-side; API keys must never be placed in browser code.

## Run locally

### Portable standalone version

Open `index.html` in a modern browser, or extract `EcoQuest-Portable.zip` and open the included `index.html`. No package installation is needed. Progress is saved in that browser only.

To test camera access over HTTP, run this from the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`. Camera access depends on browser permissions; sample and upload options are also available.

### Rebuild the portable version

After changing `index.template.html`, `app.css`, or `app.js`, run:

```bash
node build-standalone.mjs
```

Share the regenerated root `index.html` or portable ZIP.

### Next.js development version

Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Available checks are `npm run typecheck`, `npm run lint`, and `npm run build`.

## AI and demo behavior

The standalone scanner provides a demo suggestion based on the selected sample or uploaded filename. It does not analyze image pixels and does not upload the image. Users can correct the suggested category manually.

The portable eco helper also runs entirely in the browser. It matches common topics to built-in guidance; it is not a locally running language model and does not send questions to a service.

The Next.js API route at `src/app/api/identify/route.ts` can use an OpenAI vision model when configured. Copy `.env.example` to `.env.local` and provide server-side settings:

```env
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-4o-mini
```

Restart the dev server after changing environment values. Without a key, the API uses its labeled demo fallback. Do not commit `.env.local` or expose secrets.

## Data and estimate limitations

Profile and activity progress use browser `localStorage`; there are no user accounts, cloud sync, or shared live leaderboard. A different browser or computer has separate progress. A scan is exploratory activity, not proof of recycling, and completing a reuse project is self-reported.

NPR sale-price ranges are rough examples, not quotes, profit estimates, or promises of a buyer. Actual value depends on materials, labor, quality, buyer, and location. The demo CO2e estimate uses a simple illustrative factor and is not measured or verified environmental impact.

## Hosting

The standalone build can be hosted as a static site, including with GitHub Pages. Publish the generated root `index.html`; the GitHub file preview (`blob` or `raw`) is not the deployed website. GitHub Pages setup is documented in [GitHub's publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). The optional Next.js API requires a server-capable host and server-side environment variables.

## Project structure

```text
index.html                 Self-contained portable app
index.template.html        Portable HTML source shell
app.css                    Standalone themes and responsive styles
app.js                     Standalone interactions and local persistence
build-standalone.mjs       Single-file build script
EcoQuest-Portable.zip      Portable download package
START-HERE.txt             Quick start instructions
src/app/                   Next.js pages, layout, and styles
src/app/api/identify/      Optional server-side vision endpoint
.env.example               Optional API configuration template
```

## Screenshots

Add screenshots of the finished application here when available.

## Contributors and credits

- **Project creator:** Nilaya Dahal
- **Team:** F1 gang
- **AI collaborators:** Gemini, ChatGPT, and OpenAI Codex are credited for assistance with ideation, implementation, debugging, and documentation.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Keep demo behavior clearly labeled, avoid unsupported environmental claims, and run relevant checks before submitting changes.

## License

No license has been selected yet. All rights remain with the project owner until a license is added.
