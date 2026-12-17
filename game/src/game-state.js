// Pure game rules: level flow, scoring, penalties and hint economy.
import { LEVELS } from "./levels-data.js";

export const WRONG_CLICK_PENALTY_SECONDS = 5;
export const HINT_SCORE_COST = 150;
export const HINTS_PER_RUN = 3;

export function createGameState() {
  return {
    levelIndex: 0,
    level: LEVELS[0],
    found: new Set(),
    score: 0,
    streak: 0,
    bestStreak: 0,
    mistakes: 0,
    hintsLeft: HINTS_PER_RUN,
    hintIndex: -1,
    hintUntilMs: 0,
    hintReadyAtMs: 0,
    secondsLeft: LEVELS[0].seconds,
    phase: "playing", // playing | paused | level-complete | game-over | won
    wrongFlashes: [],
    sparkles: [],
    lastFoundLabel: "",
  };
}

export function startLevel(state, levelIndex, keepScore = true) {
  state.levelIndex = levelIndex;
  state.level = LEVELS[levelIndex];
  state.found = new Set();
  state.streak = 0;
  state.hintIndex = -1;
  state.hintUntilMs = 0;
  state.secondsLeft = state.level.seconds;
  state.phase = "playing";
  state.wrongFlashes = [];
  state.sparkles = [];
  if (!keepScore) {
    state.score = 0;
    state.mistakes = 0;
    state.hintsLeft = HINTS_PER_RUN;
    state.bestStreak = 0;
  }
  return state;
}

export function remainingCount(state) {
  return state.level.differences.length - state.found.size;
}

// Returns "found" | "already" | "wrong" for a click in panel coordinates.
export function judgePanelClick(state, panelX, panelY) {
  let nearest = -1;
  let nearestDist = Infinity;
  state.level.differences.forEach((diff, index) => {
    const dist = Math.hypot(panelX - diff.x, panelY - diff.y);
    if (dist <= diff.r && dist < nearestDist) {
      nearest = index;
      nearestDist = dist;
    }
  });
  if (nearest === -1) return { result: "wrong", index: -1 };
  if (state.found.has(nearest)) return { result: "already", index: nearest };
  return { result: "found", index: nearest };
}

export function applyFind(state, index) {
  state.found.add(index);
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  const points = 100 + (state.streak - 1) * 25;
  state.score += points;
  state.lastFoundLabel = state.level.differences[index].label;
  if (state.hintIndex === index) state.hintIndex = -1;
  if (remainingCount(state) === 0) {
    const timeBonus = Math.round(state.secondsLeft) * 5;
    state.score += timeBonus;
    state.phase = state.levelIndex >= LEVELS.length - 1 ? "won" : "level-complete";
    return { points, timeBonus };
  }
  return { points, timeBonus: 0 };
}

export function applyWrongClick(state) {
  state.mistakes += 1;
  state.streak = 0;
  state.secondsLeft = Math.max(0, state.secondsLeft - WRONG_CLICK_PENALTY_SECONDS);
  if (state.secondsLeft <= 0) state.phase = "game-over";
}

export function requestHint(state, nowMs) {
  if (state.phase !== "playing") return -1;
  if (state.hintsLeft <= 0 || nowMs < state.hintReadyAtMs) return -1;
  const unfound = state.level.differences
    .map((_, index) => index)
    .filter((index) => !state.found.has(index));
  if (unfound.length === 0) return -1;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - HINT_SCORE_COST);
  state.hintIndex = pick;
  state.hintUntilMs = nowMs + 3200;
  state.hintReadyAtMs = nowMs + 6000;
  return pick;
}

export function tickClock(state, deltaSeconds) {
  if (state.phase !== "playing") return;
  state.secondsLeft = Math.max(0, state.secondsLeft - deltaSeconds);
  if (state.secondsLeft <= 0 && remainingCount(state) > 0) {
    state.phase = "game-over";
  }
}
