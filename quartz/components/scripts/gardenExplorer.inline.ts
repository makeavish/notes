import type { ContentDetails } from "../../plugins/types"

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

async function showExplorerDates() {
  const index: Record<string, ContentDetails> = await fetchData
  // The Explorer builds its tree asynchronously using the same content index.
  requestAnimationFrame(() => {
    const base = document.body.dataset.basepath ?? ""
    for (const link of document.querySelectorAll<HTMLAnchorElement>(".explorer .nav-file-title")) {
      const slug = decodeURI(link.pathname.slice(base.length + 1))
      const date = index[slug]?.date
      if (date) link.dataset.date = dateFormat.format(new Date(date))
    }
  })
}

document.addEventListener("nav", showExplorerDates)
document.addEventListener("render", showExplorerDates)

// The plugin picks a layout on navigation. On resize, an expanded desktop tree would
// otherwise cover the entire article when the same tree becomes the mobile drawer.
matchMedia("(max-width: 800px)").addEventListener("change", ({ matches: mobile }) => {
  for (const explorer of document.querySelectorAll(".explorer")) {
    explorer.classList.toggle("collapsed", mobile)
    for (const toggle of explorer.querySelectorAll(".explorer-toggle")) {
      toggle.setAttribute("aria-expanded", String(!mobile))
    }
  }
  document.documentElement.classList.remove("mobile-no-scroll")
})
