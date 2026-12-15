<template>
  <div
    class="rounded-2xl sm:rounded-3xl border overflow-hidden shadow-2xl transition-colors duration-300"
    :class="isDark
      ? 'bg-[#0b1120]/95 border-white/15 shadow-black/60'
      : 'bg-white/95 border-slate-900/12 shadow-slate-900/10'"
  >
    <!-- Window Title Bar -->
    <div
      class="px-4 py-2.5 border-b flex items-center justify-between gap-3 text-xs font-mono"
      :class="isDark ? 'bg-[#070b14] border-white/10 text-slate-400' : 'bg-slate-50 border-slate-200/90 text-slate-500'"
    >
      <div class="flex items-center gap-3 min-w-0">
        <div class="flex items-center gap-1.5 shrink-0">
          <span class="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div class="flex items-center gap-1.5 min-w-0 overflow-hidden">
          <span
            class="px-2.5 py-0.5 rounded-md truncate font-medium"
            :class="isDark ? 'bg-white/10 text-slate-100' : 'bg-white text-slate-800 border border-slate-200/80 shadow-2xs'"
          >
            nujinSkills · Agent
          </span>
          <span
            v-if="showReport"
            class="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md truncate font-medium transition-all duration-500"
            :class="isDark
              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25'
              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'"
          >
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>XAU/USD Report</span>
          </span>
        </div>
      </div>

      <div class="flex items-center gap-2 shrink-0">
        <span
          class="hidden sm:inline-block text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full"
          :class="showReport
            ? (isDark ? 'bg-emerald-500/15 text-emerald-300' : 'bg-emerald-100 text-emerald-700')
            : (isDark ? 'bg-cyan-500/15 text-cyan-300' : 'bg-cyan-100 text-cyan-700')"
        >
          {{ statusLabel }}
        </span>
        <button
          type="button"
          class="px-2 py-0.5 rounded-md text-[11px] transition cursor-pointer border"
          :class="isDark
            ? 'border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
            : 'border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'"
          @click="restartDemo"
        >
          &#8635; Replay
        </button>
      </div>
    </div>

    <!-- Split-Screen Workspace -->
    <div class="flex flex-col md:flex-row min-h-[410px] sm:min-h-[430px]">
      <!-- LEFT PANE: AI Agent Conversation -->
      <div
        class="flex flex-col justify-between p-4 sm:p-5 transition-all duration-700 ease-out"
        :class="[
          showReport ? 'md:w-[46%] md:border-r' : 'w-full',
          isDark ? 'border-white/10' : 'border-slate-200/80'
        ]"
      >
        <div class="space-y-3.5">
          <!-- User Prompt Bubble -->
          <div v-if="typedPrompt.length > 0" class="flex justify-end">
            <div
              class="max-w-[92%] rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed font-medium"
              :class="isDark
                ? 'bg-white/10 text-white border border-white/10'
                : 'bg-slate-900 text-white'"
            >
              <span>{{ typedPrompt }}</span>
              <span
                v-if="phase === 'typing'"
                class="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-emerald-400 animate-pulse"
              />
            </div>
          </div>

          <!-- Agent Execution Steps -->
          <div v-if="visibleSteps > 0" class="space-y-2 pt-1">
            <div
              class="text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5"
              :class="isDark ? 'text-slate-400' : 'text-slate-500'"
            >
              <span
                class="w-1.5 h-1.5 rounded-full"
                :class="visibleSteps < agentSteps.length ? 'bg-cyan-400 animate-ping' : 'bg-emerald-500'"
              />
              <span>{{ visibleSteps < agentSteps.length ? 'Working…' : 'Protocol complete · 14s' }}</span>
            </div>

            <div class="space-y-1.5">
              <div
                v-for="(step, idx) in agentSteps"
                v-show="idx < visibleSteps"
                :key="step"
                class="flex items-start gap-2 text-[11px] sm:text-xs font-mono leading-snug transition-opacity duration-300"
                :class="isDark ? 'text-slate-300' : 'text-slate-700'"
              >
                <span
                  v-if="idx < visibleSteps - 1 || showResponse"
                  class="text-emerald-500 font-bold shrink-0 mt-0.5"
                >
                  &#10003;
                </span>
                <span
                  v-else
                  class="text-cyan-500 shrink-0 mt-0.5 animate-spin inline-block"
                >
                  &#9696;
                </span>
                <span>{{ step }}</span>
              </div>
            </div>
          </div>

          <!-- Agent Final Response -->
          <div
            v-if="showResponse"
            class="space-y-2.5 pt-1 transition-all duration-500"
          >
            <p
              class="text-xs sm:text-[13px] leading-relaxed"
              :class="isDark ? 'text-slate-200' : 'text-slate-700'"
            >
              Done. <strong :class="isDark ? 'text-white' : 'text-slate-950'">Gold Breakout v1</strong> passed all 8 stress gates on unseen data with <strong class="text-emerald-500">1.8% max DD</strong>. Paper bot is live—report opened on the right.
            </p>

            <!-- Report Artifact Chip (like IDE artifact card) -->
            <div
              class="p-2.5 rounded-xl border flex items-center justify-between gap-2 text-[11px] font-mono"
              :class="isDark
                ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                : 'bg-emerald-50/80 border-emerald-200 text-emerald-800'"
            >
              <span class="truncate">&lt;/&gt; Strategy Report · XAU/USD</span>
              <span class="shrink-0 font-semibold">8/8 Passed &rarr;</span>
            </div>
          </div>
        </div>

        <!-- Mock Input Bar at Bottom of Chat -->
        <div
          class="mt-4 pt-2.5 border-t flex items-center justify-between gap-2 text-[11px]"
          :class="isDark ? 'border-white/10 text-slate-500' : 'border-slate-200/80 text-slate-400'"
        >
          <span class="truncate">Ask anything about markets or risk rules…</span>
          <span
            class="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold shrink-0"
            :class="isDark ? 'bg-white/10 text-slate-300' : 'bg-slate-100 text-slate-600'"
          >
            nujinSkills
          </span>
        </div>
      </div>

      <!-- RIGHT PANE: Split-Screen Strategy Dashboard Report -->
      <div
        v-if="showReport"
        class="md:w-[54%] p-4 sm:p-5 flex flex-col justify-between gap-3.5 transition-all duration-700 ease-out"
        :class="isDark ? 'bg-[#080d19]' : 'bg-slate-50/75'"
      >
        <!-- Report Header -->
        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span
              class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold"
              :class="isDark
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25'
                : 'bg-emerald-100 text-emerald-800'"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              PAPER BOT · LIVE
            </span>
            <span class="text-[10px] font-mono" :class="isDark ? 'text-slate-400' : 'text-slate-500'">
              XAU/USD · 5m · Blind OOS
            </span>
          </div>
          <div
            class="font-display font-bold text-sm sm:text-base tracking-tight"
            :class="isDark ? 'text-white' : 'text-slate-950'"
          >
            Gold Breakout v1 — Strategy Report
          </div>
        </div>

        <!-- 3 KPI Cards -->
        <div class="grid grid-cols-3 gap-2">
          <div
            class="p-2.5 rounded-xl border"
            :class="isDark ? 'bg-white/[0.03] border-white/10' : 'bg-white border-slate-200/90'"
          >
            <div class="text-[9px] font-mono uppercase tracking-wider" :class="isDark ? 'text-slate-400' : 'text-slate-500'">
              OOS Return
            </div>
            <div class="text-sm sm:text-base font-display font-bold text-emerald-500 mt-0.5">
              +18.4%
            </div>
          </div>

          <div
            class="p-2.5 rounded-xl border"
            :class="isDark ? 'bg-white/[0.03] border-white/10' : 'bg-white border-slate-200/90'"
          >
            <div class="text-[9px] font-mono uppercase tracking-wider" :class="isDark ? 'text-slate-400' : 'text-slate-500'">
              Max DD
            </div>
            <div
              class="text-sm sm:text-base font-display font-bold mt-0.5"
              :class="isDark ? 'text-white' : 'text-slate-900'"
            >
              1.8%
            </div>
          </div>

          <div
            class="p-2.5 rounded-xl border"
            :class="isDark ? 'bg-white/[0.03] border-white/10' : 'bg-white border-slate-200/90'"
          >
            <div class="text-[9px] font-mono uppercase tracking-wider" :class="isDark ? 'text-slate-400' : 'text-slate-500'">
              Payoff
            </div>
            <div
              class="text-sm sm:text-base font-display font-bold mt-0.5"
              :class="isDark ? 'text-cyan-300' : 'text-cyan-700'"
            >
              2.1R
            </div>
          </div>
        </div>

        <!-- Equity Curve + TP/SL Visual Chart -->
        <div
          class="p-3 rounded-xl border space-y-1.5"
          :class="isDark ? 'bg-[#050811] border-white/10' : 'bg-white border-slate-200/90'"
        >
          <div class="flex items-center justify-between text-[10px] font-mono">
            <span :class="isDark ? 'text-slate-300' : 'text-slate-600'">Blind OOS Equity Curve</span>
            <span class="text-emerald-500 font-semibold">R&sup2; 0.94 · DSR 0.97</span>
          </div>

          <svg viewBox="0 0 320 112" class="w-full h-24 sm:h-28 overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="nujinEquityFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#10b981" stop-opacity="0.28" />
                <stop offset="100%" stop-color="#10b981" stop-opacity="0.0" />
              </linearGradient>
              <linearGradient id="nujinEquityStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#10b981" />
                <stop offset="55%" stop-color="#06b6d4" />
                <stop offset="100%" stop-color="#6366f1" />
              </linearGradient>
            </defs>

            <!-- Subtle Grid & Risk/Reward Bands -->
            <rect x="0" y="10" width="320" height="22" fill="#10b981" opacity="0.07" rx="3" />
            <rect x="0" y="86" width="320" height="18" fill="#f43f5e" opacity="0.07" rx="3" />

            <line x1="0" y1="20" x2="320" y2="20" stroke="#10b981" stroke-opacity="0.35" stroke-dasharray="3 3" stroke-width="1" />
            <line x1="0" y1="56" x2="320" y2="56" :stroke="isDark ? '#ffffff' : '#0f172a'" stroke-opacity="0.08" stroke-width="1" />
            <line x1="0" y1="94" x2="320" y2="94" stroke="#f43f5e" stroke-opacity="0.35" stroke-dasharray="3 3" stroke-width="1" />

            <!-- Blind OOS vertical divider -->
            <line x1="198" y1="6" x2="198" y2="106" stroke="#06b6d4" stroke-opacity="0.45" stroke-dasharray="3 3" stroke-width="1" />
            <text x="203" y="16" fill="#06b6d4" font-size="8" font-family="monospace">BLIND OOS (33.3%)</text>

            <!-- Shaded Area -->
            <path
              d="M 4 92 L 32 86 L 58 88 L 86 74 L 114 77 L 144 62 L 172 64 L 198 52 L 226 44 L 254 47 L 284 28 L 314 16 L 314 106 L 4 106 Z"
              fill="url(#nujinEquityFill)"
            />

            <!-- Equity Line -->
            <path
              d="M 4 92 L 32 86 L 58 88 L 86 74 L 114 77 L 144 62 L 172 64 L 198 52 L 226 44 L 254 47 L 284 28 L 314 16"
              fill="none"
              stroke="url(#nujinEquityStroke)"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="equity-draw"
            />

            <!-- Live Endpoint Dot -->
            <circle cx="314" cy="16" r="4" fill="#10b981" />
            <circle cx="314" cy="16" r="8" fill="#10b981" opacity="0.25" />
          </svg>
        </div>

        <!-- 8-Gate Audit Pill Row -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[10px] font-mono">
          <div
            v-for="badge in gateBadges"
            :key="badge"
            class="px-2 py-1 rounded-lg border text-center truncate"
            :class="isDark
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
              : 'bg-emerald-50 border-emerald-200/80 text-emerald-800'"
          >
            &#10003; {{ badge }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

defineProps({
  isDark: {
    type: Boolean,
    default: false,
  },
});

const fullPrompt = 'Make me a prop-firm day-trading strategy for Gold with a 3% max drawdown to pass challenges.';

const agentSteps = [
  'Profiled XAU/USD (Months → Weeks → 5m Tape)',
  'Built causal breakout edge + dynamic stop ratchet',
  'Passed 8/8 Cynic Gates on Blind 33.3% OOS',
  'Started live Paper Bot & generated report',
];

const gateBadges = ['DSR 0.97', 'MC 1,000x', 'Fees ≤ 10%', 'OOS 8/8'];

const phase = ref('idle');
const typedPrompt = ref('');
const visibleSteps = ref(0);
const showResponse = ref(false);
const showReport = ref(false);

const statusLabel = computed(() => {
  if (showReport.value) {
    return 'Report Ready';
  }
  if (visibleSteps.value > 0) {
    return 'Running Protocol';
  }
  return 'Live Demo';
});

const timers = [];

function clearAllTimers () {
  while (timers.length) {
    clearTimeout(timers.pop());
  }
}

function schedule (fn, delay) {
  const id = setTimeout(fn, delay);
  timers.push(id);
}

function runSequence () {
  clearAllTimers();

  const prefersReduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    phase.value = 'done';
    typedPrompt.value = fullPrompt;
    visibleSteps.value = agentSteps.length;
    showResponse.value = true;
    showReport.value = true;
    return;
  }

  phase.value = 'typing';
  typedPrompt.value = '';
  visibleSteps.value = 0;
  showResponse.value = false;
  showReport.value = false;

  // 1. Type the prompt smoothly
  const charsPerTick = 2;
  const tickMs = 26;
  let i = 0;
  function typeNext () {
    i = Math.min(fullPrompt.length, i + charsPerTick);
    typedPrompt.value = fullPrompt.slice(0, i);
    if (i < fullPrompt.length) {
      schedule(typeNext, tickMs);
    } else {
      phase.value = 'working';
      // 2. Reveal agent steps sequentially
      schedule(() => { visibleSteps.value = 1; }, 450);
      schedule(() => { visibleSteps.value = 2; }, 1300);
      schedule(() => { visibleSteps.value = 3; }, 2200);
      schedule(() => { visibleSteps.value = 4; }, 3100);

      // 3. Agent reply
      schedule(() => {
        showResponse.value = true;
      }, 3750);

      // 4. Open split-screen Strategy Report
      schedule(() => {
        showReport.value = true;
        phase.value = 'done';
      }, 4250);

      // 5. Hold for reading, then loop cleanly
      schedule(() => {
        runSequence();
      }, 14500);
    }
  }

  schedule(typeNext, 450);
}

function restartDemo () {
  runSequence();
}

onMounted(() => {
  runSequence();
});

onBeforeUnmount(() => {
  clearAllTimers();
});
</script>

<style scoped>
.equity-draw {
  stroke-dasharray: 460;
  stroke-dashoffset: 460;
  animation: drawEquity 1.4s ease-out forwards;
}

@keyframes drawEquity {
  to {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .equity-draw {
    stroke-dasharray: none;
    stroke-dashoffset: 0;
    animation: none;
  }
}
</style>
