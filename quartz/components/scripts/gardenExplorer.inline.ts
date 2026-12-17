import type { ContentDetails } from "../../plugins/types"

async function showExplorerDates() {
  const index: Record<string, ContentDetails> = await fetchData
  // The Explorer builds its tree asynchronously using the same content index.
  requestAnimationFrame(() => {
    const base = document.body.dataset.basepath ?? ""
    for (const link of document.querySelectorAll<HTMLAnchorElement>(".explorer .nav-file-title")) {
      const slug = decodeURI(link.pathname.slice(base.length + 1))
      const date = index[slug]?.explorerDate
      if (typeof date === "string") link.dataset.date = date
    }
  })
}

document.addEventListener("nav", showExplorerDates)
document.addEventListener("render", showExplorerDates)

// In WebKit the toggle can still be hidden when the plugin checks its visibility
// during navigation. Use the layout breakpoint to close the drawer consistently.
const mobileLayout = matchMedia("(max-width: 800px)")
function resetExplorer() {
  const mobile = mobileLayout.matches
  for (const explorer of document.querySelectorAll(".explorer")) {
    explorer.classList.toggle("collapsed", mobile)
    for (const toggle of explorer.querySelectorAll(".explorer-toggle")) {
      toggle.setAttribute("aria-expanded", String(!mobile))
    }
  }
  document.documentElement.classList.remove("mobile-no-scroll")
}
mobileLayout.addEventListener("change", resetExplorer)
document.addEventListener("nav", () => {
  if (mobileLayout.matches) resetExplorer()
})
