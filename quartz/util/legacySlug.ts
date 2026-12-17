import type { FullSlug } from "./path"

// Quartz 4 preserved filename case. Keep those Markdown URLs and RSS item IDs
// only when casing was the entire slug change, never for a custom permalink.
export function legacySlug(path: string | undefined, slug: FullSlug): FullSlug | undefined {
  const original = path
    ?.replace(/\.md$/, "")
    .replace(/\s/g, "-")
    .replace(/&/g, "-and-")
    .replace(/%/g, "-percent")
    .replace(/[?#]/g, "")
  if (original && original !== slug && original.toLowerCase() === slug) {
    return original as FullSlug
  }
}
