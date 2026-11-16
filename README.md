# Siddat Nesar — Portfolio

Personal portfolio for research and engineering work in machine learning, remote sensing, and sensor systems.

Built with Astro, Tailwind CSS, and TypeScript. The frontend is a static site. AskSid uses a separate Cloudflare Worker with Workers AI; visitors do not download a language model.

## Local setup

Use Node.js 24 LTS and npm. From the project root:

```sh
npm ci
npm run dev
```

Open the local address printed by Astro, normally `http://localhost:4321`. The local AskSid backend allows port 4321. Stop an old dev server if Astro selects another port.

In a second terminal, set up the backend:

```sh
cd workers/ask-sid
npm ci
npx wrangler login
npx wrangler types
npm run dev
```

Wrangler serves the backend at `http://127.0.0.1:8787`. The `/health` endpoint reports its status. Workers AI inference uses your Cloudflare account even during local development and counts against its allowance. Stay on the Free plan for a free-only setup; the free allowance is limited.

## Editing content

| Content | File or folder |
| --- | --- |
| Name, professional role, contact link, GitHub | `src/data/profile.ts` |
| Homepage project summaries, topics, images and links | `src/data/projects.ts` |
| Detailed project writing | `src/pages/projects/` |
| Publication records | `src/data/publications.ts` |
| Experience | `src/data/experience.ts` |
| Teaching | `src/data/teaching.ts` |
| About page | `src/pages/about.astro` |
| Contact form | `src/pages/contact.astro` |
| Theme colors and global styling | `src/styles/global.css` |

All six project pages use `src/layouts/ProjectLayout.astro` for their header, image, reading width, and navigation. `ProjectFigure.astro` handles image sizing and credits. `ProjectResources.astro` renders citations from the publication records. Edit the individual page for its research or engineering explanation.

Keep performance claims tied to their test conditions. The PVY recall and precision values describe infected pixels on the normalized susceptible-only test set; they are not plant-level accuracy. Concept illustrations are identified in their captions.

## Refreshing AskSid

After changing portfolio content, run this from the project root:

```sh
npm run sync:asksid
node scripts/check-internal-links.mjs
```

The first command builds the site and combines structured data with text extracted from built pages. It writes `workers/ask-sid/src/data/portfolio.json`. Restart the local Worker to load that file. Do not edit the generated JSON by hand.

AskSid uses keyword-based passage retrieval and an LLM for its answer. It does not automatically read external papers, PDFs, or new website content at request time. Page edits reach the assistant after this sync and a backend restart or deployment.

The interface remembers up to ten completed exchanges in the current tab, sends at most three previous exchanges per question, and supports Clear to remove the stored conversation. Closing the panel preserves the conversation and unfinished input on that page. Clicking outside it or scrolling the page closes the panel; scrolling within the conversation keeps it open.

## Builds and checks

```sh
npm run build
npm run preview
```

The static output is in `dist/`. Production preview does not enable local AskSid automatically. `PUBLIC_ASKSID_API_URL`, when configured for a build, supplies its endpoint. This is a public URL, not a secret API key.

```sh
npm run check:links
```

Checks built internal page links, downloads, and section anchors. External publications are outside this check.

With the Worker running, these existing integration checks are available:

```sh
node scripts/test-asksid-chat.mjs
node scripts/test-asksid-rate-limit.mjs
```

The chat test uses real inference. The rate-limit test sends intentionally invalid requests without invoking AI. It can briefly consume the local chat request allowance; wait about a minute before normal chat testing.

## Contact form

The contact page submits to Web3Forms. Its access key is a public form identifier rendered into HTML. Keep the receiving address configured with the provider and confirm delivery in your inbox when changing form settings. Do not put private account credentials in source files.

## Hosting

The frontend target is `https://md-sid.github.io`. The Worker configuration disables public `workers.dev` and preview URLs, and its origin allowlist currently accepts local development only. Hosting requires a separate reviewed configuration of the frontend endpoint and backend origins.

The request limiter is approximate and groups requests by IP address. It reduces bursts but is not a strict global or daily AI budget. Shared networks can share a limit. Free service allowances and limits still apply.
