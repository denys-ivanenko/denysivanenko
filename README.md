# Denys Ivanenko - portfolio

A single-page static site built with [Astro](https://astro.build). Every project,
metric and skill claim traces back to `D:\Projects\CVMaker\MASTER_EXPERIENCE.md`,
which stays the single source of truth.

## Running it

**Easiest: double-click `dev.cmd`.** It opens the site at <http://localhost:4321>,
installs dependencies on first run, and puts Node on PATH itself. Ctrl+C stops it.

`build.cmd` does the same for a production build: it writes `dist/`, then serves
it so you can check the real build before uploading.

If you prefer npm directly:

```bash
npm install      # once
npm run dev      # http://localhost:4321
npm run build    # static output into dist/
npm run preview  # serve the built dist/ locally
```

Node lives at
`%LOCALAPPDATA%\Microsoft\WinGet\Packages\OpenJS.NodeJS.LTS_Microsoft.Winget.Source_8wekyb3d8bbwe\node-v24.18.0-win-x64`.
A newly opened terminal finds `node` and `npm` on its own; a terminal that was
already open when Node was installed will not. Restart it, or use `dev.cmd`.

> `dev.cmd` and `build.cmd` must keep **CRLF line endings**. With LF-only endings
> cmd.exe mis-parses batch files and drops characters off the start of lines.

## Structure

One page, six sections, each a separate component so nothing is a wall of markup.

```
src/
  pages/index.astro        the page: Nav, Hero, Metrics, Work, Experience, Stack, Contact
  layouts/Base.astro       head, fonts, ambient background, scroll-reveal script
  components/
    Nav.astro              sticky single-line nav
    Hero.astro             asymmetric split, portrait slot
    Metrics.astro          four headline numbers
    Work.astro             project cards + one <dialog> per project
    ProjectCover.astro     cover image, with a generated fallback
    Experience.astro       nine studios, sticky company rail
    Stack.astro            disciplines + the three-tier tool matrix
    Contact.astro          contact channels and footer
    Icon.astro             inlines a Phosphor icon at build time
  content/projects/*.md    one file per project (20)
  data/                    site.ts, experience.ts, skills.ts
  styles/global.css        design tokens and the three locks
```

`index.html` in the project root is the original reference mockup. It is not part
of the build and nothing loads it; keep or delete it as you like.

## Editing content

| What | Where |
|---|---|
| Name, contact, positioning, the four headline metrics | `src/data/site.ts` |
| Employment history, education, languages | `src/data/experience.ts` |
| Discipline lists, tool matrix | `src/data/skills.ts` |
| A project | `src/content/projects/<slug>.md` |
| Which projects are large cards | `featured: true` in a project's frontmatter |
| Card order | `order:` (higher = more recent, never displayed) |

Adding a project is one new `.md` file. The schema in `src/content.config.ts`
validates it, so the build fails loudly on a missing or misspelled field.

## Adding images

See `public/images/README.md`. Short version: drop a file in `public/images/`,
then point at it from the project's frontmatter.

```yaml
cover: /images/zoochosis-cover.jpg
shots:
  - /images/zoochosis-1.jpg
  - /images/zoochosis-2.jpg
```

Projects with no `cover` render a generated panel (their initials over the site's
grid motif) rather than a broken image, so the page works before any screenshot
exists. Add them one project at a time.

Still to add: a portrait at `public/images/portrait.jpg` (uncomment the `<img>` in
`Hero.astro`), and an OG card at `public/images/og-cover.jpg` (uncomment the tag
in `Base.astro`).

## Design system

Dark, one accent, brand carried over from the reference mockup.

- **Type** Bebas Neue (display), Outfit (body), JetBrains Mono (labels and data),
  all self-hosted through Fontsource. No Google Fonts `<link>`.
- **Icons** Phosphor, bold weight, one family, inlined at build. Never hand-drawn.
- **Theme lock** one dark theme. No section inverts to light.
- **Colour lock** exactly one accent (`--lime`). Facet tags are neutral; lime is
  reserved for numbers, primary actions and active state. Do not add a second
  accent for a new tag type.
- **Shape lock** radius scale `--r-lg` 16 (cards, dialog), `--r-md` 10 (media),
  `--r-sm` 6 (tags, buttons).
- **No em-dashes.** Anywhere in visible copy. Use a spaced hyphen, a comma or a
  full stop. This is checked by eye at build; if you paste copy in from elsewhere,
  strip them.
- **Motion** one behaviour: a scroll reveal driven by IntersectionObserver, gated
  on a `.js` class so content is visible if scripting fails. Anchor navigation
  reveals the target instantly. Everything collapses under
  `prefers-reduced-motion`.

## Content rules carried from MASTER_EXPERIENCE.md

These survived from the CV project and should survive future edits:

- **No dates anywhere.** The CV carries the chronology.
- **First person throughout.**
- **Social casino is named plainly** and never blurred toward real-money iGaming.
- **Work authorization is Poland-only.** Never "EU work authorization".
- **"Product Owner" is banned wording.** It was CV phrasing, not a role held.
- **Clapperheads prints as "Lead Game Designer & Producer".** Bare "Producer" is
  banned there; the production role was de facto, not a formal contract.
- **Zoochosis has 12 boss encounters** (8 at release, 4 post-release), and the
  console credit is "contributed to", never "shipped on".
- **D.E.S.P.A. reached a public Steam playtest**, never "released". Ability
  synergies belong to OuMua, not D.E.S.P.A. Its AI is bot AI, not enemy AI.
- **Personal projects are never presented as employment**, and the indie projects
  are described by genre because the titles are working titles.
- **Tense per personal project:** cleaning simulator active, CRPG prototype
  paused, co-op horror discontinued.
- **Large metrics travel with their mechanism.** The Sortica d1 figure always
  carries "cumulative across many experiments, ~1.5 months, from a 20% baseline".
- **DECIMATED's large map is unquantified** while the public LinkedIn entry states
  a different player count.

## Deploying

`npm run build` produces a static `dist/`. Any static host works: Cloudflare
Pages, Netlify, Vercel or GitHub Pages, with build command `npm run build` and
output directory `dist`.

Set the real domain in `astro.config.mjs` (`site`) and `public/robots.txt` before
the first deploy, so canonical URLs, the sitemap and Open Graph tags point at the
right host.
