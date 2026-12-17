# Vishal's Digital Garden

> “[One] who works with the door open gets all kinds of interruptions, but [they] also occasionally gets clues as to what the world is and what might be important.” — Richard Hamming

This is Vishal's Digital Garden, powered by [Quartz 5](https://quartz.jzhao.xyz/).

## Commands

Use the Node.js version in `.node-version` and npm 10.9.2 or newer. Run `npm ci` to install Quartz and its plugins.

- Preview locally with `npx quartz build --serve`.
- Build the site in `public/` with `npx quartz build`.
- For a manual Netlify upload, build with `NETLIFY=true npx quartz build`. Netlify treats paths as case-insensitive and sets this flag automatically on hosted builds. Other builds keep the old mixed-case links on case-sensitive hosts.
- Run `npm run check` and `npm test` before opening a PR. Prettier leaves Obsidian notes alone so formatting code won't change note line breaks or update dates.
- Use `npx quartz sync` to commit, pull and push changes on the current branch. Netlify publishes `main`, the default branch, to [vishal.wtf](https://vishal.wtf).
- Run `npx quartz upgrade` on a separate branch to pull changes from `upstream/v5`. Review the Netlify deploy preview before merging into `main`.

Edit `quartz.config.yaml` for site settings and layout. The site inherits Quartz's defaults from `quartz.config.default.yaml`. The Explorer and Recent Updates callbacks and the crawler files are registered in `quartz.ts`.

## Content Structure

- `content/Blog/`
- `content/Life/`
- `content/Notes/`
- `content/Projects/`
- `content/Recommendations/`

## Recommendations Taxonomy

Recommendations are organized by category folders with one note per item:

```text
content/Recommendations/
  index.md
  Podcasts/
    index.md
    lenny-podcast.md
    5-questions-to-ask-when-your-product-stops-growing-jason-cohen.md
  Talks/
    index.md
  Blogs/
    index.md
  Books/
    index.md
```

Podcast recommendations use two types:

- `podcast` for show-level recommendations
- `podcast-episode` for episode-level recommendations

Episode notes should link back to their parent podcast note for graph navigation.

## Recommendations Authoring Notes

These conventions are for maintainers and should stay out of reader-facing index pages.

- The inline Obsidian Base in `content/Recommendations/index.md` lists published recommendations newest first. Add a note in its category folder with a `title`, a `date` (YYYY-MM-DD), the `recommendation` tag, and a format tag (`book`, `blog`, `talk`, `podcast`, or `podcast-episode`).
- Add `product`, `leadership`, or `life` to include the note in the corresponding topic views. Other topics still appear in All. Drafts and unlisted notes stay out of the Base.
- Podcast recommendations are split into two kinds:
  - `podcast` for show-level recommendations
  - `podcast-episode` for specific episodes
- Use `content/Recommendations/Podcasts/podcast-template.md` for show-level notes.
- Use `content/Recommendations/Podcasts/podcast-episode-template.md` for episode-level notes.
- Prefer slug-style filenames and set `draft: false` when publishing.

🔗 Read the documentation and get started: https://quartz.jzhao.xyz/
