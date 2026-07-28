# Images

Drop files in this folder, then reference them from a project's frontmatter in
`src/content/projects/<project>.md`. Nothing else needs changing.

```yaml
cover: /images/zoochosis-cover.jpg
shots:
  - /images/zoochosis-1.jpg
  - /images/zoochosis-2.jpg
  - /images/zoochosis-3.jpg
```

Every project without a `cover` renders a generated panel instead (its initials
over the site's grid motif). That is a designed empty state, so the page is
shippable before a single screenshot exists. Add images one project at a time.

## Sizes

| Slot | Ratio | Recommended | Used for |
|---|---|---|---|
| `cover` | 16:9 | 1600 x 900 | Card thumbnail and the header of the project dialog |
| `shots` | 16:9 | 1600 x 900 | Gallery inside the project dialog, 2 to 3 works best |
| portrait | 3:4 | 900 x 1200 | Hero. Save as `portrait.jpg`, then uncomment the `<img>` in `src/components/Hero.astro` |
| OG card | 1.91:1 | 1200 x 630 | Link previews. Save as `og-cover.jpg`, then uncomment the tag in `src/layouts/Base.astro` |

## Format and weight

- **JPG** for screenshots and photography, quality ~80.
- **WebP** if you can produce it, roughly 30% smaller at the same quality.
- **PNG** only for images with hard UI edges or transparency.
- Keep each file under ~300 KB. These are served straight from `public/` without
  processing, so what you put here is what visitors download.

Covers are `loading="lazy"` except the first two, which load eagerly because
they are above the fold.

## Naming

`<project-slug>-cover.jpg` and `<project-slug>-1.jpg`, `-2`, `-3`. The slug is
the Markdown filename, so `sortica.md` uses `sortica-cover.jpg`.

## What not to put here

Do not use stock photography or unrelated art as a stand-in for gameplay. On a
game portfolio a plausible-looking fake screenshot is worse than no screenshot,
because a reader assumes it is the shipped game. The generated fallback exists
precisely so that placeholder art is never needed.
