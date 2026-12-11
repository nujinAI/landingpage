<template>
  <div
    class="fixed inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-500"
    :style="{ backgroundColor: backdropHex }"
    aria-hidden="true"
  >
    <!-- Subtle Studio Key Light Wash -->
    <div
      class="absolute inset-0 transition-opacity duration-500"
      :style="ambientWashStyle"
    />

    <!-- cobe 16,000-dot WebGL Earth Globe (Acts 1 & 7) -->
    <div class="absolute inset-0 flex items-center justify-center">
      <div
        ref="globeWrapRef"
        class="relative w-[min(76vw,540px)] h-[min(76vw,540px)] will-change-transform"
        style="opacity: 0;"
      >
        <canvas
          v-if="!webglFailed"
          ref="globeCanvasRef"
          class="w-full h-full block"
        />
      </div>
    </div>

    <!-- 2x Retina Live Financial Telemetry & Precision Motion Canvas -->
    <canvas
      ref="cinemaCanvasRef"
      class="absolute inset-0 w-full h-full block"
    />
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import createGlobe from 'cobe';

const props = defineProps({
  scrollProgress: {
    type: Number,
    default: 0,
  },
  storyProgress: {
    type: Number,
    default: 0,
  },
  gapSubProgress: {
    type: Number,
    default: 0,
  },
  activeChapter: {
    type: Number,
    default: 0,
  },
  surfaceDark: {
    type: Boolean,
    default: false,
  },
  chapterSurfaceTone: {
    type: String,
    default: 'light',
  },
});

const backdropHex = computed(() => {
  if (props.chapterSurfaceTone === 'light') {
    return '#f5f7fc';
  }
  const isUnderHood = props.activeChapter === 3 || props.activeChapter === 4;
  return isUnderHood ? '#050811' : '#090d16';
});

const ambientWashStyle = computed(() => {
  if (props.chapterSurfaceTone === 'light') {
    return {
      background:
        'radial-gradient(circle at 70% 38%, rgba(6, 182, 212, 0.07), transparent 54%), radial-gradient(circle at 26% 70%, rgba(99, 102, 241, 0.05), transparent 52%)',
    };
  }
  return {
    background:
      'radial-gradient(circle at 50% 42%, rgba(6, 182, 212, 0.09), transparent 56%), radial-gradient(circle at 76% 70%, rgba(217, 70, 239, 0.06), transparent 52%)',
  };
});

const globeWrapRef = ref(null);
const globeCanvasRef = ref(null);
const cinemaCanvasRef = ref(null);
const webglFailed = ref(false);

let globeInstance = null;
let globePhi = 0.65;
let ctx2d = null;
let viewW = 1280;
let viewH = 800;
let viewDpr = 1;
let isMobileViewport = false;
let rafId = 0;
let isDisposed = false;
let reducedMotion = false;

let smoothedT = 0;
let smoothedGapU = 0;
let smoothedDarkMix = 0;
let pointerX = 0;
let pointerY = 0;
let smoothedPointerX = 0;
let smoothedPointerY = 0;
let elapsedClock = 0;
let lastTimestamp = 0;

// Reusable color arrays for cobe v2.2 update() (zero allocations per frame)
const cobeBaseColor = [0.84, 0.89, 0.96];
const cobeGlowColor = [0.88, 0.94, 1.0];
const cobeMarkerColor = [0.02, 0.65, 0.56];
const cobeArcColor = [0.02, 0.71, 0.83];
const cobeUpdateState = {
  phi: 0.65,
  theta: 0.22,
  dark: 0,
  mapBrightness: 5.6,
  baseColor: cobeBaseColor,
  glowColor: cobeGlowColor,
  markerColor: cobeMarkerColor,
  arcColor: cobeArcColor,
};

// Precomputed deterministic financial telemetry data
const GAP_SAMPLES = 220;
const gapNoiseY = new Float32Array(GAP_SAMPLES);
const gapCleanY = new Float32Array(GAP_SAMPLES);
const gapUpperY = new Float32Array(GAP_SAMPLES);
const gapLowerY = new Float32Array(GAP_SAMPLES);

const ENGINE_SAMPLES = 110;
const engineWaveBands = [];
const engineOosSteps = [];

const MC_COUNT = 96;
const MC_STEPS = 40;
const mcPaths = [];

const OUTCOME_SAMPLES = 100;
const outcomeY = new Float32Array(OUTCOME_SAMPLES);

function precomputeTelemetry () {
  // Act 2: Erratic whipsaw turbulence (u < 0.5) -> Filtered institutional trend (u > 0.5)
  let drift = 0.1;
  for (let i = 0; i < GAP_SAMPLES; i++) {
    const u = i / (GAP_SAMPLES - 1);
    const chaosWeight = 1.0 - smoothstep(0.42, 0.53, u);
    const cleanWeight = smoothstep(0.48, 0.58, u);

    const rawWave =
      Math.sin(u * 48.0) * 0.34 +
      Math.cos(u * 91.0) * 0.24 +
      Math.sin(u * 155.0) * 0.16 +
      (u > 0.18 && u < 0.36 ? -0.38 * Math.sin(((u - 0.18) / 0.18) * Math.PI) : 0);

    const trend = -0.18 + (u - 0.5) * 0.82 + Math.sin(u * 14.0) * 0.055;
    drift = drift * 0.65 + trend * 0.35;

    gapNoiseY[i] = rawWave * chaosWeight + trend * (1 - chaosWeight);
    gapCleanY[i] = trend * cleanWeight + rawWave * 0.08 * (1 - cleanWeight);
    gapUpperY[i] = trend + 0.13 + Math.sin(u * 10.0) * 0.015;
    gapLowerY[i] = trend - 0.13 + Math.sin(u * 10.0) * 0.015;
  }

  // Act 4: 5 multi-scale decomposed spectral bands + sealed OOS forward steps
  const labels = ['1m', '5m', '15m', '1h', '1D'];
  for (let b = 0; b < 5; b++) {
    const arr = new Float32Array(ENGINE_SAMPLES);
    const freq = 3.5 + b * 2.1;
    for (let i = 0; i < ENGINE_SAMPLES; i++) {
      const u = i / (ENGINE_SAMPLES - 1);
      arr[i] = Math.sin(u * Math.PI * freq + b * 0.9) * (0.36 - b * 0.04) +
        Math.cos(u * Math.PI * (freq * 1.7) - b) * 0.12;
    }
    engineWaveBands.push({ label: labels[b], data: arr });
  }
  let oosVal = 0.05;
  for (let s = 0; s < 18; s++) {
    oosVal += 0.045 + Math.sin(s * 1.4) * 0.016;
    engineOosSteps.push(oosVal);
  }

  // Act 5: 96 Monte Carlo trajectories across 8 stress gates
  for (let p = 0; p < MC_COUNT; p++) {
    const isSurvivor = p < 7;
    // Assign failure gate 1..7 deterministically
    const failGate = isSurvivor ? 8 : 1 + Math.floor(((p * 0.6180339) % 1) * 7);
    const pts = new Float32Array(MC_STEPS);
    let val = 0;
    const seed = (p + 1) * 1.37;
    for (let s = 0; s < MC_STEPS; s++) {
      const u = s / (MC_STEPS - 1);
      if (isSurvivor) {
        val += 0.022 + Math.sin(u * 18 + seed) * 0.008;
      } else {
        const failU = failGate / 8;
        const drop = u > failU * 0.72 ? -0.028 * (1 + (p % 3) * 0.4) : 0.006;
        val += drop + Math.sin(u * 29 + seed) * 0.024;
      }
      pts[s] = val;
    }
    mcPaths.push({
      isSurvivor,
      failGate,
      phase: (p * 0.381966) % 1,
      pts,
    });
  }

  // Act 6: Smooth disciplined compounding curve
  for (let i = 0; i < OUTCOME_SAMPLES; i++) {
    const u = i / (OUTCOME_SAMPLES - 1);
    outcomeY[i] = Math.pow(u, 1.24) * 0.78 + Math.sin(u * Math.PI * 5) * 0.018;
  }
}

function smoothstep (edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1e-4, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function computeActWeight (t, centerT, radius) {
  const d = Math.abs(t - centerT);
  if (d >= radius) {
    return 0;
  }
  const u = 1 - d / radius;
  return u * u * (3 - 2 * u);
}

function createNujinLinearGradient (ctx, x0, y0, x1, y1, alpha = 1) {
  const grad = ctx.createLinearGradient(x0, y0, x1, y1);
  const shift = (elapsedClock * 0.06) % 1;
  const stops = [
    [0.0, `rgba(16, 185, 129, ${alpha})`],
    [0.33, `rgba(6, 182, 212, ${alpha})`],
    [0.66, `rgba(99, 102, 241, ${alpha})`],
    [1.0, `rgba(217, 70, 239, ${alpha})`],
  ];
  for (const [pos, col] of stops) {
    grad.addColorStop(Math.min(1, Math.max(0, (pos + shift * 0.15) % 1)), col);
  }
  // Ensure clean start/end anchors so canvas gradient never wraps harshly
  grad.addColorStop(0, `rgba(16, 185, 129, ${alpha})`);
  grad.addColorStop(1, `rgba(217, 70, 239, ${alpha})`);
  return grad;
}

function mixRgb (lightRgb, darkRgb, alpha = 1) {
  const r = Math.round(lightRgb[0] + (darkRgb[0] - lightRgb[0]) * smoothedDarkMix);
  const g = Math.round(lightRgb[1] + (darkRgb[1] - lightRgb[1]) * smoothedDarkMix);
  const b = Math.round(lightRgb[2] + (darkRgb[2] - lightRgb[2]) * smoothedDarkMix);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// ============================================================
// ACT 1: ACCELERATION ORBITAL ARCS AROUND COBE GLOBE
// ============================================================
function drawAct1Orbits (ctx, weight) {
  if (weight <= 0.01) {
    return;
  }
  ctx.save();
  ctx.globalAlpha = weight;
  const cx = isMobileViewport ? viewW * 0.5 : viewW * 0.74;
  const cy = isMobileViewport ? viewH * 0.42 : viewH * 0.50;
  const rBase = Math.min(viewW, viewH) * (isMobileViewport ? 0.27 : 0.26);

  for (let k = 0; k < 2; k++) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.34 + k * 0.18);
    ctx.beginPath();
    ctx.ellipse(0, 0, rBase * (1.22 + k * 0.14), rBase * (0.42 + k * 0.08), 0, 0, Math.PI * 2);
    ctx.strokeStyle = createNujinLinearGradient(ctx, -rBase, 0, rBase, 0, 0.38 - k * 0.12);
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Traveling luminous acceleration spark
    const ang = elapsedClock * (0.55 - k * 0.18) + k * 2.1;
    const sx = Math.cos(ang) * rBase * (1.22 + k * 0.14);
    const sy = Math.sin(ang) * rBase * (0.42 + k * 0.08);
    ctx.beginPath();
    ctx.arc(sx, sy, 3.0, 0, Math.PI * 2);
    ctx.fillStyle = k === 0 ? 'rgba(6, 182, 212, 0.9)' : 'rgba(217, 70, 239, 0.85)';
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

// ============================================================
// ACT 2: NOISE -> FILTER MERIDIAN -> CLEANED SIGNAL (ZOOM & SWEEP)
// ============================================================
function drawAct2Gap (ctx, weight) {
  if (weight <= 0.01) {
    return;
  }
  const g = smoothedGapU;
  const m = isMobileViewport;
  const zoomIn = smoothstep(0.06, 0.44, g);
  const sweepOver = smoothstep(0.46, 0.88, g);

  const focusU = 0.50 - zoomIn * 0.23 + sweepOver * 0.47;
  const screenAnchorX = viewW * (m ? 0.50 : 0.50 + zoomIn * 0.22 - sweepOver * 0.44);
  const screenAnchorY = viewH * (0.68 - zoomIn * 0.16);
  const camScale = (m ? 0.70 : 0.80) + zoomIn * (m ? 0.44 : 0.78) - sweepOver * (m ? 0.08 : 0.18);

  const sceneW = m ? viewW * 1.45 : viewW * 1.10;
  const sceneH = viewH * 0.30;

  ctx.save();
  ctx.globalAlpha = weight;
  ctx.translate(screenAnchorX - smoothedPointerX * 10, screenAnchorY - smoothedPointerY * 8);
  ctx.scale(camScale, camScale);
  ctx.translate(-(focusU - 0.5) * sceneW, 0);

  const leftX = -sceneW * 0.5;

  // Subtle architectural horizontal grid ticks
  ctx.strokeStyle = mixRgb([15, 23, 42], [255, 255, 255], 0.06);
  ctx.lineWidth = 1;
  for (let row = -2; row <= 2; row++) {
    const yy = row * (sceneH * 0.22);
    ctx.beginPath();
    ctx.moveTo(leftX, yy);
    ctx.lineTo(leftX + sceneW, yy);
    ctx.stroke();
  }

  // Clean Institutional Volatility Envelope (right side u >= 0.5)
  const midIdx = Math.floor(GAP_SAMPLES * 0.5);
  ctx.beginPath();
  for (let i = midIdx; i < GAP_SAMPLES; i++) {
    const x = leftX + (i / (GAP_SAMPLES - 1)) * sceneW;
    const y = -gapUpperY[i] * sceneH;
    if (i === midIdx) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  for (let i = GAP_SAMPLES - 1; i >= midIdx; i--) {
    const x = leftX + (i / (GAP_SAMPLES - 1)) * sceneW;
    const y = -gapLowerY[i] * sceneH;
    ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(16, 185, 129, 0.10)';
  ctx.fill();

  // Left half: Erratic Crimson Retail Whipsaw Noise
  ctx.beginPath();
  for (let i = 0; i <= midIdx + 2; i++) {
    const x = leftX + (i / (GAP_SAMPLES - 1)) * sceneW;
    const shimmer = reducedMotion ? 0 : Math.sin(elapsedClock * 2.2 + i * 0.35) * 2.5;
    const y = -gapNoiseY[i] * sceneH + shimmer;
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.strokeStyle = 'rgba(244, 63, 94, 0.85)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Secondary ghosted retail indicator lag line (illustrating false signal trap)
  ctx.beginPath();
  for (let i = 4; i <= midIdx; i++) {
    const x = leftX + (i / (GAP_SAMPLES - 1)) * sceneW;
    const y = -gapNoiseY[i - 4] * sceneH * 0.55;
    if (i === 4) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.setLineDash([4, 5]);
  ctx.strokeStyle = 'rgba(251, 146, 60, 0.55)';
  ctx.lineWidth = 1.1;
  ctx.stroke();
  ctx.setLineDash([]);

  // Right half: Clean Institutional Denoised Trajectory
  ctx.beginPath();
  for (let i = midIdx; i < GAP_SAMPLES; i++) {
    const x = leftX + (i / (GAP_SAMPLES - 1)) * sceneW;
    const y = -gapCleanY[i] * sceneH;
    if (i === midIdx) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.strokeStyle = createNujinLinearGradient(ctx, 0, 0, sceneW * 0.5, 0, 0.95);
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Center Glowing Filter Meridian (u = 0.5 -> x = 0)
  const meridianGrad = ctx.createLinearGradient(0, -sceneH * 0.72, 0, sceneH * 0.72);
  meridianGrad.addColorStop(0, 'rgba(16, 185, 129, 0)');
  meridianGrad.addColorStop(0.5, 'rgba(6, 182, 212, 0.95)');
  meridianGrad.addColorStop(1, 'rgba(217, 70, 239, 0)');
  ctx.beginPath();
  ctx.moveTo(0, -sceneH * 0.72);
  ctx.lineTo(0, sceneH * 0.72);
  ctx.strokeStyle = meridianGrad;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Crisp telemetry micro-labels
  ctx.font = '500 10px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(244, 63, 94, 0.72)';
  ctx.fillText('WHIPSAW NOISE', leftX + sceneW * 0.11, -sceneH * 0.48);
  ctx.fillText('DRAWDOWN CLIFF', leftX + sceneW * 0.25, sceneH * 0.44);

  ctx.fillStyle = mixRgb([15, 23, 42], [226, 232, 240], 0.58);
  ctx.fillText('NUJIN FILTER MERIDIAN', 10, -sceneH * 0.56);

  ctx.fillStyle = 'rgba(16, 185, 129, 0.85)';
  ctx.fillText('RISK-BOUNDED CHANNEL', leftX + sceneW * 0.63, -sceneH * 0.34);
  ctx.fillText('FRICTION-CLEARED EDGE', leftX + sceneW * 0.73, sceneH * 0.22);

  ctx.restore();
}

// ============================================================
// ACT 3: MINIMALIST STRIPE AURORA + SWISS APERTURE RINGS (SURFACE)
// ============================================================
function drawAct3Surface (ctx, weight) {
  if (weight <= 0.01) {
    return;
  }
  ctx.save();
  ctx.globalAlpha = weight;
  const cx = isMobileViewport ? viewW * 0.5 : viewW * 0.71;
  const cy = isMobileViewport ? viewH * 0.38 : viewH * 0.51;
  const maxR = Math.min(viewW, viewH) * 0.27;

  // Soft Apple-style diffused aurora gradient glow
  const aura = ctx.createRadialGradient(cx, cy, maxR * 0.05, cx, cy, maxR * 1.15);
  aura.addColorStop(0, 'rgba(6, 182, 212, 0.16)');
  aura.addColorStop(0.45, 'rgba(99, 102, 241, 0.11)');
  aura.addColorStop(0.75, 'rgba(217, 70, 239, 0.06)');
  aura.addColorStop(1, 'rgba(245, 247, 252, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, cy, maxR * 1.15, 0, Math.PI * 2);
  ctx.fill();

  // 4 calm Swiss concentric precision rings
  for (let i = 0; i < 4; i++) {
    const pulse = reducedMotion ? 0 : Math.sin(elapsedClock * 1.3 - i * 0.9) * 5;
    const r = maxR * (0.34 + i * 0.20) + pulse;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = i === 1
      ? createNujinLinearGradient(ctx, cx - r, cy, cx + r, cy, 0.55)
      : `rgba(15, 23, 42, ${0.14 - i * 0.025})`;
    ctx.lineWidth = i === 1 ? 1.5 : 1.0;
    ctx.stroke();
  }

  // Subtle calibrated cardinal ticks on outer ring
  const outerR = maxR * 0.94;
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.18)';
  ctx.lineWidth = 1;
  for (let t = 0; t < 24; t++) {
    const a = (t / 24) * Math.PI * 2 + elapsedClock * 0.04;
    const len = t % 6 === 0 ? 9 : 4;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (outerR - len), cy + Math.sin(a) * (outerR - len));
    ctx.lineTo(cx + Math.cos(a) * outerR, cy + Math.sin(a) * outerR);
    ctx.stroke();
  }
  ctx.restore();
}

// ============================================================
// ACT 4: MULTI-SCALE OSCILLOSCOPE & SEALED OOS WALL (LEFT STAGE)
// ============================================================
function drawAct4Engine (ctx, weight) {
  if (weight <= 0.01) {
    return;
  }
  ctx.save();
  ctx.globalAlpha = weight;
  const m = isMobileViewport;
  const bx = m ? viewW * 0.08 : viewW * 0.05;
  const bw = m ? viewW * 0.84 : viewW * 0.40;
  const by = viewH * 0.24;
  const bh = viewH * 0.52;
  const wallX = bx + bw * 0.72;

  ctx.font = '500 10px "JetBrains Mono", monospace';

  // 5 decomposed multi-scale harmonic bands (left of Sealed OOS Wall)
  engineWaveBands.forEach((band, idx) => {
    const rowY = by + ((idx + 0.5) / 5) * bh;
    const rowH = bh / 12;

    // Subtle baseline rail
    ctx.beginPath();
    ctx.moveTo(bx + 26, rowY);
    ctx.lineTo(wallX - 6, rowY);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Label
    ctx.fillStyle = 'rgba(148, 163, 184, 0.72)';
    ctx.fillText(band.label, bx, rowY + 3);

    // Live harmonic waveform
    ctx.beginPath();
    for (let s = 0; s < ENGINE_SAMPLES; s++) {
      const u = s / (ENGINE_SAMPLES - 1);
      const x = bx + 28 + u * (wallX - bx - 36);
      const phaseShift = reducedMotion ? 0 : Math.sin(u * 8 - elapsedClock * (1.2 + idx * 0.2)) * 2.5;
      const y = rowY + band.data[s] * rowH + phaseShift;
      if (s === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.strokeStyle = idx === 2
      ? createNujinLinearGradient(ctx, bx, rowY, wallX, rowY, 0.92)
      : 'rgba(6, 182, 212, 0.55)';
    ctx.lineWidth = idx === 2 ? 1.8 : 1.15;
    ctx.stroke();
  });

  // Sealed OOS Wall divider
  ctx.beginPath();
  ctx.setLineDash([5, 4]);
  ctx.moveTo(wallX, by - 12);
  ctx.lineTo(wallX, by + bh + 12);
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.85)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = 'rgba(34, 211, 238, 0.9)';
  ctx.fillText('SEALED OOS', wallX - 28, by - 20);

  // Blind forward test steps emerging right of Sealed OOS Wall
  const oosW = bx + bw - wallX - 10;
  const oosBaseY = by + bh * 0.76;
  ctx.beginPath();
  engineOosSteps.forEach((val, idx) => {
    const sx = wallX + 10 + (idx / (engineOosSteps.length - 1)) * oosW;
    const sy = oosBaseY - val * bh * 0.56;
    if (idx === 0) {
      ctx.moveTo(sx, sy);
    } else {
      ctx.lineTo(sx, sy);
    }
  });
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.95)';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  ctx.fillStyle = 'rgba(16, 185, 129, 0.85)';
  ctx.fillText('BLIND PASS', wallX + 12, by + bh * 0.18);
  ctx.restore();
}

// ============================================================
// ACT 5: 8-GATE MONTE CARLO STRATEGY FUNNEL (DEEP OBSIDIAN)
// ============================================================
function drawAct5Gates (ctx, weight) {
  if (weight <= 0.01) {
    return;
  }
  ctx.save();
  ctx.globalAlpha = weight;
  const bx = viewW * 0.10;
  const bw = viewW * 0.80;
  const by = viewH * 0.51;
  const bh = viewH * 0.13;
  const midY = by + bh * 0.65;

  // 8 calibrated vertical hairline gate columns
  ctx.font = '500 10px "JetBrains Mono", monospace';
  for (let g = 1; g <= 8; g++) {
    const gx = bx + ((g - 0.5) / 8) * bw;
    ctx.beginPath();
    ctx.moveTo(gx, by);
    ctx.lineTo(gx, by + bh);
    ctx.strokeStyle = g === 8 ? 'rgba(16, 185, 129, 0.40)' : 'rgba(255, 255, 255, 0.10)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = g === 8 ? 'rgba(16, 185, 129, 0.85)' : 'rgba(148, 163, 184, 0.55)';
    ctx.fillText(`G0${g}`, gx - 10, by - 8);
  }

  // Draw failing trajectories first (muted crimson/slate terminating at their failure gate)
  mcPaths.forEach((path) => {
    if (path.isSurvivor) {
      return;
    }
    const maxU = path.failGate / 8;
    const maxStep = Math.floor(maxU * (MC_STEPS - 1));
    ctx.beginPath();
    for (let s = 0; s <= maxStep; s++) {
      const u = s / (MC_STEPS - 1);
      const px = bx + u * bw;
      const py = midY - path.pts[s] * bh * 0.65;
      if (s === 0) {
        ctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.14)';
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // Draw 7 surviving curves glowing brightly past Gate 8
  const survivorGrad = createNujinLinearGradient(ctx, bx, midY, bx + bw, by, 0.92);
  mcPaths.forEach((path) => {
    if (!path.isSurvivor) {
      return;
    }
    ctx.beginPath();
    for (let s = 0; s < MC_STEPS; s++) {
      const u = s / (MC_STEPS - 1);
      const px = bx + u * bw;
      const py = midY - path.pts[s] * bh * 0.72;
      if (s === 0) {
        ctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.strokeStyle = survivorGrad;
    ctx.lineWidth = 1.9;
    ctx.stroke();

    // Animated traveling light bead along surviving strategies
    const beadU = reducedMotion ? 0.92 : (elapsedClock * 0.22 + path.phase) % 1;
    const idx = Math.min(MC_STEPS - 1, Math.floor(beadU * (MC_STEPS - 1)));
    const mx = bx + beadU * bw;
    const my = midY - path.pts[idx] * bh * 0.72;
    ctx.beginPath();
    ctx.arc(mx, my, 2.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(34, 211, 238, 0.95)';
    ctx.fill();
  });

  ctx.restore();
}

// ============================================================
// ACT 6: COMPOUNDING EQUITY CURVE + CAPITAL SHIELD (RIGHT STAGE)
// ============================================================
function drawAct6Outcome (ctx, weight) {
  if (weight <= 0.01) {
    return;
  }
  ctx.save();
  ctx.globalAlpha = weight;
  const m = isMobileViewport;
  const bx = m ? viewW * 0.08 : viewW * 0.60;
  const bw = m ? viewW * 0.84 : viewW * 0.34;
  const by = viewH * 0.25;
  const bh = viewH * 0.40;
  const shieldY = by + bh * 0.88;

  // Gradient area fill beneath compounding equity curve
  ctx.beginPath();
  for (let i = 0; i < OUTCOME_SAMPLES; i++) {
    const u = i / (OUTCOME_SAMPLES - 1);
    const x = bx + u * bw;
    const y = shieldY - outcomeY[i] * bh * 0.84;
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.lineTo(bx + bw, shieldY);
  ctx.lineTo(bx, shieldY);
  ctx.closePath();

  const areaGrad = ctx.createLinearGradient(bx, by, bx, shieldY);
  areaGrad.addColorStop(0, 'rgba(16, 185, 129, 0.28)');
  areaGrad.addColorStop(0.55, 'rgba(6, 182, 212, 0.12)');
  areaGrad.addColorStop(1, 'rgba(99, 102, 241, 0.0)');
  ctx.fillStyle = areaGrad;
  ctx.fill();

  // Smooth ascending equity stroke
  ctx.beginPath();
  for (let i = 0; i < OUTCOME_SAMPLES; i++) {
    const u = i / (OUTCOME_SAMPLES - 1);
    const x = bx + u * bw;
    const y = shieldY - outcomeY[i] * bh * 0.84;
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.strokeStyle = createNujinLinearGradient(ctx, bx, shieldY, bx + bw, by, 0.96);
  ctx.lineWidth = 2.6;
  ctx.stroke();

  // Pulsing live frontier dot
  const endX = bx + bw;
  const endY = shieldY - outcomeY[OUTCOME_SAMPLES - 1] * bh * 0.84;
  const pulseR = 5 + (reducedMotion ? 0 : Math.sin(elapsedClock * 3.0) * 2.5);
  ctx.beginPath();
  ctx.arc(endX, endY, pulseR, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(endX, endY, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = '#10b981';
  ctx.fill();

  // Crisp dashed Capital Shield horizontal guardrail floor
  ctx.beginPath();
  ctx.setLineDash([5, 5]);
  ctx.moveTo(bx, shieldY);
  ctx.lineTo(bx + bw, shieldY);
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.65)';
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.font = '500 10px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(16, 185, 129, 0.88)';
  ctx.fillText('CAPITAL SHIELD · MAX DRAWDOWN FLOOR', bx, shieldY + 16);
  ctx.restore();
}

// ============================================================
// ACT 7: ECOSYSTEM ORBITAL HORIZON RINGS AROUND COBE GLOBE
// ============================================================
function drawAct7Orbits (ctx, weight) {
  if (weight <= 0.01) {
    return;
  }
  ctx.save();
  ctx.globalAlpha = weight;
  const cx = viewW * 0.5;
  const cy = isMobileViewport ? viewH * 0.28 : viewH * 0.34;
  const rx = Math.min(viewW, viewH) * (isMobileViewport ? 0.32 : 0.36);

  for (let k = 0; k < 2; k++) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(k === 0 ? -0.18 : 0.24);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * (1.0 + k * 0.22), rx * (0.30 + k * 0.08), 0, 0, Math.PI * 2);
    ctx.strokeStyle = mixRgb([15, 23, 42], [255, 255, 255], k === 0 ? 0.16 : 0.11);
    ctx.lineWidth = 1;
    ctx.stroke();

    const nodes = k === 0 ? 2 : 3;
    for (let n = 0; n < nodes; n++) {
      const a = elapsedClock * (k === 0 ? 0.22 : -0.15) + (n / nodes) * Math.PI * 2;
      const nx = Math.cos(a) * rx * (1.0 + k * 0.22);
      const ny = Math.sin(a) * rx * (0.30 + k * 0.08);
      ctx.beginPath();
      ctx.arc(nx, ny, k === 0 ? 4.2 : 3.2, 0, Math.PI * 2);
      ctx.fillStyle = k === 0 ? '#10b981' : mixRgb([99, 102, 241], [148, 163, 184], 0.6);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}

function updateCanvasLayout () {
  if (typeof window === 'undefined') {
    return;
  }
  viewW = window.innerWidth;
  viewH = window.innerHeight;
  viewDpr = Math.min(window.devicePixelRatio || 1, 2);
  isMobileViewport = viewW < 1024;

  const c = cinemaCanvasRef.value;
  if (c && ctx2d) {
    c.width = Math.round(viewW * viewDpr);
    c.height = Math.round(viewH * viewDpr);
    ctx2d.setTransform(viewDpr, 0, 0, viewDpr, 0, 0);
  }
}

function updateGlobeTransform (w1, w7) {
  const wrap = globeWrapRef.value;
  if (!wrap) {
    return;
  }
  const alpha = Math.max(w1, w7 * 0.46);
  if (alpha <= 0.01 || webglFailed.value) {
    wrap.style.opacity = '0';
    wrap.style.visibility = 'hidden';
    return false;
  }
  wrap.style.visibility = 'visible';
  wrap.style.opacity = alpha.toFixed(3);

  const m = isMobileViewport;
  const blend7 = w7 / Math.max(0.001, w1 + w7);
  const tx = (m ? 0 : 27) * (1 - blend7) - smoothedPointerX * 1.2;
  const ty = (m ? -8 : 0) * (1 - blend7) + (m ? -18 : -16) * blend7 - smoothedPointerY * 0.9;
  const scale = (m ? 0.72 : 0.86) * (1 - blend7) + (m ? 0.56 : 0.64) * blend7;

  wrap.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;
  return true;
}

function animateFrame (timestamp) {
  if (isDisposed) {
    return;
  }
  rafId = window.requestAnimationFrame(animateFrame);
  if (document.hidden) {
    lastTimestamp = timestamp;
    return;
  }

  const rawDt = lastTimestamp ? Math.min(0.25, (timestamp - lastTimestamp) / 1000) : 0.016;
  const dt = Math.min(0.05, rawDt);
  lastTimestamp = timestamp;
  if (!reducedMotion) {
    elapsedClock += dt;
  }

  const jumpDist = Math.abs(props.storyProgress - smoothedT);
  const scrollSpeed = jumpDist > 0.2 ? 18.0 : 10.5;
  const scrollAlpha = reducedMotion ? 1 : 1 - Math.exp(-scrollSpeed * rawDt);
  smoothedT += (props.storyProgress - smoothedT) * scrollAlpha;
  if (Math.abs(props.storyProgress - smoothedT) < 0.0008) {
    smoothedT = props.storyProgress;
  }

  const gapAlpha = reducedMotion ? 1 : 1 - Math.exp(-10.0 * rawDt);
  smoothedGapU += (props.gapSubProgress - smoothedGapU) * gapAlpha;
  if (Math.abs(props.gapSubProgress - smoothedGapU) < 0.0008) {
    smoothedGapU = props.gapSubProgress;
  }

  const pointerAlpha = 1 - Math.exp(-5.0 * rawDt);
  smoothedPointerX += (pointerX - smoothedPointerX) * pointerAlpha;
  smoothedPointerY += (pointerY - smoothedPointerY) * pointerAlpha;

  const targetDark = props.chapterSurfaceTone === 'dark' ? 1.0 : 0.0;
  const darkAlpha = reducedMotion ? 1 : 1 - Math.exp(-14.0 * rawDt);
  smoothedDarkMix += (targetDark - smoothedDarkMix) * darkAlpha;

  const w1 = computeActWeight(smoothedT, 0.00, 0.155);
  const w2 = computeActWeight(smoothedT, 1 / 6, 0.155);
  const w3 = computeActWeight(smoothedT, 2 / 6, 0.15);
  const w4 = computeActWeight(smoothedT, 3 / 6, 0.15);
  const w5 = computeActWeight(smoothedT, 4 / 6, 0.15);
  const w6 = computeActWeight(smoothedT, 5 / 6, 0.15);
  const w7 = computeActWeight(smoothedT, 1.00, 0.17);

  const globeVisible = updateGlobeTransform(w1, w7);
  if (globeInstance && globeVisible) {
    if (!reducedMotion) {
      globePhi += dt * 0.18;
    }
    cobeUpdateState.phi = globePhi + smoothedPointerX * 0.12;
    cobeUpdateState.theta = 0.22 + smoothedPointerY * 0.10;
    cobeUpdateState.dark = smoothedDarkMix;
    cobeUpdateState.mapBrightness = 5.6 + smoothedDarkMix * 2.0;

    cobeBaseColor[0] = 0.82 + (0.16 - 0.82) * smoothedDarkMix;
    cobeBaseColor[1] = 0.87 + (0.24 - 0.87) * smoothedDarkMix;
    cobeBaseColor[2] = 0.95 + (0.36 - 0.95) * smoothedDarkMix;

    cobeGlowColor[0] = 0.86 + (0.07 - 0.86) * smoothedDarkMix;
    cobeGlowColor[1] = 0.93 + (0.22 - 0.93) * smoothedDarkMix;
    cobeGlowColor[2] = 1.00 + (0.38 - 1.00) * smoothedDarkMix;

    cobeMarkerColor[0] = 0.02 + 0.06 * smoothedDarkMix;
    cobeMarkerColor[1] = 0.64 + 0.24 * smoothedDarkMix;
    cobeMarkerColor[2] = 0.56 + 0.14 * smoothedDarkMix;

    cobeArcColor[0] = 0.04 + 0.22 * smoothedDarkMix;
    cobeArcColor[1] = 0.68 + 0.18 * smoothedDarkMix;
    cobeArcColor[2] = 0.86 + 0.10 * smoothedDarkMix;

    globeInstance.update(cobeUpdateState);
  }

  if (ctx2d) {
    ctx2d.clearRect(0, 0, viewW, viewH);
    drawAct1Orbits(ctx2d, w1);
    drawAct2Gap(ctx2d, w2);
    drawAct3Surface(ctx2d, w3);
    drawAct4Engine(ctx2d, w4);
    drawAct5Gates(ctx2d, w5);
    drawAct6Outcome(ctx2d, w6);
    drawAct7Orbits(ctx2d, w7);
  }
}

function handlePointerMove (event) {
  pointerX = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
  pointerY = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
}

onMounted(() => {
  if (typeof window === 'undefined') {
    return;
  }
  if (typeof window.matchMedia === 'function') {
    reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  precomputeTelemetry();

  const c2d = cinemaCanvasRef.value;
  if (c2d) {
    ctx2d = c2d.getContext('2d');
  }
  updateCanvasLayout();

  smoothedT = props.storyProgress;
  smoothedGapU = props.gapSubProgress;
  smoothedDarkMix = props.chapterSurfaceTone === 'dark' ? 1.0 : 0.0;

  // Initialize cobe 16,000-dot WebGL Earth Globe
  const gCanvas = globeCanvasRef.value;
  if (gCanvas) {
    try {
      const sizePx = 540;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      gCanvas.width = sizePx * dpr;
      gCanvas.height = sizePx * dpr;
      globeInstance = createGlobe(gCanvas, {
        devicePixelRatio: dpr,
        width: sizePx * dpr,
        height: sizePx * dpr,
        phi: globePhi,
        theta: 0.22,
        dark: smoothedDarkMix,
        diffuse: 1.3,
        scale: 1.04,
        mapSamples: 16000,
        mapBrightness: 6.2,
        baseColor: cobeBaseColor,
        markerColor: cobeMarkerColor,
        glowColor: cobeGlowColor,
        arcColor: cobeArcColor,
        arcWidth: 0.35,
        arcHeight: 0.24,
        markers: [
          { location: [50.1109, 8.6821], size: 0.05 }, // Frankfurt
          { location: [51.5074, -0.1278], size: 0.06 }, // London
          { location: [40.7128, -74.006], size: 0.06 }, // New York
          { location: [47.3769, 8.5417], size: 0.04 }, // Zurich
          { location: [1.3521, 103.8198], size: 0.05 }, // Singapore
          { location: [35.6762, 139.6503], size: 0.05 }, // Tokyo
          { location: [25.2048, 55.2708], size: 0.04 }, // Dubai
          { location: [-33.8688, 151.2093], size: 0.04 }, // Sydney
        ],
        arcs: [
          { from: [50.1109, 8.6821], to: [40.7128, -74.006] },
          { from: [51.5074, -0.1278], to: [1.3521, 103.8198] },
          { from: [40.7128, -74.006], to: [35.6762, 139.6503] },
          { from: [25.2048, 55.2708], to: [1.3521, 103.8198] },
          { from: [1.3521, 103.8198], to: [-33.8688, 151.2093] },
        ],
      });
    } catch {
      webglFailed.value = true;
    }
  }

  window.addEventListener('resize', updateCanvasLayout, { passive: true });
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  rafId = window.requestAnimationFrame(animateFrame);
});

onBeforeUnmount(() => {
  isDisposed = true;
  if (rafId) {
    window.cancelAnimationFrame(rafId);
  }
  window.removeEventListener('resize', updateCanvasLayout);
  window.removeEventListener('pointermove', handlePointerMove);
  if (globeInstance && typeof globeInstance.destroy === 'function') {
    globeInstance.destroy();
    globeInstance = null;
  }
  ctx2d = null;
});
</script>
