<template>
  <header
    class="fixed top-0 inset-x-0 z-40 transition-colors duration-200 border-b backdrop-blur-xl"
    :class="isDarkSection
      ? 'bg-[#070b14]/90 border-white/10 text-slate-100'
      : 'bg-white/88 border-slate-900/10 text-slate-900'"
  >
    <div class="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
      <!-- Brand Mark -->
      <a href="#vision" class="flex items-center gap-2.5 group shrink-0">
        <span class="w-8 h-8 rounded-xl nujin-gradient-bg p-1.5 flex items-center justify-center">
          <img src="~/assets/logo.png" alt="NujinAI Logo" class="w-full h-full object-contain" />
        </span>
        <span class="font-display font-bold text-lg tracking-tight">
          Nujin<span class="nujin-gradient-text">AI</span>
        </span>
      </a>

      <!-- Minimal Section Links -->
      <nav
        aria-label="Primary navigation"
        class="hidden lg:flex items-center gap-7 text-xs font-medium tracking-tight"
      >
        <a
          v-for="item in navLinks"
          :key="item.href"
          :href="item.href"
          class="transition-colors duration-200"
          :class="isDarkSection
            ? 'text-slate-300 hover:text-white'
            : 'text-slate-600 hover:text-slate-950'"
        >
          {{ item.label }}
        </a>
      </nav>

      <!-- Right Controls: Automated Theme Toggle + GitHub -->
      <div class="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          :title="`Theme: ${themeLabel} (click to switch)`"
          :aria-label="`Theme: ${themeLabel}`"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer"
          :class="isDarkSection
            ? 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
            : 'border-slate-900/10 bg-slate-900/5 text-slate-700 hover:bg-slate-900/10'"
          @click="cycleTheme"
        >
          <!-- Auto / System Icon -->
          <svg v-if="preference === 'system'" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8M12 17v4" />
          </svg>
          <!-- Light Icon -->
          <svg v-else-if="preference === 'light'" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
          </svg>
          <!-- Dark Icon -->
          <svg v-else class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
          <span class="hidden sm:inline">{{ themeLabel }}</span>
        </button>

        <a
          href="https://github.com/nujinAI/nujinSkills"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-white nujin-gradient-bg"
        >
          <span>GitHub</span>
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </div>

    <!-- Scroll Progress Hairline -->
    <div class="h-[2px] w-full bg-transparent overflow-hidden">
      <div
        class="h-full nujin-gradient-rail transition-[width] duration-75 ease-out"
        :style="{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }"
      />
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { useTheme } from '~/composables/useTheme';

defineProps({
  isDarkSection: {
    type: Boolean,
    default: false,
  },
  scrollProgress: {
    type: Number,
    default: 0,
  },
});

const { preference, cycleTheme } = useTheme();

const themeLabel = computed(() => {
  if (preference.value === 'light') {
    return 'Light';
  }
  if (preference.value === 'dark') {
    return 'Dark';
  }
  return 'Auto';
});

const navLinks = [
  { label: 'The Gap', href: '#gap' },
  { label: 'How It Works', href: '#surface' },
  { label: 'Under the Hood', href: '#engine' },
  { label: '8 Gates', href: '#gates' },
  { label: 'Outcome', href: '#outcome' },
  { label: 'Start', href: '#start' },
  { label: 'The Book', href: '#book' },
];
</script>
