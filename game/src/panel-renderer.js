// Board renderer: paints both panels, found markers, hint ring, wrong-click
// flashes and sparkle bursts onto the single board canvas.
import { PANEL_HEIGHT, PANEL_WIDTH } from "./levels-data.js";
import { circle, fillRounded, roundedRect, star } from "./art-kit.js";

export const PANEL_ORIGINS = [
  { x: 10, y: 10 },
  { x: 610, y: 10 },
];

function paintPanelFrame(ctx, origin, label) {
  ctx.save();
  roundedRect(ctx, origin.x, origin.y, PANEL_WIDTH, PANEL_HEIGHT, 16);
  ctx.clip();
  ctx.restore();
  ctx.strokeStyle = "#ffb43a";
  ctx.lineWidth = 4;
  roundedRect(ctx, origin.x, origin.y, PANEL_WIDTH, PANEL_HEIGHT, 16);
  ctx.stroke();
  fillRounded(ctx, origin.x + 14, origin.y + PANEL_HEIGHT - 40, 118, 28, 999, "rgba(10,13,40,.82)");
  ctx.fillStyle = "#ffd166";
  ctx.font = '900 15px "Trebuchet MS", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, origin.x + 73, origin.y + PANEL_HEIGHT - 25);
}

function paintFoundMarker(ctx, cx, cy, radius, pulse) {
  const r = radius + Math.sin(pulse) * 2.2;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(10,40,20,.65)";
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = "#b8f34d";
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 7, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,.9)";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  const badgeX = cx + r * 0.72;
  const badgeY = cy - r * 0.72;
  circle(ctx, badgeX, badgeY, 15, "#b8f34d");
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(badgeX, badgeY, 15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#173f1e";
  ctx.lineWidth = 4.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(badgeX - 7, badgeY + 0.5);
  ctx.lineTo(badgeX - 2, badgeY + 5.5);
  ctx.lineTo(badgeX + 7.5, badgeY - 5.5);
  ctx.stroke();
}

function paintHintRing(ctx, cx, cy, radius, nowMs) {
  const phase = (nowMs % 1100) / 1100;
  ctx.save();
  ctx.setLineDash([12, 9]);
  ctx.lineDashOffset = -nowMs / 28;
  ctx.beginPath();
  ctx.arc(cx, cy, radius + 14 + Math.sin(phase * Math.PI * 2) * 5, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffd166";
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.restore();
  star(ctx, cx, cy - radius - 30, 15, 6.4, "#ffd166", 4);
}

function paintWrongFlash(ctx, flash, nowMs) {
  const age = nowMs - flash.atMs;
  if (age > 650) return;
  const alpha = 1 - age / 650;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#ff3b30";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  const s = 20;
  ctx.beginPath();
  ctx.moveTo(flash.x - s, flash.y - s);
  ctx.lineTo(flash.x + s, flash.y + s);
  ctx.moveTo(flash.x + s, flash.y - s);
  ctx.lineTo(flash.x - s, flash.y + s);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(flash.x, flash.y, 34 + age / 14, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,59,48,.7)";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();
}

function paintSparkles(ctx, sparkles, nowMs) {
  sparkles.forEach((sparkle) => {
    const age = (nowMs - sparkle.atMs) / 750;
    if (age < 0 || age > 1) return;
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2 + sparkle.seed;
      const dist = 16 + age * 58;
      const x = sparkle.x + Math.cos(angle) * dist;
      const y = sparkle.y + Math.sin(angle) * dist - age * 18;
      ctx.save();
      ctx.globalAlpha = 1 - age;
      star(ctx, x, y, 8 - age * 4, 3.4, i % 2 ? "#ffd166" : "#b8f34d", 4);
      ctx.restore();
    }
  });
}

export function renderBoard(ctx, state, nowMs) {
  ctx.clearRect(0, 0, 1200, 540);
  ctx.fillStyle = "#12163c";
  ctx.fillRect(0, 0, 1200, 540);
  const level = state.level;
  PANEL_ORIGINS.forEach((origin, panelIndex) => {
    ctx.save();
    roundedRect(ctx, origin.x, origin.y, PANEL_WIDTH, PANEL_HEIGHT, 16);
    ctx.clip();
    ctx.translate(origin.x, origin.y);
    level.paintPanel(ctx, panelIndex === 1);
    ctx.restore();
  });
  // Centre divider badge.
  circle(ctx, 600, 270, 27, "#ffb43a");
  ctx.strokeStyle = "#fff3d6";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(600, 270, 27, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#20164a";
  ctx.font = '900 25px "Trebuchet MS", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("≠", 600, 271);

  PANEL_ORIGINS.forEach((origin, panelIndex) => {
    level.differences.forEach((diff, diffIndex) => {
      if (state.found.has(diffIndex)) {
        paintFoundMarker(
          ctx, origin.x + diff.x, origin.y + diff.y,
          Math.max(30, diff.r - 6), nowMs / 260 + diffIndex,
        );
      }
    });
    if (state.hintIndex >= 0 && state.hintUntilMs > nowMs) {
      const diff = level.differences[state.hintIndex];
      paintHintRing(ctx, origin.x + diff.x, origin.y + diff.y, diff.r, nowMs);
    }
    paintPanelFrame(ctx, origin, panelIndex === 0 ? "◀ ORIGINAL" : "SPOT IT ▶");
  });
  state.wrongFlashes.forEach((flash) => paintWrongFlash(ctx, flash, nowMs));
  paintSparkles(ctx, state.sparkles, nowMs);
}
