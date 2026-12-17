// Tiny WebAudio synth: every sound is generated, no audio files ship.
let audioContext = null;

function ensureContext() {
  if (!audioContext) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    audioContext = new AudioCtor();
  }
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function tone(freq, startOffset, duration, type = "sine", volume = 0.16) {
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

export function playFoundChime(streak) {
  const base = 660 * Math.pow(1.059, Math.min(streak, 8));
  tone(base, 0, 0.22, "sine", 0.2);
  tone(base * 1.335, 0.07, 0.26, "sine", 0.18);
  tone(base * 2, 0.14, 0.34, "triangle", 0.14);
}

export function playWrongThud() {
  tone(150, 0, 0.24, "square", 0.1);
  tone(104, 0.05, 0.3, "square", 0.09);
}

export function playHintShimmer() {
  [880, 1174, 1568].forEach((freq, i) => tone(freq, i * 0.09, 0.3, "triangle", 0.11));
}

export function playLevelFanfare() {
  [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.13, 0.42, "triangle", 0.17));
  tone(1318, 0.55, 0.6, "sine", 0.15);
}

export function playGameOverTone() {
  [392, 330, 262].forEach((freq, i) => tone(freq, i * 0.2, 0.45, "triangle", 0.14));
}
