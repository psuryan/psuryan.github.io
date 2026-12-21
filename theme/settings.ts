/** The few things about the site that are content rather than code. */
export const settings = {
  owner: "psuryan",
  /** Pages that are not notes: they stay out of "Recent", the graph and the header path. */
  pages: ["index", "about/index"],
  /** How many notes the homepage lists under "Recent". */
  recentLimit: 24,
  /** The homepage graph and its menu link appear once the notes have this many links between them. */
  graphMinLinks: 1,
  nav: [
    { text: "Posts", to: "#concepts" },
    { text: "Graph", to: "#graph" },
    { text: "About", to: "about/" },
  ],
  footer: [
    { text: "GitHub", href: "https://github.com/psuryan" },
    { text: "ORCID", href: "https://orcid.org/0000-0002-8619-2976" },
    { text: "LinkedIn", href: "https://www.linkedin.com/in/psuryan" },
    { text: "RSS", to: "index.xml" },
  ] as { text: string; href?: string; to?: string }[],
}
