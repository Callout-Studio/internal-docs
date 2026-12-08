// The texts and links of this site. Everything else, the look, the components
// and how they are placed, is Callout-Studio/docs-theme's: theme/site.ts there.
// assemble.mjs copies that theme next to this file.

import { createSite } from "./theme/site"

const repository = "Callout-Studio/obsidian"

const site = await createSite({
  repository,
  branch: "master",
  ogImage: {
    heading: "How it works, and why.",
    text: "The internal docs of Callout Studio: its mechanisms, its data flow, and every place a change has to land.",
  },
  hideChapterTables: false,
  graphTitle: "Map of the internals",
  notFound: {
    siteName: "the internal docs",
    surprise: "https://www.youtube.com/watch?v=xMHJGd3wwZk",
  },
  railReplacesHelp: true,
  rail: {
    title: "Contribute",
    links: [
      { text: "Contributing guide", href: `https://github.com/${repository}/blob/master/docs/CONTRIBUTING.md`, icon: "pullRequest" },
      { text: "Public API", href: `https://github.com/${repository}/blob/master/docs/API.md`, icon: "file" },
      { text: "Browse the source", href: `https://github.com/${repository}/tree/master/src`, icon: "code" },
    ],
  },
  hero: {
    eyebrow: "Callout Studio internal docs",
    title: "How it works,",
    titleAccent: "and why.",
    lead: "What happens underneath, and why the code looks the way it does. For anyone about to change it, or preparing a pull request.",
    primary: { text: "Start reading", href: "./01-overview" },
    secondary: { text: "View the source", href: "https://github.com/Callout-Studio/obsidian", icon: "github" },
    image: "core-loop.svg",
  },
})

export default site.config
export const layout = site.layout
