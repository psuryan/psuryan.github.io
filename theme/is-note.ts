import { settings } from "./settings"

/** Every page in content/ is a note, except the few in settings.pages and those the engine generates. */
export const isNoteSlug = (slug: string) =>
  !settings.pages.includes(slug) && slug !== "404" && !/^tags(\/|$)/.test(slug)
