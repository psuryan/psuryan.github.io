import type { QuartzConfig } from "../quartz/cfg"
import { frameRegistry } from "../quartz/components/frames"
import { FigureFiles } from "./figure-files"
import { InvariantFrame } from "./frame"
import { InvariantMarkdown } from "./markdown"

// The engine checks frame names while it loads the config, so this has to happen on import.
frameRegistry.register(InvariantFrame.name, InvariantFrame, "theme")

/** Adds the Markdown extras and the interactive figures to the Quartz engine. */
export function installTheme(config: QuartzConfig): QuartzConfig {
  config.plugins.transformers.push(InvariantMarkdown())
  config.plugins.emitters.push(FigureFiles())
  return config
}
