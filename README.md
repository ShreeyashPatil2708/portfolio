# Portfolio

Personal portfolio site for Shreeyash Patil. Static, no backend.

Built with Astro and Tailwind CSS. Builds to plain HTML and CSS, with a small
inline script for the mobile menu. Light theme only.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:4321

## Commands

| Command           | What it does                        |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Dev server with hot reload          |
| `npm run build`   | Production build into `dist/`       |
| `npm run preview` | Serve the built `dist/` locally     |
| `npm run check`   | Type check the Astro and TypeScript |

## Editing content

All content lives in one file: `src/data/content.ts`.

Experience, projects, open source, certifications, links and the resume URL are
all there. You do not need to touch any component to update the site.

To add a project, append an object to `featuredProjects` (large cards) or
`otherProjects` (compact grid). Fields:

- `status`: one of `'Live'`, `'Completed'`, `'In progress'`
- `repo`: GitHub URL, or `null` to hide the GitHub link
- `extraLinks`: optional `[{ label, href }]` for extra repos, as Kestrel uses
- `link`: external site URL, or `null`
- `tech`: array of short tag strings
- `body`: array of paragraphs
- `bullets`: optional array of bullet points

Set `RESUME_S3_URL` at the top of the file to the S3 link for your resume PDF.
The Resume buttons in the nav, hero and Contact section all read from it and
open in a new tab.

## Deploy to Cloudflare (Workers, static assets)

The site is static, so it deploys as an assets-only Worker. `wrangler.jsonc`
points Cloudflare at `dist/` and sets `not_found_handling` to serve `404.html`.
There is no Worker script, so no server code runs.

Through the dashboard:

1. Push this repo to GitHub.
2. Cloudflare dashboard, Workers and Pages, Create, connect the GitHub repo.
3. Set:
   - Project name: `portfolio` (must match `name` in `wrangler.jsonc`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
4. Deploy.

Every push to `main` redeploys. `.nvmrc` pins Node 22 so the build does not
fall back to an older default.

From the CLI instead:

```bash
npx wrangler login
npm run build
npx wrangler deploy
```

Check the config without deploying:

```bash
npx wrangler deploy --dry-run
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. vercel.com, Add New, Project, import the repo.
3. Vercel detects Astro. Confirm:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

Via the CLI instead:

```bash
npx vercel          # preview deploy
npx vercel --prod   # production deploy
```

## Before going live

Set `site` in `astro.config.mjs` to your real domain. It is used for absolute
URLs in the build.

Set `RESUME_S3_URL` in `src/data/content.ts` if the resume PDF ever moves.
