// Komet Bazaar — entry point. Wires state, renderer, HUD, input and sound
// into the three-scene spot-the-difference hunt.
import {
  applyFind, applyWrongClick, createGameState, judgePanelClick,
  remainingCount, requestHint, startLevel, tickClock,
} from "./game-state.js";
import { PANEL_ORIGINS, renderBoard } from "./panel-renderer.js";
import { grabHudElements, showToast, syncHud } from "./hud-controller.js";
import { bindBoardClicks, bindKeyboard } from "./input-handler.js";
import {
  playFoundChime, playGameOverTone, playHintShimmer,
  playLevelFanfare, playWrongThud,
} from "./audio-synth.js";
import { LEVELS } from "./levels-data.js";

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const els = grabHudElements();
const overlay = document.getElementById("overlay");
const overlayKicker = document.getElementById("overlay-kicker");
const overlayTitle = document.getElementById("overlay-title");
const overlayText = document.getElementById("overlay-text");
const overlayButton = document.getElementById("overlay-button");

const state = createGameState();
let clockFrozen = false;

function loadBestScore() {
  try {
    const best = Number(localStorage.getItem("komet-bazaar-best") || 0);
    if (best > 0) els.bestScore.textContent = `★ best ${best.toLocaleString("en-US")}`;
    return best;
  } catch {
    return 0;
  }
}

function saveBestScore() {
  try {
    if (state.score > loadBestScore()) {
      localStorage.setItem("komet-bazaar-best", String(state.score));
      loadBestScore();
    }
  } catch {
    // Storage is a bonus; the hunt never depends on it.
  }
}

function showOverlay(kicker, title, text, buttonLabel) {
  overlayKicker.textContent = kicker;
  overlayTitle.textContent = title;
  overlayText.textContent = text;
  overlayButton.textContent = buttonLabel;
  overlay.hidden = false;
}

function hideOverlay() {
  overlay.hidden = true;
}

function announcePhaseEnd(timeBonus) {
  saveBestScore();
  if (state.phase === "level-complete") {
    playLevelFanfare();
    showOverlay(
      `LEVEL ${state.levelIndex + 1} COMPLETE ✦`,
      "Every difference found!",
      `${state.level.title} cleared with ${Math.ceil(state.secondsLeft)}s to spare.\n` +
        `Time bonus +${timeBonus} · Score ${state.score.toLocaleString("en-US")}`,
      `Next: ${LEVELS[state.levelIndex + 1].title} →`,
    );
  } else if (state.phase === "won") {
    playLevelFanfare();
    showOverlay(
      "🏆 GRAND CHAMPION OF THE BAZAAR",
      "All 25 differences found!",
      `Final score ${state.score.toLocaleString("en-US")} · best streak ×${state.bestStreak}` +
        ` · ${state.mistakes} wrong clicks`,
      "Play again ↻",
    );
  } else if (state.phase === "game-over") {
    playGameOverTone();
    showOverlay(
      "⏰ TIME'S UP",
      `${remainingCount(state)} still hiding…`,
      `You found ${state.found.size} of ${state.level.differences.length} in ` +
        `${state.level.title}.\nScore ${state.score.toLocaleString("en-US")}`,
      "Try this scene again ↻",
    );
  }
}

function handlePanelClick({ panelIndex, panelX, panelY, boardX, boardY }) {
  if (state.phase !== "playing") return;
  const verdict = judgePanelClick(state, panelX, panelY);
  const nowMs = performance.now();
  if (verdict.result === "found") {
    const { points, timeBonus } = applyFind(state, verdict.index);
    const diff = state.level.differences[verdict.index];
    PANEL_ORIGINS.forEach((origin) => {
      state.sparkles.push({
        x: origin.x + diff.x, y: origin.y + diff.y,
        atMs: nowMs, seed: verdict.index * 1.7 + panelIndex,
      });
    });
    playFoundChime(state.streak);
    showToast(els, `✓ +${points} — ${state.lastFoundLabel}`);
    if (state.phase !== "playing") announcePhaseEnd(timeBonus);
  } else if (verdict.result === "already") {
    showToast(els, "Already found that one ✓");
  } else {
    applyWrongClick(state);
    state.wrongFlashes.push({ x: boardX, y: boardY, atMs: nowMs });
    canvas.classList.remove("shake");
    void canvas.offsetWidth;
    canvas.classList.add("shake");
    playWrongThud();
    showToast(els, "✕ Not a difference — −5 seconds!", true);
    if (state.phase === "game-over") announcePhaseEnd(0);
  }
  syncHud(els, state, nowMs);
}

function useHint() {
  const pick = requestHint(state, performance.now());
  if (pick >= 0) {
    playHintShimmer();
    showToast(els, "💡 Hint ring shown — look inside the dashed circle");
  } else if (state.hintsLeft <= 0) {
    showToast(els, "No hints left — trust your eyes!", true);
  }
  syncHud(els, state, performance.now());
}

function restartRun() {
  startLevel(state, 0, false);
  hideOverlay();
  showToast(els, "↻ Fresh hunt — Level 1: Comet Night Market");
  syncHud(els, state, performance.now());
}

function togglePause() {
  if (state.phase === "playing") {
    state.phase = "paused";
    showOverlay("❚❚ PAUSED", "Catch your breath", "The clock is stopped. The differences are not going anywhere.", "▶ Resume");
  } else if (state.phase === "paused") {
    state.phase = "playing";
    hideOverlay();
  }
  syncHud(els, state, performance.now());
}

overlayButton.addEventListener("click", () => {
  if (state.phase === "paused") {
    togglePause();
  } else if (state.phase === "level-complete") {
    startLevel(state, state.levelIndex + 1, true);
    hideOverlay();
    showToast(els, `✦ Level ${state.levelIndex + 1}: ${state.level.title} — ${state.level.differences.length} differences`);
  } else if (state.phase === "game-over") {
    const keepScore = state.score;
    startLevel(state, state.levelIndex, true);
    state.score = Math.max(0, keepScore - 300);
    hideOverlay();
  } else if (state.phase === "won") {
    restartRun();
  }
  syncHud(els, state, performance.now());
});

document.getElementById("hint-button").addEventListener("click", useHint);
document.getElementById("pause-button").addEventListener("click", togglePause);
document.getElementById("restart-button").addEventListener("click", restartRun);
bindBoardClicks(canvas, handlePanelClick);
bindKeyboard({ onHint: useHint, onRestart: restartRun, onPause: togglePause });

// Screenshot staging: ?level=1&found=0,4,5&time=94&score=875&hint=2&freeze=1
// puts the real game into a named mid-hunt state for its own screenshots.
function applyStagingParams() {
  const params = new URLSearchParams(location.search);
  if (!params.has("level") && !params.has("found")) return;
  const levelIndex = Math.min(LEVELS.length - 1, Math.max(0, Number(params.get("level") || 0)));
  startLevel(state, levelIndex, false);
  const foundList = (params.get("found") || "").split(",").filter((s) => s !== "").map(Number);
  foundList.forEach((index) => {
    if (index >= 0 && index < state.level.differences.length) state.found.add(index);
  });
  state.streak = foundList.length;
  state.bestStreak = foundList.length;
  state.score = Number(params.get("score") || foundList.length * 125);
  if (params.has("time")) state.secondsLeft = Number(params.get("time"));
  if (params.has("hints")) state.hintsLeft = Number(params.get("hints"));
  if (params.has("hint")) {
    state.hintIndex = Number(params.get("hint"));
    state.hintUntilMs = performance.now() + 60_000;
  }
  if (params.get("phase") === "won") {
    state.phase = "won";
    announcePhaseEnd(0);
  }
  clockFrozen = params.get("freeze") === "1";
}

applyStagingParams();
loadBestScore();
syncHud(els, state, performance.now());

let lastFrameMs = performance.now();
function frame(nowMs) {
  const deltaSeconds = Math.min(0.1, (nowMs - lastFrameMs) / 1000);
  lastFrameMs = nowMs;
  if (!clockFrozen) {
    const wasPlaying = state.phase === "playing";
    tickClock(state, deltaSeconds);
    if (wasPlaying && state.phase === "game-over") announcePhaseEnd(0);
  }
  state.wrongFlashes = state.wrongFlashes.filter((f) => nowMs - f.atMs < 700);
  state.sparkles = state.sparkles.filter((s) => nowMs - s.atMs < 800);
  renderBoard(ctx, state, nowMs);
  syncHud(els, state, nowMs);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
