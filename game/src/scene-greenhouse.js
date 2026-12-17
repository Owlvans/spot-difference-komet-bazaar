// Scene 2 — Clockwork Greenhouse. Eight differences hide among the plants,
// gears and glass; variant=true paints the altered panel.
import {
  circle, ellipse, fillRounded, glow, jar, line, outlineCircle,
  pottedPlant, scatterStars, signBoard, star, triangle, INK,
} from "./art-kit.js";

function gear(ctx, x, y, r, color, teeth = 9) {
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    ctx.save();
    ctx.translate(x + Math.cos(a) * r, y + Math.sin(a) * r);
    ctx.rotate(a);
    ctx.fillRect(-r * 0.16, -r * 0.24, r * 0.42, r * 0.48);
    ctx.restore();
  }
  circle(ctx, x, y, r, color);
  circle(ctx, x, y, r * 0.55, "#173f3a");
  circle(ctx, x, y, r * 0.3, "#ffd166");
  circle(ctx, x, y, r * 0.12, INK);
}

function butterfly(ctx, x, y, wingColor, spotColor) {
  ellipse(ctx, x - 17, y - 9, 19, 12, wingColor, -0.65);
  ellipse(ctx, x + 17, y - 9, 19, 12, wingColor, 0.65);
  ellipse(ctx, x - 14, y + 10, 15, 10, wingColor, 0.55);
  ellipse(ctx, x + 14, y + 10, 15, 10, wingColor, -0.55);
  circle(ctx, x - 19, y - 12, 4.6, spotColor);
  circle(ctx, x + 19, y - 12, 4.6, spotColor);
  circle(ctx, x - 13, y + 10, 3.6, spotColor);
  circle(ctx, x + 13, y + 10, 3.6, spotColor);
  ellipse(ctx, x, y, 5, 17, INK);
  circle(ctx, x, y - 18, 6, INK);
  ctx.beginPath();
  ctx.moveTo(x - 3, y - 22);
  ctx.quadraticCurveTo(x - 16, y - 36, x - 22, y - 32);
  ctx.moveTo(x + 3, y - 22);
  ctx.quadraticCurveTo(x + 16, y - 36, x + 22, y - 32);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.stroke();
}

function wateringCan(ctx, x, y, bodyColor) {
  fillRounded(ctx, x - 34, y - 26, 68, 52, 12, bodyColor);
  fillRounded(ctx, x - 26, y - 18, 16, 36, 7, "rgba(255,255,255,.35)");
  ctx.beginPath();
  ctx.moveTo(x - 32, y + 8);
  ctx.lineTo(x - 72, y - 22);
  ctx.lineTo(x - 60, y - 34);
  ctx.lineTo(x - 28, y - 12);
  ctx.closePath();
  ctx.fillStyle = bodyColor;
  ctx.fill();
  ellipse(ctx, x - 68, y - 30, 13, 8, "#ffd166", -0.7);
  ctx.beginPath();
  ctx.arc(x + 42, y, 22, -1.2, 1.2);
  ctx.strokeStyle = bodyColor;
  ctx.lineWidth = 9;
  ctx.stroke();
  fillRounded(ctx, x - 14, y - 40, 28, 15, 6, "#ffd166");
  for (let i = 0; i < 5; i++) {
    line(ctx, x - 76 + i * 5, y - 14 + i * 3, x - 84 + i * 5, y + 14 + i * 3, "#9be8ff", 3);
  }
}

function shelfWithBottles(ctx, x, y, variant) {
  fillRounded(ctx, x, y, 150, 10, 4, "#6e4520");
  const bottles = [
    ["#2fd4c4", 34], ["#ff5e8a", 44], ["#ffd166", 30], ["#7c6cf0", 40],
  ];
  bottles.forEach(([color, h], i) => {
    if (variant && i === 1) return; // pink bottle vanishes (difference 5)
    jar(ctx, x + 12 + i * 36, y - h, 26, h, color, "#3a2b6e");
  });
  fillRounded(ctx, x, y + 52, 150, 10, 4, "#6e4520");
  pottedPlant(ctx, x + 34, y + 34, "#ff6b5e", ["#3fae5a", "#57c84d", "#2fd4c4"], 0.72);
  pottedPlant(ctx, x + 82, y + 34, "#ffb43a", ["#57c84d", "#1e7a4c", "#b8f34d"], 0.72);
  pottedPlant(ctx, x + 126, y + 34, "#2fd4c4", ["#3fae5a", "#b8f34d", "#57c84d"], 0.72);
}

export function drawGreenhousePanel(ctx, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 520);
  sky.addColorStop(0, "#bfe8d8");
  sky.addColorStop(0.45, "#e8f3c8");
  sky.addColorStop(1, "#8fd0a8");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 580, 520);
  glow(ctx, 78, 72, 92, "rgba(255,220,120,.75)");
  circle(ctx, 78, 72, 34, "#ffd166");
  circle(ctx, 78, 72, 26, "#ffe9a8");
  // Cloud that gains a rain shower on the right (difference 8).
  ellipse(ctx, 468, 66, 52, 24, "#ffffff");
  ellipse(ctx, 436, 78, 38, 19, "#ffffff");
  ellipse(ctx, 502, 78, 36, 18, "#f2f7ff");
  if (variant) {
    for (let i = 0; i < 6; i++) {
      line(ctx, 436 + i * 14, 104, 428 + i * 14, 132, "#3a9bd8", 4);
    }
  }
  scatterStars(ctx, 777, 26, 580, 150, ["rgba(255,255,255,.8)", "#fff3d6"]);

  // Glass dome ribs.
  ctx.strokeStyle = "rgba(23,90,80,.5)";
  ctx.lineWidth = 5;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(290, 540, 110 + i * 92, 500, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(290, 540, 470, 120 + i * 110, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }

  // Clock: hands move on the right (difference 1).
  gear(ctx, 290, 116, 62, "#b96f12", 12);
  circle(ctx, 290, 116, 52, "#fff3d6");
  outlineCircle(ctx, 290, 116, 52, "#6e4520", 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 290 + Math.cos(a) * 42, 116 + Math.sin(a) * 42, i % 3 === 0 ? 4.4 : 2.4, "#6e4520");
  }
  const hourAngle = variant ? 0.9 : -2.2;
  const minuteAngle = variant ? 2.7 : -0.7;
  line(ctx, 290, 116, 290 + Math.cos(hourAngle) * 28, 116 + Math.sin(hourAngle) * 28, INK, 7);
  line(ctx, 290, 116, 290 + Math.cos(minuteAngle) * 42, 116 + Math.sin(minuteAngle) * 42, "#ff6b5e", 5);
  circle(ctx, 290, 116, 6, INK);
  signBoard(ctx, 216, 188, 148, 34, "✿ ATELIER", "#173f3a", "#b8f34d");

  // Wall gears; the small coral gear is gone on the right (difference 3).
  gear(ctx, 492, 196, 34, "#2a9d8f", 9);
  if (!variant) gear(ctx, 438, 238, 21, "#ff6b5e", 8);
  gear(ctx, 516, 262, 24, "#ffb43a", 8);
  gear(ctx, 66, 238, 26, "#7c6cf0", 9);

  // Butterfly wings change colour (difference 2).
  butterfly(ctx, 128, 168, variant ? "#ff8c2e" : "#7c6cf0", "#fff3d6");
  butterfly(ctx, 404, 150, "#2fd4c4", "#173f3a");

  shelfWithBottles(ctx, 26, 330, variant);
  // Right shelf: seed packets and tools.
  fillRounded(ctx, 404, 330, 150, 10, 4, "#6e4520");
  for (let i = 0; i < 4; i++) {
    fillRounded(ctx, 416 + i * 35, 292, 28, 38, 4, ["#ff6b5e", "#ffd166", "#57c84d", "#2fd4c4"][i]);
    star(ctx, 430 + i * 35, 308, 8, 3.4, "#fff3d6", 5);
  }
  fillRounded(ctx, 404, 382, 150, 10, 4, "#6e4520");
  pottedPlant(ctx, 438, 364, "#7c6cf0", ["#3fae5a", "#b8f34d"], 0.72);
  pottedPlant(ctx, 486, 364, "#ff5e8a", ["#57c84d", "#2fd4c4"], 0.72);
  pottedPlant(ctx, 530, 364, "#ffb43a", ["#1e7a4c", "#57c84d"], 0.72);

  // Centre table with the big flower whose petals change (difference 4).
  fillRounded(ctx, 196, 398, 188, 16, 6, "#6e4520");
  line(ctx, 216, 414, 206, 486, "#54340f", 10);
  line(ctx, 364, 414, 374, 486, "#54340f", 10);
  pottedPlant(ctx, 240, 382, "#2a9d8f", ["#3fae5a", "#57c84d", "#b8f34d"], 0.95);
  pottedPlant(ctx, 344, 382, "#ff6b5e", ["#57c84d", "#1e7a4c", "#2fd4c4"], 0.95);
  line(ctx, 292, 396, 292, 318, "#1e7a4c", 6);
  ellipse(ctx, 272, 356, 20, 9, "#3fae5a", -0.6);
  ellipse(ctx, 312, 342, 20, 9, "#57c84d", 0.6);
  const petal = variant ? "#ffd166" : "#ff5e8a";
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ellipse(ctx, 292 + Math.cos(a) * 34, 296 + Math.sin(a) * 34, 20, 13, petal, a);
  }
  circle(ctx, 292, 296, 17, "#ffb43a");
  circle(ctx, 287, 291, 3, "#8a5a12");
  circle(ctx, 298, 300, 3, "#8a5a12");

  // Hanging vines; one pot loses its stripe on the right (difference 7).
  [150, 430].forEach((x, side) => {
    line(ctx, x, 0, x, 54, "#54340f", 4);
    triangle(ctx, x - 26, 54, x + 26, 54, x + 16, 92, side ? "#2a9d8f" : "#ff6b5e");
    triangle(ctx, x - 26, 54, x + 16, 92, x - 16, 92, side ? "#2a9d8f" : "#ff6b5e");
    if (!(variant && side === 0)) fillRounded(ctx, x - 21, 66, 42, 9, 4, "#ffd166");
    for (let i = 0; i < 6; i++) {
      const vx = x - 24 + i * 10;
      const len = 44 + ((i * 23) % 38);
      line(ctx, vx, 88, vx + (i % 2 ? 7 : -7), 88 + len, "#1e7a4c", 3.4);
      ellipse(ctx, vx + (i % 2 ? 10 : -10), 96 + len, 10, 5, i % 2 ? "#57c84d" : "#3fae5a", i % 2 ? 0.7 : -0.7);
    }
  });

  // Watering can changes colour (difference 6).
  wateringCan(ctx, 478, 452, variant ? "#ff6b5e" : "#2a9d8f");

  // Floor tiles and a row of seedlings.
  ctx.fillStyle = "#5da87e";
  ctx.fillRect(0, 486, 580, 34);
  for (let i = 0; i < 10; i++) {
    fillRounded(ctx, 8 + i * 58, 492, 50, 22, 5, i % 2 ? "#6fbc8e" : "#4c986e");
  }
  pottedPlant(ctx, 66, 470, "#ffb43a", ["#3fae5a", "#b8f34d"], 0.8);
  pottedPlant(ctx, 150, 474, "#ff5e8a", ["#57c84d", "#2fd4c4"], 0.7);
}
