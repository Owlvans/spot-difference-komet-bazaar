// Scene 1 — Comet Night Market. drawMarketPanel(ctx, variant) paints one
// 580x520 panel; variant=true applies this scene's seven differences.
import {
  circle, ellipse, fillRounded, fruitPile, glow, hangingLantern, jar,
  line, outlineCircle, scatterStars, signBoard, star, triangle, bunting, crate, INK,
} from "./art-kit.js";

function stripedAwning(ctx, x, y, w, colorA, colorB) {
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * i;
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.beginPath();
    ctx.moveTo(sx, y + 34);
    ctx.lineTo(sx + 14, y);
    ctx.lineTo(sx + w / stripes + 14, y);
    ctx.lineTo(sx + w / stripes, y + 34);
    ctx.closePath();
    ctx.fill();
    circle(ctx, sx + w / stripes / 2, y + 36, w / stripes / 2, i % 2 === 0 ? colorA : colorB);
  }
  fillRounded(ctx, x - 4, y + 30, w + 8, 9, 4, "rgba(20,16,50,.35)");
}

function stallFrame(ctx, x, counterColor) {
  line(ctx, x + 10, 205, x + 10, 438, "#5a3418", 9);
  line(ctx, x + 160, 205, x + 160, 438, "#5a3418", 9);
  fillRounded(ctx, x - 4, 372, 178, 22, 6, "#8a5426");
  fillRounded(ctx, x + 2, 392, 166, 52, 6, counterColor);
  for (let i = 0; i < 5; i++) {
    line(ctx, x + 18 + i * 34, 398, x + 18 + i * 34, 438, "rgba(0,0,0,.22)", 4);
  }
}

function marketCat(ctx, x, y) {
  ellipse(ctx, x, y, 30, 17, "#f2a65a");
  circle(ctx, x + 27, y - 13, 15, "#f2a65a");
  triangle(ctx, x + 16, y - 24, x + 22, y - 38, x + 27, y - 23, "#f2a65a");
  triangle(ctx, x + 29, y - 25, x + 38, y - 37, x + 40, y - 21, "#f2a65a");
  ctx.beginPath();
  ctx.moveTo(x - 28, y - 4);
  ctx.quadraticCurveTo(x - 52, y - 26, x - 40, y - 46);
  ctx.strokeStyle = "#f2a65a";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.stroke();
  circle(ctx, x + 31, y - 15, 2.8, "#1c1a3e");
  circle(ctx, x + 39, y - 15, 2.8, "#1c1a3e");
  line(ctx, x - 14, y - 14, x - 10, y + 8, "#c96f2e", 5);
  line(ctx, x + 2, y - 16, x + 6, y + 9, "#c96f2e", 5);
  ellipse(ctx, x + 12, y + 6, 16, 9, "#ffe9c8");
  fillRounded(ctx, x + 14, y - 4, 24, 7, 3, "#ff6b5e");
  circle(ctx, x + 27, y + 5, 4.5, "#ffd166");
}

function balloonBunch(ctx, variant) {
  const colors = variant ? ["#ff5e8a", "#ffb43a", "#ff5e8a"] : ["#2fd4c4", "#ffb43a", "#ff6b5e"];
  const spots = [[62, 108], [102, 86], [88, 132]];
  spots.forEach(([x, y], i) => {
    ctx.beginPath();
    ctx.moveTo(x, y + 30);
    ctx.quadraticCurveTo(x + (i - 1) * 14, y + 78, 84, 196);
    ctx.strokeStyle = "rgba(255,243,214,.8)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ellipse(ctx, x, y, 25, 31, colors[i]);
    ellipse(ctx, x - 8, y - 11, 7, 12, "rgba(255,255,255,.5)", -0.4);
    triangle(ctx, x - 5, y + 29, x + 5, y + 29, x, y + 38, colors[i]);
  });
}

export function drawMarketPanel(ctx, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 520);
  sky.addColorStop(0, "#141a4d");
  sky.addColorStop(0.55, "#27306e");
  sky.addColorStop(1, "#4a2b63");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 580, 520);
  scatterStars(ctx, 1234, 90, 580, 210, ["#fff3d6", "#9be8ff", "#ffd166"]);

  // Moon: crescent on the left, full disc on the right (difference 1).
  glow(ctx, 498, 70, 78, "rgba(255,225,150,.55)");
  circle(ctx, 498, 70, 34, "#ffe9a8");
  circle(ctx, 486, 58, 6, "#f2d488");
  circle(ctx, 510, 84, 4.5, "#f2d488");
  if (!variant) circle(ctx, 516, 58, 30, sky);
  star(ctx, 438, 46, 11, 4.5, "#ffd166", 4);

  // Rooftop silhouettes with lit windows.
  ctx.fillStyle = "#1d2152";
  ctx.fillRect(0, 150, 120, 130);
  ctx.fillRect(452, 138, 128, 142);
  triangle(ctx, -6, 152, 60, 108, 126, 152, "#171b45");
  triangle(ctx, 446, 140, 516, 96, 586, 140, "#171b45");
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      fillRounded(ctx, 16 + c * 36, 172 + r * 36, 17, 22, 3, (r + c) % 2 ? "#ffd166" : "#2fd4c4");
      fillRounded(ctx, 470 + c * 36, 162 + r * 36, 17, 22, 3, (r + c) % 2 ? "#ff9d7a" : "#ffd166");
    }
  }

  // Bunting: one flag missing in the middle on the right (difference 3).
  bunting(ctx, 8, 34, 300, 22, 34, ["#ff6b5e", "#ffb43a", "#2fd4c4", "#ff5e8a"], 9, variant ? 4 : -1);
  bunting(ctx, 300, 22, 572, 40, 30, ["#2fd4c4", "#ffd166", "#ff6b5e", "#7c6cf0"], 8);

  balloonBunch(ctx, variant); // balloon colours change (difference 2)

  // Three stalls.
  stallFrame(ctx, 22, "#7a3b4f");
  stallFrame(ctx, 205, "#27566b");
  stallFrame(ctx, 388, "#5d4370");
  stripedAwning(ctx, 14, 168, 186, "#ff6b5e", "#fff3d6");
  stripedAwning(ctx, 197, 168, 186, "#2fd4c4", "#fff3d6");
  stripedAwning(ctx, 380, 168, 186, "#ffb43a", "#ff6b5e");
  signBoard(ctx, 238, 222, 120, 38, "KOMET ✦", "#33255e", "#ffd166");
  signBoard(ctx, 48, 228, 118, 34, "SPICES", "#4a2b3a", "#ffb43a");
  signBoard(ctx, 414, 228, 118, 34, "TOYS", "#3a2b5e", "#9be8ff");

  // Hanging lanterns; the teal one vanishes on the right (difference 7).
  hangingLantern(ctx, 150, 210, "#ffb43a", "#ff6b5e", 0.92);
  if (!variant) hangingLantern(ctx, 205, 214, "#2fd4c4", "#1c7a70", 0.92);
  hangingLantern(ctx, 392, 210, "#ff5e8a", "#8a2b52", 0.92);
  hangingLantern(ctx, 548, 206, "#ffd166", "#ff6b5e", 0.92);

  // Left stall: spice jars, one changes colour (difference 4).
  jar(ctx, 38, 330, 30, 42, "#ff6b5e", "#8a3b2e");
  jar(ctx, 76, 322, 34, 50, variant ? "#57c84d" : "#7c6cf0", "#3a2b6e");
  jar(ctx, 118, 332, 28, 40, "#ffb43a", "#8a5a12");
  ellipse(ctx, 52, 322, 20, 9, "#e8452c");
  ellipse(ctx, 132, 324, 18, 8, "#2fd4c4");
  crate(ctx, 34, 446, 74, 46, "#a06a34");
  fruitPile(ctx, 71, 446, "#ffd166", "#3fae5a", 6);

  // Centre stall: fruit pile changes fruit (difference 6).
  crate(ctx, 232, 338, 92, 38, "#a06a34");
  fruitPile(ctx, 278, 338, variant ? "#8a4fd0" : "#ff8c2e", "#3fae5a", 8);
  jar(ctx, 338, 328, 30, 44, "#2fd4c4", "#14665e");
  hangingLantern(ctx, 298, 262, "#ffd166", "#ff6b5e", 0.7);
  crate(ctx, 246, 448, 84, 44, "#8a5426");
  fruitPile(ctx, 288, 448, "#ff5e8a", "#3fae5a", 6);

  // Right stall: toy shelves and the cat that disappears (difference 5).
  for (let shelf = 0; shelf < 2; shelf++) {
    fillRounded(ctx, 404, 316 + shelf * 34, 140, 8, 3, "#8a5426");
    for (let i = 0; i < 4; i++) {
      const x = 424 + i * 34;
      const y = 300 + shelf * 34;
      circle(ctx, x, y, 13, ["#ff6b5e", "#2fd4c4", "#ffd166", "#7c6cf0"][(i + shelf) % 4]);
      star(ctx, x, y, 7, 3, "#fff3d6", 5);
    }
  }
  if (!variant) marketCat(ctx, 472, 388);
  else {
    ellipse(ctx, 472, 398, 46, 10, "#33255e");
    star(ctx, 446, 384, 8, 3.4, "#ffd166", 4);
    star(ctx, 498, 380, 6, 2.6, "#9be8ff", 4);
  }
  crate(ctx, 452, 448, 84, 44, "#a06a34");
  fruitPile(ctx, 494, 448, "#57c84d", "#1e7a4c", 6);

  // Stall dressing: side curtains, string lights and hanging stars fill
  // the interiors so differences hide in a busy scene.
  [22, 205, 388].forEach((stallX, stallIndex) => {
    const curtain = ["#8a2b52", "#14665e", "#6e3a8a"][stallIndex];
    for (let i = 0; i < 3; i++) {
      fillRounded(ctx, stallX + 2 + i * 9, 214, 7, 150, 3, curtain);
      fillRounded(ctx, stallX + 142 + i * 9, 214, 7, 150, 3, curtain);
    }
    ctx.beginPath();
    ctx.moveTo(stallX + 18, 268);
    ctx.quadraticCurveTo(stallX + 85, 296, stallX + 152, 268);
    ctx.strokeStyle = "rgba(255,243,214,.65)";
    ctx.lineWidth = 2;
    ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const t = (i + 0.5) / 7;
      const lx = stallX + 18 + t * 134;
      const ly = 268 + Math.sin(t * Math.PI) * 15;
      glow(ctx, lx, ly + 7, 17, "rgba(255,200,90,.55)");
      circle(ctx, lx, ly + 7, 5, ["#ffd166", "#ff8fc0", "#9be8ff"][i % 3]);
    }
    star(ctx, stallX + 42, 308, 8, 3.4, "#ffd166", 4);
    star(ctx, stallX + 132, 300, 6.5, 2.8, "#9be8ff", 4);
  });

  // Ground: patterned rug and cobbles.
  ctx.fillStyle = "#2a2358";
  ctx.fillRect(0, 444, 580, 76);
  fillRounded(ctx, 120, 458, 340, 50, 10, "#7a2b4a");
  ctx.strokeStyle = "#ffb43a";
  ctx.lineWidth = 3;
  ctx.strokeRect(132, 466, 316, 34);
  for (let i = 0; i < 9; i++) {
    star(ctx, 156 + i * 36, 483, 10, 4.4, i % 2 ? "#2fd4c4" : "#ffd166", 4);
  }
  const cobbleColors = ["#3a3470", "#443c80", "#332c66"];
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 14; i++) {
      ellipse(ctx, 24 + i * 42 + row * 20, 456 + row * 34, 17, 8, cobbleColors[(i + row) % 3]);
    }
  }
  outlineCircle(ctx, 0, 0, 0, INK, 0);
  line(ctx, 0, 444, 580, 444, "#ffb43a", 3);
}
