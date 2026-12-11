<template>
  <aside
    aria-label="Story chapters"
    class="hidden xl:flex fixed right-4 2xl:right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
  >
    <a
      v-for="(ch, index) in chapters"
      :key="ch.id"
      :href="`#${ch.id}`"
      class="group flex items-center gap-2.5 py-0.5"
    >
      <span
        class="text-[11px] font-mono tracking-wide transition-opacity duration-150 px-2 py-0.5 rounded-full"
        :class="[
          activeChapter === index
            ? (isDarkSection ? 'opacity-0 group-hover:opacity-100 2xl:opacity-100 text-white bg-white/15' : 'opacity-0 group-hover:opacity-100 2xl:opacity-100 text-slate-900 bg-slate-900/10')
            : (isDarkSection ? 'opacity-0 group-hover:opacity-100 text-slate-300 bg-[#050811]/80' : 'opacity-0 group-hover:opacity-100 text-slate-600 bg-white/80')
        ]"
      >
        {{ ch.label }}
      </span>
      <span
        class="block rounded-full transition-all duration-300"
        :class="[
          activeChapter === index
            ? 'w-2.5 h-6 nujin-gradient-bg'
            : (isDarkSection ? 'w-2 h-2 bg-white/25 group-hover:bg-white/60' : 'w-2 h-2 bg-slate-900/20 group-hover:bg-slate-900/55')
        ]"
      />
    </a>
  </aside>
</template>

<script setup>
defineProps({
  chapters: {
    type: Array,
    required: true,
  },
  activeChapter: {
    type: Number,
    default: 0,
  },
  isDarkSection: {
    type: Boolean,
    default: false,
  },
});
</script>
