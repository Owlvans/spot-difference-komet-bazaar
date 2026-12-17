// Scene 3 — Deep-Sea Observatory. Ten subtle differences in the hardest
// scene; variant=true paints the altered panel.
import {
  circle, ellipse, fillRounded, glow, line, outlineCircle,
  scatterStars, star, triangle, INK,
} from "./art-kit.js";

function fish(ctx, x, y, scale, color, flip = 1) {
  ellipse(ctx, x, y, 26 * scale, 14 * scale, color);
  triangle(
    ctx,
    x - flip * 24 * scale, y,
    x - flip * 44 * scale, y - 15 * scale,
    x - flip * 44 * scale, y + 15 * scale,
    color,
  );
  triangle(ctx, x - 2 * scale, y - 12 * scale, x + 10 * scale, y - 24 * scale, x + 14 * scale, y - 10 * scale, color);
  circle(ctx, x + flip * 15 * scale, y - 3 * scale, 3.6 * scale, "#ffffff");
  circle(ctx, x + flip * 16 * scale, y - 3 * scale, 1.9 * scale, INK);
  ctx.beginPath();
  ctx.arc(x + flip * 6 * scale, y, 11 * scale, -1.1, 1.1);
  ctx.strokeStyle = "rgba(10,30,60,.45)";
  ctx.lineWidth = 3 * scale;
  ctx.stroke();
}

function jellyfish(ctx, x, y, color) {
  glow(ctx, x, y, 58, "rgba(255,140,200,.4)");
  ctx.beginPath();
  ctx.arc(x, y, 34, Math.PI, 0);
  ctx.quadraticCurveTo(x + 18, y + 14, x, y + 8);
  ctx.quadraticCurveTo(x - 18, y + 14, x - 34, y);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ellipse(ctx, x - 12, y - 18, 11, 7, "rgba(255,255,255,.55)", -0.5);
  circle(ctx, x - 9, y - 4, 3, INK);
  circle(ctx, x + 9, y - 4, 3, INK);
  for (let i = 0; i < 5; i++) {
    const tx = x - 24 + i * 12;
    ctx.beginPath();
    ctx.moveTo(tx, y + 10);
    ctx.bezierCurveTo(tx - 9, y + 34, tx + 9, y + 52, tx - 4, y + 78);
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.stroke();
  }
}

function seaTurtle(ctx, x, y, variant) {
  ellipse(ctx, x - 62, y + 30, 32, 13, "#2a9d8f", 0.7);
  ellipse(ctx, x + 44, y + 38, 32, 13, "#2a9d8f", -0.6);
  ellipse(ctx, x - 68, y - 22, 28, 12, "#2a9d8f", -0.7);
  ellipse(ctx, x + 52, y - 34, 26, 11, "#2a9d8f", 0.55);
  ellipse(ctx, x, y, 66, 42, "#1e7a5c");
  ellipse(ctx, x, y - 4, 54, 33, "#57c84d");
  // Shell spots: amber on the left, teal on the right (difference 1).
  const spot = variant ? "#2fd4c4" : "#ffd166";
  circle(ctx, x - 26, y - 14, 11, spot);
  circle(ctx, x + 8, y - 20, 13, spot);
  circle(ctx, x + 30, y + 4, 10, spot);
  circle(ctx, x - 8, y + 10, 9, spot);
  circle(ctx, x + 82, y - 8, 20, "#2a9d8f");
  circle(ctx, x + 88, y - 13, 3.4, INK);
  ctx.beginPath();
  ctx.arc(x + 90, y - 2, 7, 0.3, 1.6);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  circle(ctx, x + 74, y + 2, 5, "#ff9db0");
}

function coralBranch(ctx, x, y, color, scale = 1) {
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  const branches = [
    [0, 0, -6, -52, 13], [-4, -30, -30, -62, 9], [-2, -40, 24, -74, 9],
    [0, -18, 34, -40, 8], [-6, -52, -16, -84, 7], [24, -74, 34, -98, 6],
  ];
  branches.forEach(([x1, y1, x2, y2, w]) => {
    line(ctx, x + x1 * scale, y + y1 * scale, x + x2 * scale, y + y2 * scale, color, w * scale);
    circle(ctx, x + x2 * scale, y + y2 * scale, w * 0.62 * scale, color);
  });
}

function treasureChest(ctx, x, y, variant) {
  if (variant) {
    // Lid shut on the right (difference 2).
    fillRounded(ctx, x - 58, y - 52, 116, 40, 18, "#8a5426");
    fillRounded(ctx, x - 58, y - 20, 116, 10, 4, "#ffd166");
  } else {
    ctx.save();
    ctx.translate(x - 58, y - 14);
    ctx.rotate(-0.62);
    fillRounded(ctx, 0, -38, 116, 38, 16, "#8a5426");
    fillRounded(ctx, 0, -10, 116, 9, 4, "#ffd166");
    ctx.restore();
    circle(ctx, x - 30, y - 22, 13, "#ffd166");
    circle(ctx, x, y - 30, 15, "#ffe9a8");
    circle(ctx, x + 30, y - 22, 13, "#ffb43a");
    star(ctx, x - 14, y - 34, 10, 4.4, "#ff5e8a", 5);
    star(ctx, x + 18, y - 38, 9, 4, "#2fd4c4", 5);
    glow(ctx, x, y - 30, 66, "rgba(255,210,90,.5)");
  }
  fillRounded(ctx, x - 58, y - 14, 116, 58, 8, "#6e4520");
  fillRounded(ctx, x - 58, y - 14, 116, 12, 5, "#a06a34");
  fillRounded(ctx, x - 10, y - 18, 20, 34, 5, "#ffd166");
  circle(ctx, x, y - 2, 6, INK);
  line(ctx, x - 40, y - 12, x - 40, y + 42, "#54340f", 6);
  line(ctx, x + 40, y - 12, x + 40, y + 42, "#54340f", 6);
}

function porthole(ctx, x, y, lit) {
  circle(ctx, x, y, 40, "#b96f12");
  circle(ctx, x, y, 32, lit ? "#ffe9a8" : "#123a5e");
  if (lit) {
    glow(ctx, x, y, 62, "rgba(255,220,130,.55)");
    star(ctx, x, y, 15, 6.4, "#ffb43a", 5);
  } else {
    fish(ctx, x - 2, y + 2, 0.55, "#2fd4c4");
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 36, y + Math.sin(a) * 36, 3.4, "#6e4520");
  }
}

function seaweed(ctx, x, baseY, height, color) {
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.bezierCurveTo(x - 16, baseY - height * 0.35, x + 16, baseY - height * 0.65, x - 4, baseY - height);
  ctx.strokeStyle = color;
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.stroke();
  for (let i = 1; i <= 3; i++) {
    ellipse(ctx, x + (i % 2 ? 13 : -13), baseY - height * i * 0.26, 13, 6, color, i % 2 ? 0.7 : -0.7);
  }
}

export function drawObservatoryPanel(ctx, variant) {
  const sea = ctx.createLinearGradient(0, 0, 0, 520);
  sea.addColorStop(0, "#0d4a73");
  sea.addColorStop(0.55, "#0a3560");
  sea.addColorStop(1, "#071f42");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 0, 580, 520);
  // Light rays from the surface.
  ctx.fillStyle = "rgba(155,232,255,.13)";
  [[70, 150], [220, 320], [400, 510]].forEach(([x1, x2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, 0);
    ctx.lineTo(x2, 0);
    ctx.lineTo(x2 - 90, 520);
    ctx.lineTo(x1 - 90, 520);
    ctx.closePath();
    ctx.fill();
  });
  scatterStars(ctx, 4242, 70, 580, 430, ["rgba(200,240,255,.7)", "rgba(155,232,255,.5)"]);

  // Brass portholes; the right lamp is dark on the variant (difference 7).
  porthole(ctx, 62, 64, true);
  porthole(ctx, 518, 64, !variant);

  jellyfish(ctx, 118, 176, variant ? "#7c6cf0" : "#ff8fc0"); // colour (difference 4)
  seaTurtle(ctx, 392, 138, variant);

  // Fish school; one fish turns coral on the right (difference 5).
  const school = [
    [196, 252, 0.95, "#ffd166"], [262, 226, 0.8, "#2fd4c4"],
    [318, 262, 0.9, "#ff9d7a"], [238, 296, 0.72, "#9be8ff"],
    [356, 300, 0.66, "#ffd166"], [168, 316, 0.62, "#ff5e8a"],
  ];
  school.forEach(([x, y, s, color], i) => {
    fish(ctx, x, y, s, variant && i === 2 ? "#ff3b30" : color);
  });
  fish(ctx, 486, 250, 0.85, "#7c6cf0", -1);
  fish(ctx, 70, 356, 0.7, "#ffb43a");

  // Bubble column; the biggest bubble is missing on the right (difference 8).
  const bubbles = [[452, 392, 9], [466, 356, 12], [450, 316, 8], [468, 282, 15], [456, 240, 10]];
  bubbles.forEach(([x, y, r], i) => {
    if (variant && i === 3) return;
    outlineCircle(ctx, x, y, r, "rgba(200,240,255,.9)", 3);
    circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.24, "rgba(255,255,255,.9)");
  });

  // Seabed.
  ctx.fillStyle = "#c9a86a";
  ctx.beginPath();
  ctx.moveTo(0, 452);
  ctx.quadraticCurveTo(150, 424, 300, 448);
  ctx.quadraticCurveTo(450, 470, 580, 444);
  ctx.lineTo(580, 520);
  ctx.lineTo(0, 520);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#b8945a";
  for (let i = 0; i < 16; i++) {
    ellipse(ctx, 26 + i * 36, 478 + ((i * 29) % 30), 15, 5, "#b8945a");
  }

  // Coral changes colour on the right (difference 6).
  coralBranch(ctx, 74, 470, variant ? "#2fd4c4" : "#ff6b5e", 1.05);
  coralBranch(ctx, 140, 482, "#ff8fc0", 0.72);
  coralBranch(ctx, 512, 474, "#ffb43a", 0.9);
  coralBranch(ctx, 452, 488, "#ff5e8a", 0.62);

  // Seaweed: the tall frond is shorter on the right (difference 9).
  seaweed(ctx, 196, 486, variant ? 78 : 138, "#1e9e6a");
  seaweed(ctx, 226, 490, 92, "#57c84d");
  seaweed(ctx, 398, 492, 108, "#1e9e6a");
  seaweed(ctx, 30, 494, 84, "#57c84d");

  treasureChest(ctx, 292, 452, variant);

  // Starfish changes colour (difference 3).
  star(ctx, 168, 468, 27, 12, variant ? "#7c6cf0" : "#ff8c2e", 5, -0.4);
  circle(ctx, 168, 468, 4.5, "#fff3d6");
  star(ctx, 478, 452, 19, 8.5, "#ff5e8a", 5, 0.5);

  // Anchor with a chain; its ring holds a pearl only on the left (difference 10).
  line(ctx, 540, 330, 540, 430, "#8a93b8", 9);
  outlineCircle(ctx, 540, 316, 15, "#8a93b8", 7);
  if (!variant) {
    glow(ctx, 540, 316, 30, "rgba(255,240,220,.6)");
    circle(ctx, 540, 316, 8.5, "#fff6e8");
    circle(ctx, 537, 313, 2.6, "#ffffff");
  }
  line(ctx, 508, 356, 572, 356, "#8a93b8", 8);
  ctx.beginPath();
  ctx.arc(540, 398, 42, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = "#8a93b8";
  ctx.lineWidth = 9;
  ctx.stroke();
  triangle(ctx, 492, 414, 516, 428, 494, 440, "#8a93b8");
  triangle(ctx, 588, 414, 564, 428, 586, 440, "#8a93b8");
  for (let i = 0; i < 5; i++) {
    outlineCircle(ctx, 540 + (i % 2 ? 7 : -7), 292 - i * 20, 8, "rgba(180,190,220,.8)", 4);
  }

  // Shells and pebbles.
  [[104, 500], [356, 502], [428, 486]].forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 16, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = "#ffb3c8";
    ctx.fill();
    line(ctx, x, y, x - 11, y - 12, "#e87a9a", 3);
    line(ctx, x, y, x, y - 15, "#e87a9a", 3);
    line(ctx, x, y, x + 11, y - 12, "#e87a9a", 3);
  });
}
