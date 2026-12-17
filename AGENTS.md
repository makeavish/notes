# AGENTS.md — Quartz 5 Digital Garden (vishal.wtf)

## Build & Dev Commands

- **Dev server:** `npx quartz build --serve` (hot-reload at localhost:8080)
- **Build:** `npx quartz build`
- **Type check:** `npm run check` (runs `tsc --noEmit && prettier --check`)
- **Format:** `npm run format` (prettier)
- **Test:** `npm run test` (tsx --test); single test: `npx tsx --test path/to/file.test.ts`

## Architecture

- **Framework:** Quartz 5 (static site generator for Obsidian-style markdown notes)
- **Content:** `content/` — Markdown files with YAML frontmatter (Blog/, Notes/, Projects/, Life/, Recommendations/)
  - `content/Recommendations/` taxonomy:
    - Category landing: `content/Recommendations/index.md`
    - Category folders: `Podcasts/`, `Talks/`, `Blogs/`, `Books/` (each with an `index.md`)
    - One note per recommendation inside category folders
    - Prefer slug-style filenames (e.g., `lenny-podcast.md`)
    - For podcasts, use `podcast` (show-level) and `podcast-episode` (episode-level) tags
    - Use `content/Recommendations/Podcasts/podcast-template.md` for show-level podcast notes
    - Use `content/Recommendations/Podcasts/podcast-episode-template.md` for episode-level notes
    - Episode notes should link to parent podcast notes for graph navigation
    - Avoid slop/fluff in recommendation metadata and copy (for example, do not use generic tags like `evergreen`)
    - Keep authoring/contribution guidance in docs (`README.md`, `AGENTS.md`), not reader-facing index pages
- **Quartz core:** `quartz/` — TypeScript SSG engine (Preact components, unified/remark/rehype plugins)
  - `quartz/components/` — Page rendering, Head, component registry, and browser scripts
  - `quartz/plugins/` — Built-ins, plugin loader, and the site's AI crawler emitter
  - `@quartz-community/*` — npm plugins for Explorer, Graph, Search, and other components
  - `quartz/util/`, `quartz/styles/` — Shared utilities and SCSS styles
- **Config:** `quartz.config.yaml` extends `quartz.config.default.yaml` for plugins, theme and layout. Site callbacks and custom emitters live in `quartz.ts`.

## Code Style

- TypeScript (ESM, `"type": "module"`), Preact for components (not React)
- Prettier for formatting; no semicolons or trailing commas enforced beyond prettier config
- Keep site overrides in `quartz.config.yaml` and `quartz.ts` so upstream defaults can be updated independently.
- Content files: Markdown with YAML frontmatter (`title`, `date`, `tags`, `draft`, `noindex`)
- Use the Node.js version in `.node-version` and npm >=10.9.2. Install with `npm ci`.
