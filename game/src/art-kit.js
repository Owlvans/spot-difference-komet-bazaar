// Shared drawing primitives: every scene is painted with these so both
// panels (and all three scenes) share one chunky, high-contrast style.
export const INK = "#1c1a3e";

export function roundedRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function fillRounded(ctx, x, y, w, h, r, color) {
  roundedRect(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function outlineCircle(ctx, x, y, r, color, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function triangle(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function star(ctx, cx, cy, outer, inner, color, points = 5, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = rotation + (i * Math.PI) / points;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

// Deterministic pseudo-random stream so both panels get identical scatter.
export function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function scatterStars(ctx, seed, count, width, height, colors) {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = 8 + rand() * (width - 16);
    const y = 8 + rand() * height;
    const r = 1.4 + rand() * 2.6;
    circle(ctx, x, y, r, colors[i % colors.length]);
    if (rand() > 0.82) star(ctx, x, y, r * 3.1, r * 1.25, colors[(i + 1) % colors.length], 4);
  }
}

export function glow(ctx, x, y, r, color) {
  const gradient = ctx.createRadialGradient(x, y, 2, x, y, r);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, "rgba(255,190,80,0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function hangingLantern(ctx, x, topY, bodyColor, trimColor, scale = 1) {
  line(ctx, x, topY, x, topY + 16 * scale, INK, 3);
  glow(ctx, x, topY + 42 * scale, 44 * scale, "rgba(255,190,80,.5)");
  ellipse(ctx, x, topY + 42 * scale, 19 * scale, 25 * scale, bodyColor);
  ellipse(ctx, x - 6 * scale, topY + 34 * scale, 6 * scale, 12 * scale, "rgba(255,255,255,.45)");
  fillRounded(ctx, x - 10 * scale, topY + 14 * scale, 20 * scale, 7 * scale, 3, trimColor);
  fillRounded(ctx, x - 10 * scale, topY + 63 * scale, 20 * scale, 7 * scale, 3, trimColor);
  line(ctx, x, topY + 70 * scale, x, topY + 84 * scale, trimColor, 3);
  circle(ctx, x, topY + 88 * scale, 4 * scale, trimColor);
}

export function jar(ctx, x, y, w, h, bodyColor, lidColor) {
  fillRounded(ctx, x, y, w, h, 7, bodyColor);
  fillRounded(ctx, x + 3, y + 5, w * 0.32, h - 12, 5, "rgba(255,255,255,.4)");
  fillRounded(ctx, x - 2, y - 8, w + 4, 11, 4, lidColor);
}

export function crate(ctx, x, y, w, h, woodColor) {
  fillRounded(ctx, x, y, w, h, 4, woodColor);
  ctx.strokeStyle = "rgba(60,30,10,.55)";
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
  line(ctx, x + 3, y + h / 2, x + w - 3, y + h / 2, "rgba(60,30,10,.5)", 3);
}

export function fruitPile(ctx, cx, cy, color, leafColor, count = 7) {
  const spots = [[-26, 4], [-9, 6], [9, 6], [26, 4], [-17, -9], [0, -11], [17, -9], [0, -22]];
  for (let i = 0; i < Math.min(count, spots.length); i++) {
    const [dx, dy] = spots[i];
    circle(ctx, cx + dx, cy + dy, 12, color);
    outlineCircle(ctx, cx + dx, cy + dy, 12, "rgba(40,20,10,.35)", 2);
    circle(ctx, cx + dx - 4, cy + dy - 4, 3.6, "rgba(255,255,255,.55)");
    ellipse(ctx, cx + dx + 5, cy + dy - 12, 6, 3.4, leafColor, -0.6);
  }
}

export function pottedPlant(ctx, x, y, potColor, leafColors, scale = 1) {
  const rand = seededRandom(Math.round(x * 7 + y));
  for (let i = 0; i < 9; i++) {
    const angle = -Math.PI / 2 + (rand() - 0.5) * 1.9;
    const length = (34 + rand() * 30) * scale;
    const tipX = x + Math.cos(angle) * length;
    const tipY = y - 14 * scale + Math.sin(angle) * length;
    line(ctx, x, y - 12 * scale, tipX, tipY, "#1e7a4c", 3.4 * scale);
    ellipse(ctx, tipX, tipY, 11 * scale, 5.5 * scale, leafColors[i % leafColors.length], angle);
  }
  triangle(ctx, x - 21 * scale, y - 16 * scale, x + 21 * scale, y - 16 * scale, x + 14 * scale, y + 22 * scale, potColor);
  triangle(ctx, x - 21 * scale, y - 16 * scale, x + 14 * scale, y + 22 * scale, x - 14 * scale, y + 22 * scale, potColor);
  fillRounded(ctx, x - 24 * scale, y - 24 * scale, 48 * scale, 11 * scale, 4, potColor);
}

export function bunting(ctx, x1, y1, x2, y2, sag, colors, flags, skipIndex = -1) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
  for (let i = 0; i < flags; i++) {
    if (i === skipIndex) continue;
    const t = (i + 0.5) / flags;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    triangle(ctx, x - 13, y, x + 13, y, x, y + 30, colors[i % colors.length]);
  }
}

export function signBoard(ctx, x, y, w, h, text, boardColor, textColor) {
  fillRounded(ctx, x, y, w, h, 9, boardColor);
  ctx.strokeStyle = "rgba(255,243,214,.65)";
  ctx.lineWidth = 2.5;
  roundedRect(ctx, x + 4, y + 4, w - 8, h - 8, 6);
  ctx.stroke();
  ctx.fillStyle = textColor;
  ctx.font = `900 ${Math.round(h * 0.52)}px "Trebuchet MS", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
}
