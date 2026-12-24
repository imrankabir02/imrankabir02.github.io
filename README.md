# Mridha Imran Kabir — Portfolio

Personal site for a backend engineer who also ships Android apps and
full-stack products, deployed to GitHub Pages at
**[imrankabir02.github.io](https://imrankabir02.github.io)**.

Built as a static export: no database, no CMS, no runtime API. All content lives
in one typed TypeScript module, and pushing to `main` rebuilds and redeploys.

## Design

An illustrated river bank with one electric wire running down the page. The
switch on the pole is load shedding: it is the dark mode, and a lantern follows
the scroll. Every area has one thing to try: unplug a queue worker, scroll
through MoneyOS on a phone, look for an illegal chess move, forge a signed
licence, drag across seven years of electricity demand.

The wire sticks with `position: sticky`, so scrolling runs no script; motion is
transform and opacity only, and `prefers-reduced-motion` turns it off.

### The earlier version

The paper-coloured site that was live until 23 December 2026 is kept, unchanged,
on the branch **`archive/portfolio-v1-paper`** (commit `d8ab043`). To bring it back:

```bash
git checkout main && git pull
git rm -rq . && git checkout origin/archive/portfolio-v1-paper -- .
git commit -m "Restore the paper version" && git push
```

## Stack

- **Next.js 15** (App Router, `output: "export"`)
- **TypeScript**, **Tailwind CSS**
- **lucide-react** for icons
- GitHub Actions → GitHub Pages

The home page is plain HTML, CSS and JavaScript with no framework at runtime:
`npm run build` exports the app pages with Next.js, then `scripts/home/build.mjs`
writes `out/index.html`. `/moneyos` and `/triptrack` are Next.js pages.

## Editing content

Everything on the page — bio, skills, roles, projects, education, contact —
comes from **`src/data/portfolio.ts`**. Each project has a `category`
(`backend`, `mobile`, `fullstack`, `data`); `featured: true` puts it
first, and `hidden: true` keeps it off the page. This repo is public, so keep the text
of a project that should stay private somewhere else. Edit it, commit,
push:

```bash
npm install
npm run dev        # the app pages, http://localhost:3000/moneyos
npm run build && npx serve out   # the whole site, home page included
```

| Script | Does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Static export to `out/` |
| `npm run home` | Rebuilds only the home page into `out/` |
| `node scripts/home/perft.mjs` | Checks the chess rules against published move counts |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |

## Structure

```
home/index.html           # home page markup, filled in by the build script
public/home/              # its CSS, JS, fonts, images and power.csv
scripts/home/             # build.mjs, scene.mjs (the drawing), perft.mjs
src/
├── app/                  # layout and the /moneyos and /triptrack pages
├── components/ui/        # AppPageHeader, ThemeToggle, Footer
└── data/portfolio.ts     # ← all content lives here
```

## Accessibility & robustness

- All text and project details are in the HTML, readable without JavaScript.
- `prefers-reduced-motion: reduce` turns the motion off.
- Both themes define a full palette; neither inherits colours from the other.
- Semantic landmarks, visible focus rings.

## Deployment

Push to `main`. CI typechecks, lints, builds, and publishes `out/` to GitHub
Pages. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## License

MIT
