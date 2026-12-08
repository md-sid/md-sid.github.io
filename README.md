# Siddat Nesar | Portfolio

My work in applied machine learning, remote sensing, language models, and embedded sensing. The site also includes publications, teaching, and AskSid, a chat assistant that answers questions using the portfolio’s content.

[Visit the portfolio](https://md-sid.github.io/) · [Publications](https://md-sid.github.io/publications/) · [Teaching](https://md-sid.github.io/teaching/) · [Contact](https://md-sid.github.io/contact/)

## Selected work

- [Potato Virus Y detection](https://md-sid.github.io/projects/pvy-detection/): Detecting crop disease from drone-based hyperspectral imagery.
- [Soil pH estimation](https://md-sid.github.io/projects/soil-ph-estimation/): Estimating soil properties from satellite imagery and evaluating how well models transfer across fields.
- [Large language models for recommender systems](https://md-sid.github.io/projects/llm-recommendation/): A coauthored review of how language models support recommendation.

## Local development

The site uses Astro, Tailwind CSS, and TypeScript. Use Node.js 24 to match the GitHub Actions build.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Run `npm run build:release` to build the site and validate internal links, then `npm run preview` to review the production build.

## Updating the site

| Content | Source |
| --- | --- |
| Profile and introduction | [`src/data/profile.ts`](src/data/profile.ts) |
| Projects | [`src/data/projects.ts`](src/data/projects.ts) and [`src/pages/projects/`](src/pages/projects/) |
| Publications | [`src/data/publications.ts`](src/data/publications.ts) |
| Experience and teaching | [`src/data/experience.ts`](src/data/experience.ts) and [`src/data/teaching.ts`](src/data/teaching.ts) |

[GitHub Actions](.github/workflows/deploy-pages.yml) publishes `main` to GitHub Pages. The workflow reads `PUBLIC_ASKSID_API_URL` from the repository’s Actions variables.

AskSid runs in a [Cloudflare Worker](workers/ask-sid/). After changing site copy, run `npm run sync:asksid` from the repository root and commit the generated content. To publish that content for AskSid, run `npx wrangler deploy` from `workers/ask-sid`.
