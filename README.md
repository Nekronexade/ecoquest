# ECO QUEST

### Turn Waste Into Wonder!

**Team:** 28: F1 gang  
**Project creator:** Nilaya Dahal, Saugat Tiwari, Shreyash Aryal

ECO QUEST is a sustainability learning experience that helps people explore everyday waste, discover practical reuse ideas, learn sorting habits, and track their learning through small interactive activities.

## The problem

Climate change is driven primarily by greenhouse gas emissions. The way products are made, transported, and discarded uses resources and energy, while unmanaged waste can pollute air, soil, and water. When the principles of **Reduce, Reuse, Recycle (3R)** are hard to understand or practice, useful materials may be thrown away and avoidable pollution can increase.

## Who is affected

Pollution and climate change affect communities worldwide. Risks can be greater for people living near dumpsites or polluted waterways, waste collectors and recycling workers, and households with limited access to dependable waste services. Young people and future generations will also experience the long-term effects of climate change and resource loss.

## How ECO QUEST helps

ECO QUEST makes sustainability easier to explore through material sorting guidance, reuse instructions, eco missions, and short quizzes. Users can track their learning and self-reported activities with XP and milestones. The project aims to encourage informed everyday choices; it does not claim to verify recycling or solve climate change.

## Features

The feature list below describes the root portable app (`index.html`), which is the recommended build for downloading and demoing. The optional Next.js app is a separate implementation and does not yet mirror every portable feature.

- **Home:** greeting, level progress, XP, streak, mission shortcuts, and leaderboard preview.
- **Waste scanner:** sample items, image upload, optional camera capture with an animated scan reticle, category correction, reuse suggestions, sorting tips, and a self-reported Capture & Sort encounter.
- **Reuse ideas:** material-based projects with step-by-step procedures. Completing a project records a self-reported action, awards XP, and shows an approximate NPR sale-price range.
- **Eco missions:** Reuse, Recycle, and Learn activities with instructions, materials, difficulty, estimated time, and XP.
- **Eco-Dex:** seven original inline SVG eco-creatures linked to waste categories. Unfound spirits appear as silhouettes; unique scans, sorting missions, reuse projects, and demo radar drops unlock creatures and evolve them through three stages.
- **Eco-Radar:** interactive nearby demo drops with simulated check-ins and XP. Optional browser geolocation centers the demo radar for that session; it does not locate real services or save coordinates.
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
    C --> U[Eco-Dex collection]
    C --> V[Eco-Radar demo drops]
    D --> I[Select sample, upload, or camera]
    I --> J[Review suggested material]
    J --> K[Check sorting and reuse guidance]
    K --> W[Capture and sort]
    W --> X[Unlock or evolve eco-creature]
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
    V --> Y[Claim simulated spot and bonus XP]
    Y --> X
    X --> T
    O --> T
    T --> H
```

The leaderboard includes a second interactive globe view. Its sample players are illustrative content rather than real people or synchronized activity.

The Eco-Dex keeps per-creature unique encounter keys in local progress. Each species appears after its first encounter and evolves at three and six unique item or activity encounters. Eco-Radar claim rewards are also saved locally and cannot be claimed twice from the same profile.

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

Profile, XP, Eco-Dex evolutions, claimed Eco-Radar drops, and activity progress use browser `localStorage`; there are no user accounts, cloud sync, or shared live leaderboard. A different browser or computer has separate progress. A scan is exploratory activity, not proof of recycling, and completing a reuse project or simulated radar check-in is self-reported demo activity.

Eco-Radar uses fictional activity pins. If the user explicitly grants browser location access, the browser coordinates are held in memory only to center the simulated radar and calculate approximate distances; they are not uploaded or persisted. Without location permission, Demo Neighborhood works as the default.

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

<img width="1903" height="875" alt="Screenshot 2026-12-13 153814" src="https://github.com/user-attachments/assets/2ac5c68c-7f48-4bd6-99bf-09c50c156db5" />
<img width="1917" height="856" alt="Screenshot 2026-12-13 154314" src="https://github.com/user-attachments/assets/14817f26-b605-4925-9801-4fc0fa3a05cd" />
<img width="1180" height="702" alt="Screenshot 2026-12-13 154250" src="https://github.com/user-attachments/assets/05cd7d1d-1bea-47c6-9f6e-dd336832adb8" />
<img width="1306" height="807" alt="Screenshot 2026-12-13 154227" src="https://github.com/user-attachments/assets/c9fbfa6e-ed0b-4d53-8f4c-8903833e4f76" />
<img width="1372" height="727" alt="Screenshot 2026-12-13 154210" src="https://github.com/user-attachments/assets/5ef54499-95ca-487f-b6ab-2686b175d413" />
<img width="1408" height="736" alt="Screenshot 2026-12-13 154134" src="https://github.com/user-attachments/assets/bbd9ab3f-4293-4e58-9a86-a09cc8ee58c0" />
<img width="662" height="787" alt="Screenshot 2026-12-13 154110" src="https://github.com/user-attachments/assets/7ea8a13b-1c23-417f-b67d-ae6dff32b373" />
<img width="1440" height="757" alt="Screenshot 2026-12-13 154051" src="https://github.com/user-attachments/assets/e05afebf-95d8-4328-be47-78223ad32117" />
<img width="1427" height="707" alt="Screenshot 2026-12-13 154028" src="https://github.com/user-attachments/assets/d323a3ce-128f-4af5-a0ee-e0027f505dd3" />

https://drive.google.com/file/d/1oDTRRWj0OEzgWzWkAI1LVHKpA0lPAC_N/view?usp=drive_link


## Contributors and credits

- **Project creator:** Nilaya Dahal, Saugat Tiwari, Shreyash Aryal
- **Team:** 28: F1 gang
- **AI collaborators:** Gemini, ChatGPT, and OpenAI Codex are credited for assistance with ideation, implementation, debugging, and documentation.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Keep demo behavior clearly labeled, avoid unsupported environmental claims, and run relevant checks before submitting changes.

## License

No license has been selected yet. All rights remain with the project owner until a license is added.
