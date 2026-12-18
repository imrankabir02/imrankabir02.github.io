# Mridha Imran Kabir — Portfolio

Personal site for a backend engineer who also ships Android apps and
full-stack products, deployed to GitHub Pages at
**[imrankabir02.github.io](https://imrankabir02.github.io)**.

Built as a static export: no database, no CMS, no runtime API. All content lives
in one typed TypeScript module, and pushing to `main` rebuilds and redeploys.

## Design

Recruiter-first: the top of the page answers "who is this and what does he
build" before any detail.

| Part | What it does |
|---|---|
| Hero + "At a glance" panel | Name, one-line headline, current role, years, main stack, education |
| "What I build" strip | The four work areas (Backend, Android & mobile, Frontend & full-stack, Data & AI) with counts, each a jump link |
| Work, by area | Each area opens with featured projects shown in full; the rest are compact cards with details one click away |
| Experience, Skills, About, Education, Contact | Skills are grouped by the same areas as the work |

Paper-light by default with a dark toggle, Newsreader for display, Inter for
body, JetBrains Mono for metadata, one blueprint-blue accent.

## Stack

- **Next.js 15** (App Router, `output: "export"`)
- **TypeScript**, **Tailwind CSS**
- **lucide-react** for icons
- GitHub Actions → GitHub Pages

Zero runtime JS dependencies beyond React: the scroll reveals, scrollspy, and
theme toggle are plain browser API; the "More detail" toggles are native
`<details>` elements, so they work without JavaScript.

## Editing content

Everything on the page — bio, skills, roles, projects, education, contact —
comes from **`src/data/portfolio.ts`**. Each project has a `category`
(`backend`, `mobile`, `fullstack`, `data`); `featured: true` puts it first and in
full, and `hidden: true` keeps it in the file but off the page. Edit it, commit,
push:

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | Does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Static export to `out/` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |

## Structure

```
src/
├── app/
│   ├── layout.tsx        # fonts, metadata, JSON-LD, pre-paint theme script
│   ├── page.tsx          # section composition
│   └── globals.css       # design tokens (light + dark), reveal, primitives
├── components/
│   ├── sections/         # Hero, Overview, Projects, Experience, Skills, About, Education, Contact
│   └── ui/               # Nav, Section, Reveal, Badge, CategoryIcon, ThemeToggle, Footer
├── data/portfolio.ts     # ← all content lives here
└── lib/utils.ts
```

## Accessibility & robustness

- Content is visible with JavaScript disabled — the reveal animation's hidden
  state is gated behind an `html.js` class set by the boot script.
- `prefers-reduced-motion: reduce` disables reveals entirely rather than leaving
  content stranded at `opacity: 0`.
- Both themes define a full palette; neither inherits colours from the other.
- Semantic landmarks, visible focus rings, `aria-current` on the active nav link.

## Deployment

Push to `main`. CI typechecks, lints, builds, and publishes `out/` to GitHub
Pages. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## License

MIT
