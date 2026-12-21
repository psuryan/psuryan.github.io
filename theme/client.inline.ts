import { drawGraphs } from "./graph"
import { syncFigures } from "./figures"

// Runs after every page change, including the engine's in-place navigation.
document.addEventListener("nav", () => {
  syncFigures()
  void drawGraphs()
})
