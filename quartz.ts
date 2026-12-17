import type { ExplorerOptions } from "@quartz-community/explorer"
import type { RecentNotesOptions } from "@quartz-community/recent-notes"
import { componentRegistry } from "./quartz/components/registry"
// @ts-expect-error Quartz bundles .inline.ts files as browser scripts.
import gardenExplorer from "./quartz/components/scripts/gardenExplorer.inline"
import { AICrawlerFiles } from "./quartz/plugins/emitters/aiCrawlerFiles"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"

// Netlify treats paths as case-insensitive. A mixed-case redirect would shadow the real page.
const preserveCaseAliases = process.env.NETLIFY !== "true"
componentRegistry.setOptionOverrides("@quartz-community/alias-redirects", {
  enableCaseRedirects: preserveCaseAliases,
})

// The explorer serializes this function for the browser, so keep it self-contained.
componentRegistry.setOptionOverrides("@quartz-community/explorer", {
  sortFn: (a, b) => {
    if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1
    if (a.isFolder) {
      return (a.displayName ?? "").localeCompare(b.displayName ?? "", undefined, {
        numeric: true,
        sensitivity: "base",
      })
    }
    const dateA = typeof a.data?.date === "string" ? Date.parse(a.data.date) : 0
    const dateB = typeof b.data?.date === "string" ? Date.parse(b.data.date) : 0
    return dateB - dateA
  },
} satisfies Partial<ExplorerOptions>)

componentRegistry.setOptionOverrides("@quartz-community/recent-notes", {
  filter: (page) => page.slug !== "index" && !page.frontmatter?.noindex,
} satisfies Partial<RecentNotesOptions>)

const config = await loadQuartzConfig()
config.plugins.transformers.push({
  name: "GardenExplorer",
  externalResources: () => ({
    js: [{ loadTime: "afterDOMReady", contentType: "inline", script: gardenExplorer }],
  }),
})
config.plugins.emitters.push(AICrawlerFiles({ emitLegacyMirrors: preserveCaseAliases }))
export default config
export const layout = await loadQuartzLayout()
