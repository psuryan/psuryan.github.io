import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { installTheme } from "./theme"

// Everything that makes the site look like The Invariant lives in theme/.
const config = installTheme(await loadQuartzConfig())
export default config
export const layout = await loadQuartzLayout()
