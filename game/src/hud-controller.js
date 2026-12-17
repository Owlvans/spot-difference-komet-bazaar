// HUD synchronisation: counter, timer pressure, score, streak and dots.
import { remainingCount } from "./game-state.js";

export function grabHudElements() {
  return {
    levelName: document.getElementById("level-name"),
    foundCount: document.getElementById("found-count"),
    leftCount: document.getElementById("left-count"),
    foundDots: document.getElementById("found-dots"),
    timerBox: document.getElementById("timer-box"),
    timerValue: document.getElementById("timer-value"),
    timerBar: document.getElementById("timer-bar"),
    scoreValue: document.getElementById("score-value"),
    streakValue: document.getElementById("streak-value"),
    hintButton: document.getElementById("hint-button"),
    hintCount: document.getElementById("hint-count"),
    pauseButton: document.getElementById("pause-button"),
    bestScore: document.getElementById("best-score"),
    toast: document.getElementById("toast"),
  };
}

export function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export function syncHud(els, state, nowMs) {
  const total = state.level.differences.length;
  const left = remainingCount(state);
  els.levelName.textContent =
    `Level ${state.levelIndex + 1} · ${state.level.title} · ${state.level.difficulty}`;
  els.foundCount.textContent = `${state.found.size} / ${total} found`;
  els.leftCount.textContent = left === 1 ? "1 LEFT!" : `${left} LEFT`;
  els.leftCount.style.background = left <= 2 ? "#ffb43a" : "#b8f34d";
  if (els.foundDots.childElementCount !== total) {
    els.foundDots.innerHTML = "";
    for (let i = 0; i < total; i++) els.foundDots.appendChild(document.createElement("i"));
  }
  [...els.foundDots.children].forEach((dot, i) => {
    dot.classList.toggle("on", i < state.found.size);
  });
  els.timerValue.textContent = formatClock(state.secondsLeft);
  const fraction = state.secondsLeft / state.level.seconds;
  els.timerBar.style.width = `${Math.max(0, Math.min(100, fraction * 100))}%`;
  els.timerBox.classList.toggle("danger", state.secondsLeft <= 30 && state.phase === "playing");
  els.scoreValue.textContent = state.score.toLocaleString("en-US");
  els.streakValue.textContent = state.streak > 1 ? `🔥 streak ×${state.streak}` : `streak ×${state.streak}`;
  els.hintCount.textContent = String(state.hintsLeft);
  els.hintButton.disabled =
    state.hintsLeft <= 0 || state.phase !== "playing" || nowMs < state.hintReadyAtMs;
  els.pauseButton.textContent = state.phase === "paused" ? "▶ Resume" : "❚❚ Pause";
}

let toastTimer = 0;
export function showToast(els, message, isBad = false) {
  els.toast.textContent = message;
  els.toast.classList.toggle("bad", isBad);
  els.toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => els.toast.classList.remove("show"), 2100);
}
