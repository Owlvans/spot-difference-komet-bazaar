// Pointer and keyboard input: maps board clicks into panel coordinates so
// a difference can be claimed from either picture.
import { PANEL_ORIGINS } from "./panel-renderer.js";
import { PANEL_HEIGHT, PANEL_WIDTH } from "./levels-data.js";

export function boardClickToPanel(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const boardX = ((event.clientX - rect.left) / rect.width) * canvas.width;
  const boardY = ((event.clientY - rect.top) / rect.height) * canvas.height;
  for (let panelIndex = 0; panelIndex < PANEL_ORIGINS.length; panelIndex++) {
    const origin = PANEL_ORIGINS[panelIndex];
    const panelX = boardX - origin.x;
    const panelY = boardY - origin.y;
    if (panelX >= 0 && panelX <= PANEL_WIDTH && panelY >= 0 && panelY <= PANEL_HEIGHT) {
      return { panelIndex, panelX, panelY, boardX, boardY };
    }
  }
  return null;
}

export function bindBoardClicks(canvas, onPanelClick) {
  canvas.addEventListener("pointerdown", (event) => {
    const hit = boardClickToPanel(canvas, event);
    if (hit) onPanelClick(hit);
  });
}

export function bindKeyboard({ onHint, onRestart, onPause }) {
  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (key === "h") onHint();
    else if (key === "r") onRestart();
    else if (key === "escape" || key === "p") onPause();
  });
}
