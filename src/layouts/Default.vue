<template>
  <div class="relative min-h-screen">
    <slot />
    <footer
      class="relative z-20 border-t transition-colors duration-500 backdrop-blur-xl"
      :class="isDark
        ? 'bg-[#070a12]/90 border-white/10 text-slate-300'
        : 'bg-white/85 border-slate-900/10 text-slate-700'"
    >
      <div class="max-w-6xl mx-auto px-6 sm:px-10 py-12">
        <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div class="space-y-2.5 max-w-md">
            <a href="#vision" class="inline-flex items-center gap-2.5">
              <span class="w-8 h-8 rounded-xl nujin-gradient-bg p-1.5 flex items-center justify-center">
                <img src="~/assets/logo.png" alt="NujinAI Logo" class="w-full h-full object-contain" />
              </span>
              <span
                class="font-display font-bold text-lg tracking-tight"
                :class="isDark ? 'text-white' : 'text-slate-950'"
              >
                Nujin<span class="nujin-gradient-text">AI</span>
              </span>
            </a>
            <p class="text-sm leading-relaxed" :class="isDark ? 'text-slate-400' : 'text-slate-600'">
              Markets aren&rsquo;t a casino. An open-source A-to-Z trading protocol built to protect capital first and make disciplined finance accessible to everyone.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3 text-xs font-medium">
            <a
              href="https://www.linkedin.com/company/nujinai/"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3.5 py-2 rounded-full border transition-colors"
              :class="isDark ? 'border-white/10 hover:border-white/30 text-slate-200' : 'border-slate-900/10 hover:border-slate-900/30 text-slate-800'"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/nujinAI/nujinSkills"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3.5 py-2 rounded-full border transition-colors"
              :class="isDark ? 'border-white/10 hover:border-white/30 text-slate-200' : 'border-slate-900/10 hover:border-slate-900/30 text-slate-800'"
            >
              nujinSkills
            </a>
            <a
              href="https://github.com/nujinAI/nujinAgent"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3.5 py-2 rounded-full border transition-colors"
              :class="isDark ? 'border-white/10 hover:border-white/30 text-slate-200' : 'border-slate-900/10 hover:border-slate-900/30 text-slate-800'"
            >
              nujinAgent
            </a>
            <a
              href="https://github.com/christonomous/CodeCapitalFreedom"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3.5 py-2 rounded-full border transition-colors"
              :class="isDark ? 'border-white/10 hover:border-white/30 text-slate-200' : 'border-slate-900/10 hover:border-slate-900/30 text-slate-800'"
            >
              Book
            </a>
            <a
              href="https://chris.nujin.ai/"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3.5 py-2 rounded-full border transition-colors"
              :class="isDark ? 'border-white/10 hover:border-white/30 text-slate-200' : 'border-slate-900/10 hover:border-slate-900/30 text-slate-800'"
            >
              Founder
            </a>
            <a
              href="https://linkedin.com/in/christonomous"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3.5 py-2 rounded-full border transition-colors"
              :class="isDark ? 'border-white/10 hover:border-white/30 text-slate-200' : 'border-slate-900/10 hover:border-slate-900/30 text-slate-800'"
            >
              Christopher Müller
            </a>
          </div>
        </div>

        <div
          class="mt-8 pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
          :class="isDark ? 'border-white/10 text-slate-500' : 'border-slate-900/10 text-slate-500'"
        >
          <p class="max-w-2xl leading-relaxed">
            <strong :class="isDark ? 'text-slate-300' : 'text-slate-700'">Research &amp; Educational Notice:</strong>
            NujinAI is an early-stage open-source software framework provided for educational and research purposes only—not financial or investment advice. Trading carries substantial risk of loss.
          </p>
          <p class="shrink-0">
            &copy; {{ new Date().getFullYear() }} NujinAI &middot; Open Source
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useTheme } from '~/composables/useTheme';

const { resolvedTheme } = useTheme();
const isDark = computed(() => resolvedTheme.value === 'dark');
</script>
