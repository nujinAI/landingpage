<template>
  <div class="relative min-h-screen overflow-x-clip">
    <!-- Continuous Scroll-Driven Cinema Visual Layer -->
    <NujinMovieCanvas
      :scroll-progress="scrollProgress"
      :story-progress="storyProgress"
      :gap-sub-progress="gapSubProgress"
      :active-chapter="activeChapter"
      :surface-dark="surfaceDark"
      :chapter-surface-tone="chapterSurfaceTone"
    />

    <!-- Adaptive Minimal Top Navigation -->
    <TopNav
      :is-dark-section="chapterSurfaceTone === 'dark'"
      :scroll-progress="scrollProgress"
    />

    <!-- Right Chapter Indicator Rail -->
    <ChapterRail
      :chapters="chapters"
      :active-chapter="activeChapter"
      :is-dark-section="chapterSurfaceTone === 'dark'"
    />

    <main class="relative z-10">
      <!-- ACT 1: HERO / VISION -->
      <section
        id="vision"
        :ref="(el) => setSectionRef(0, el)"
        class="min-h-screen flex items-center pt-28 pb-20 px-6 sm:px-10"
        :class="sectionIsDark(0) ? 'text-slate-100' : 'text-slate-900'"
      >
        <div class="max-w-7xl mx-auto w-full">
          <div class="max-w-2xl space-y-7 pt-24 lg:pt-0">
            <div
              class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wide border"
              :class="sectionIsDark(0)
                ? 'glass-surface-dark text-emerald-300 border-white/10'
                : 'glass-surface-light text-emerald-700 border-slate-900/10'"
            >
              <span class="w-2 h-2 rounded-full nujin-gradient-bg inline-block" />
              <span>Open Source &middot; 100% Free &middot; A-to-Z Framework</span>
            </div>

            <h1
              class="font-display font-extrabold tracking-tight leading-[1.04] text-4xl sm:text-6xl lg:text-7xl"
              :class="sectionIsDark(0) ? 'text-white' : 'text-slate-950'"
            >
              Institutional finance.
              <span class="block nujin-gradient-text mt-1">
                Built for everyone.
              </span>
            </h1>

            <p
              class="text-base sm:text-xl leading-relaxed max-w-xl"
              :class="sectionIsDark(0) ? 'text-slate-300' : 'text-slate-600'"
            >
              People don’t lose money in financial markets because markets are impossible—they lose because they lack institutional tools, routines, and processes.
              <strong :class="sectionIsDark(0) ? 'text-white' : 'text-slate-950'">NujinAI</strong>
              bridges that gap with an A-to-Z framework designed to protect capital first and grow it systematically.
            </p>

            <div class="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#start"
                class="px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base text-white nujin-gradient-bg inline-flex items-center gap-2 hover:-translate-y-0.5"
              >
                <span>Start in 60 seconds</span>
                <span aria-hidden="true">&rarr;</span>
              </a>

              <a
                href="#gap"
                class="px-6 py-3.5 rounded-full font-semibold text-sm sm:text-base transition inline-flex items-center gap-2"
                :class="sectionIsDark(0)
                  ? 'glass-surface-dark text-white hover:bg-white/10'
                  : 'glass-surface-light text-slate-900 hover:bg-white'"
              >
                <span>Watch the story</span>
              </a>

              <a
                href="https://github.com/nujinAI/nujinSkills"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-3 text-sm font-medium transition underline underline-offset-4"
                :class="sectionIsDark(0) ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'"
              >
                Explore GitHub
              </a>
            </div>

            <div class="pt-4 flex flex-col sm:flex-row sm:items-center gap-4 text-xs">
              <span
                class="inline-flex items-center gap-2 font-mono uppercase tracking-wider"
                :class="sectionIsDark(0) ? 'text-slate-400' : 'text-slate-500'"
              >
                <span class="w-4 h-[1px] bg-current opacity-50" />
                Scroll to move through the visual story
              </span>
              <span :class="sectionIsDark(0) ? 'text-slate-500' : 'text-slate-400'">
                Research &amp; educational use only &mdash; not investment advice.
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- ACT 2: THE GAP (WIDE OVERVIEW -> ZOOM INTO NOISE -> SWEEP TO CLEANED SIDE) -->
      <section
        id="gap"
        :ref="(el) => setSectionRef(1, el)"
        class="min-h-[175vh] py-28 px-6 sm:px-10"
        :class="sectionIsDark(1) ? 'text-slate-100' : 'text-slate-900'"
      >
        <div class="max-w-6xl mx-auto w-full space-y-28 lg:space-y-40">
          <!-- Establishing Shot Header -->
          <div class="max-w-2xl mx-auto text-center space-y-4">
            <span class="text-xs font-mono uppercase tracking-[0.2em] nujin-gradient-text font-semibold">
              01 &middot; The Gap
            </span>
            <h2
              class="font-display font-bold tracking-tight text-3xl sm:text-5xl lg:text-6xl leading-[1.08]"
              :class="sectionIsDark(1) ? 'text-white' : 'text-slate-950'"
            >
              Why most people lose money.
            </h2>
            <p
              class="text-base sm:text-lg leading-relaxed"
              :class="sectionIsDark(1) ? 'text-slate-300' : 'text-slate-600'"
            >
              Everyday investors enter the same markets as major funds—with none of the safety rails. Scroll deeper into the noise to see why unmanaged trading breaks accounts, and what changes across the threshold.
            </p>
          </div>

          <!-- Open Cinema Establishing Window -->
          <div class="h-32 sm:h-48 pointer-events-none" />

          <!-- Beat 2A: Zooming Into the Noise (Left Card while Crimson Chaos fills Right) -->
          <div class="max-w-xl lg:mr-auto">
            <div
              class="p-7 sm:p-8 rounded-3xl transition"
              :class="sectionIsDark(1) ? 'glass-surface-dark' : 'glass-surface-light'"
            >
              <div class="flex items-center justify-between mb-5">
                <span class="text-xs font-mono uppercase tracking-wider text-rose-500 font-semibold">
                  Inside the Noise &middot; Why Retail Loses
                </span>
                <span class="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              </div>
              <h3
                class="font-display font-bold text-xl sm:text-2xl mb-4"
                :class="sectionIsDark(1) ? 'text-white' : 'text-slate-950'"
              >
                Retail guesswork
              </h3>
              <ul
                class="space-y-3 text-sm leading-relaxed"
                :class="sectionIsDark(1) ? 'text-slate-300' : 'text-slate-600'"
              >
                <li>&bull; Hand-drawn lines and lagging indicators that look convincing only in hindsight.</li>
                <li>&bull; Spreads, fees, and slippage ignored until real capital begins bleeding.</li>
                <li>&bull; Emotional overrides and oversized bets after a winning or losing streak.</li>
                <li>&bull; No blind testing—strategies simply memorize past charts and fail tomorrow.</li>
              </ul>
            </div>
          </div>

          <!-- Beat 2B: Sweeping Across to the Cleaned Side (Right Card while Serene Waves fill Left) -->
          <div class="max-w-xl lg:ml-auto">
            <div
              class="p-7 sm:p-8 rounded-3xl nujin-gradient-border transition"
              :class="sectionIsDark(1) ? 'glass-surface-dark' : 'glass-surface-light'"
            >
              <div class="flex items-center justify-between mb-5">
                <span class="text-xs font-mono uppercase tracking-wider nujin-gradient-text font-semibold">
                  Across the Threshold &middot; The NujinAI Bridge
                </span>
                <span class="w-2.5 h-2.5 rounded-full nujin-gradient-bg" />
              </div>
              <h3
                class="font-display font-bold text-xl sm:text-2xl mb-4"
                :class="sectionIsDark(1) ? 'text-white' : 'text-slate-950'"
              >
                What professional profits actually require
              </h3>
              <ul
                class="space-y-3 text-sm leading-relaxed"
                :class="sectionIsDark(1) ? 'text-slate-300' : 'text-slate-600'"
              >
                <li>&bull; Hard risk caps locked in code before a single trade is considered.</li>
                <li>&bull; Real trading costs and market friction baked into every simulation.</li>
                <li>&bull; Blind unseen-data testing plus 8 adversarial survival checks.</li>
                <li>&bull; Risk-free live paper trading first—built at minimum to stop losses, and earn systematically.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- ACT 3: ON THE SURFACE (ALWAYS CRISP LIGHT) -->
      <section
        id="surface"
        :ref="(el) => setSectionRef(2, el)"
        class="min-h-[95vh] flex items-center py-28 px-6 sm:px-10 text-slate-900 bg-gradient-to-b from-[#f5f7fc]/80 via-[#f5f7fc]/45 to-[#f5f7fc]/75"
      >
        <div class="max-w-7xl mx-auto w-full">
          <div class="max-w-2xl space-y-8">
            <div class="space-y-4">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-slate-900/10 text-xs font-mono uppercase tracking-wider text-slate-600 shadow-sm">
                <span class="w-2 h-2 rounded-full bg-emerald-500" />
                <span>02 &middot; On the Surface</span>
              </div>
              <h2 class="font-display font-bold tracking-tight text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-slate-950">
                Describe your goal.
                <span class="block nujin-gradient-text mt-1">Skip the complexity.</span>
              </h2>
              <p class="text-base sm:text-lg leading-relaxed text-slate-600">
                No quant degree or manual coding needed. Tell your AI agent what kind of trading or investing you want in plain English—NujinAI translates it into strict risk limits and handles the full workflow.
              </p>
            </div>

            <!-- Interactive Revolut-Style Goal Preview -->
            <div class="p-6 sm:p-7 rounded-3xl glass-surface-light space-y-5">
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="(preset, idx) in goalPresets"
                  :key="preset.label"
                  type="button"
                  class="px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer"
                  :class="activeGoalIndex === idx
                    ? 'nujin-gradient-bg text-white shadow-sm'
                    : 'bg-slate-900/5 text-slate-700 hover:bg-slate-900/10'"
                  @click="activeGoalIndex = idx"
                >
                  {{ preset.label }}
                </button>
              </div>

              <div class="p-4 sm:p-5 rounded-2xl bg-slate-950 text-slate-100 font-mono text-xs sm:text-sm leading-relaxed shadow-inner">
                <div class="text-[11px] uppercase tracking-wider text-emerald-400 mb-1.5">
                  Plain-English Instruction
                </div>
                <p class="text-slate-100">
                  &ldquo;{{ activeGoal.prompt }}&rdquo;
                </p>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div
                  v-for="spec in activeGoal.specs"
                  :key="spec.label"
                  class="p-3 rounded-2xl bg-slate-900/[0.04] border border-slate-900/[0.06]"
                >
                  <div class="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    {{ spec.label }}
                  </div>
                  <div class="text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                    {{ spec.value }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ACT 4: UNDER THE HOOD — ENGINE (ALWAYS DEEP OBSIDIAN DARK) -->
      <section
        id="engine"
        :ref="(el) => setSectionRef(3, el)"
        class="min-h-[95vh] flex items-center py-28 px-6 sm:px-10 text-slate-100 bg-gradient-to-b from-[#050811]/80 via-[#050811]/25 to-[#050811]/80"
      >
        <div class="max-w-7xl mx-auto w-full">
          <div class="lg:w-[54%] lg:ml-auto lg:pr-6 space-y-10">
            <div class="space-y-4">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-wider text-cyan-300">
                <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>03 &middot; Under the Hood</span>
              </div>
              <h2 class="font-display font-bold tracking-tight text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-white">
                Inside the engine.
                <span class="block nujin-gradient-text mt-1">Noise becomes structure.</span>
              </h2>
              <p class="text-base sm:text-lg leading-relaxed text-slate-300">
                Beneath the effortless surface runs a disciplined, reproducible pipeline—separating real repeatable market structure from dangerous hindsight illusions.
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                v-for="stage in engineStages"
                :key="stage.step"
                class="p-5 sm:p-6 rounded-3xl glass-surface-dark hover:border-white/20 transition flex flex-col justify-between gap-3"
              >
                <div class="space-y-2.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-mono font-semibold nujin-gradient-text tracking-wider">
                      {{ stage.step }}
                    </span>
                    <span class="text-[11px] font-mono text-slate-400 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10">
                      {{ stage.tag }}
                    </span>
                  </div>
                  <h3 class="font-display font-bold text-lg text-white">
                    {{ stage.title }}
                  </h3>
                  <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {{ stage.description }}
                  </p>
                </div>
                <div class="text-xs font-mono text-emerald-400/90">
                  &#10003; {{ stage.guarantee }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ACT 5: UNDER THE HOOD — 8 SAFEGUARDS (ALWAYS DEEP OBSIDIAN DARK) -->
      <section
        id="gates"
        :ref="(el) => setSectionRef(4, el)"
        class="min-h-[95vh] flex items-center py-28 px-6 sm:px-10 text-slate-100 bg-gradient-to-b from-[#050811]/80 via-[#050811]/25 to-[#050811]/80"
      >
        <div class="max-w-6xl mx-auto w-full space-y-10">
          <div class="max-w-2xl mx-auto text-center space-y-4">
            <span class="text-xs font-mono uppercase tracking-[0.2em] nujin-gradient-text font-semibold">
              04 &middot; Adversarial Stress Testing
            </span>
            <h2 class="font-display font-bold tracking-tight text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-white">
              Eight gates.
              <span class="nujin-gradient-text">Zero illusions.</span>
            </h2>
            <p class="text-base sm:text-lg leading-relaxed text-slate-300">
              Before any strategy reaches live paper trading, NujinAI actively tries to break it across eight independent stress tests. Fragile ideas fail and get discarded automatically.
            </p>
          </div>

          <div class="h-16 sm:h-24 pointer-events-none" />

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              v-for="gate in stressGates"
              :key="gate.num"
              class="p-5 sm:p-6 rounded-2xl glass-surface-dark hover:border-cyan-400/35 transition flex flex-col justify-between gap-4"
            >
              <div class="space-y-2.5">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-mono font-bold text-emerald-400">
                    GATE {{ gate.num }}
                  </span>
                  <span class="text-[11px] font-mono text-cyan-300/90">
                    {{ gate.threshold }}
                  </span>
                </div>
                <h3 class="font-display font-bold text-base text-white">
                  {{ gate.title }}
                </h3>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {{ gate.summary }}
                </p>
              </div>
              <div class="pt-2 border-t border-white/10 text-[11px] font-mono text-slate-400">
                {{ gate.method }}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ACT 6: THE OUTCOME & FOUNDER PHILOSOPHY -->
      <section
        id="outcome"
        :ref="(el) => setSectionRef(5, el)"
        class="min-h-[95vh] flex items-center py-28 px-6 sm:px-10"
        :class="sectionIsDark(5) ? 'text-slate-100' : 'text-slate-900'"
      >
        <div class="max-w-7xl mx-auto w-full">
          <div class="max-w-2xl space-y-10">
            <div class="space-y-4">
              <span class="text-xs font-mono uppercase tracking-[0.2em] nujin-gradient-text font-semibold">
                05 &middot; What You Can Expect
              </span>
              <h2
                class="font-display font-bold tracking-tight text-3xl sm:text-5xl lg:text-6xl leading-[1.08]"
                :class="sectionIsDark(5) ? 'text-white' : 'text-slate-950'"
              >
                Protect capital first.
                <span class="block nujin-gradient-text mt-1">Grow with discipline.</span>
              </h2>
              <p
                class="text-base sm:text-lg leading-relaxed"
                :class="sectionIsDark(5) ? 'text-slate-300' : 'text-slate-600'"
              >
                No magic-profit promises. Instead, NujinAI gives you an institutional routine built at minimum to stop losing money—and to systematically compound verified edges over time.
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div
                v-for="item in outcomePillars"
                :key="item.title"
                class="p-5 rounded-2xl transition"
                :class="sectionIsDark(5) ? 'glass-surface-dark' : 'glass-surface-light'"
              >
                <div class="text-xs font-mono font-semibold nujin-gradient-text mb-2">
                  {{ item.eyebrow }}
                </div>
                <h3
                  class="font-display font-bold text-base mb-2"
                  :class="sectionIsDark(5) ? 'text-white' : 'text-slate-950'"
                >
                  {{ item.title }}
                </h3>
                <p
                  class="text-xs sm:text-sm leading-relaxed"
                  :class="sectionIsDark(5) ? 'text-slate-300' : 'text-slate-600'"
                >
                  {{ item.body }}
                </p>
              </div>
            </div>

            <!-- Founder & Mission Card -->
            <div
              class="p-6 sm:p-7 rounded-3xl transition space-y-4"
              :class="sectionIsDark(5) ? 'glass-surface-dark' : 'glass-surface-light'"
            >
              <blockquote
                class="text-base sm:text-lg italic leading-relaxed"
                :class="sectionIsDark(5) ? 'text-slate-200' : 'text-slate-800'"
              >
                &ldquo;Wealth should be a fundamental human right, not a privilege for the few. In an AI era and a K-shaped economy, finance should be accessible to everyone.&rdquo;
              </blockquote>
              <div class="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div class="flex items-center gap-3.5">
                  <img
                    src="~/assets/images/founder.jpg"
                    alt="Christopher Müller"
                    class="w-12 h-12 rounded-full object-cover border border-emerald-500/40"
                  />
                  <div>
                    <a
                      href="https://chris.nujin.ai/"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="font-display font-bold text-sm hover:underline"
                      :class="sectionIsDark(5) ? 'text-white' : 'text-slate-950'"
                    >
                      Christopher Müller
                    </a>
                    <div class="text-xs font-mono" :class="sectionIsDark(5) ? 'text-emerald-400' : 'text-emerald-700'">
                      Founder &amp; Quant Architect
                    </div>
                  </div>
                </div>
                <div class="flex items-center gap-3 text-xs font-mono">
                  <a
                    href="https://chris.nujin.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="hover:underline"
                    :class="sectionIsDark(5) ? 'text-slate-300' : 'text-slate-700'"
                  >
                    chris.nujin.ai &rarr;
                  </a>
                  <span class="opacity-40">&bull;</span>
                  <a
                    href="https://linkedin.com/in/christonomous"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="hover:underline"
                    :class="sectionIsDark(5) ? 'text-slate-300' : 'text-slate-700'"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ACT 7: ECOSYSTEM, QUICK START & COMMUNITY -->
      <section
        id="ecosystem"
        :ref="(el) => setSectionRef(6, el)"
        class="py-28 px-6 sm:px-10 space-y-24"
        :class="sectionIsDark(6) ? 'text-slate-100' : 'text-slate-900'"
      >
        <!-- Ecosystem Horizon -->
        <div class="max-w-6xl mx-auto w-full space-y-12">
          <div class="max-w-2xl mx-auto text-center space-y-4">
            <span class="text-xs font-mono uppercase tracking-[0.2em] nujin-gradient-text font-semibold">
              06 &middot; The NujinAI Ecosystem
            </span>
            <h2
              class="font-display font-bold tracking-tight text-3xl sm:text-5xl lg:text-6xl leading-[1.08]"
              :class="sectionIsDark(6) ? 'text-white' : 'text-slate-950'"
            >
              One core. Five horizons.
            </h2>
            <p
              class="text-base sm:text-lg leading-relaxed"
              :class="sectionIsDark(6) ? 'text-slate-300' : 'text-slate-600'"
            >
              From a universal skill for any AI coding agent today, to dedicated agents, native desktop cockpits, hardened OS environments, and portable hardware.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <component
              :is="product.url ? 'a' : 'div'"
              v-for="product in ecosystemProducts"
              :key="product.name"
              :href="product.url || undefined"
              :target="product.url ? '_blank' : undefined"
              :rel="product.url ? 'noopener noreferrer' : undefined"
              class="p-6 rounded-3xl flex flex-col justify-between gap-6 transition"
              :class="[
                sectionIsDark(6) ? 'glass-surface-dark' : 'glass-surface-light',
                product.active ? 'nujin-gradient-border hover:-translate-y-1' : 'opacity-90'
              ]"
            >
              <div class="space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <span
                    class="text-[11px] font-mono px-2.5 py-1 rounded-full font-semibold"
                    :class="product.active
                      ? 'nujin-gradient-bg text-white'
                      : (sectionIsDark(6) ? 'bg-white/10 text-slate-300' : 'bg-slate-900/10 text-slate-600')"
                  >
                    {{ product.status }}
                  </span>
                </div>
                <h3
                  class="font-mono font-bold text-lg"
                  :class="sectionIsDark(6) ? 'text-white' : 'text-slate-950'"
                >
                  {{ product.name }}
                </h3>
                <p
                  class="text-xs sm:text-sm leading-relaxed"
                  :class="sectionIsDark(6) ? 'text-slate-300' : 'text-slate-600'"
                >
                  {{ product.description }}
                </p>
              </div>
              <div class="text-xs font-mono flex items-center justify-between pt-2 border-t" :class="sectionIsDark(6) ? 'border-white/10 text-slate-400' : 'border-slate-900/10 text-slate-500'">
                <span>{{ product.platform }}</span>
                <span v-if="product.url" class="nujin-gradient-text font-semibold">GitHub &rarr;</span>
              </div>
            </component>
          </div>
        </div>

        <!-- Start in 60 Seconds -->
        <div id="start" class="max-w-6xl mx-auto w-full scroll-mt-24">
          <div
            class="p-7 sm:p-10 rounded-3xl space-y-8"
            :class="sectionIsDark(6) ? 'glass-surface-dark' : 'glass-surface-light'"
          >
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div class="space-y-2 max-w-xl">
                <span class="text-xs font-mono uppercase tracking-[0.2em] nujin-gradient-text font-semibold">
                  Get Started &middot; 100% Free
                </span>
                <h2
                  class="font-display font-bold tracking-tight text-2xl sm:text-4xl"
                  :class="sectionIsDark(6) ? 'text-white' : 'text-slate-950'"
                >
                  Launch in 60 seconds.
                </h2>
                <p
                  class="text-sm leading-relaxed"
                  :class="sectionIsDark(6) ? 'text-slate-300' : 'text-slate-600'"
                >
                  Runs locally on standard CPU hardware. Add NujinAI as a universal skill to your favorite AI agent, or run our dedicated NujinAgent with a built-in WebUI.
                </p>
              </div>

              <!-- Segmented Mode Selector -->
              <div
                class="inline-flex p-1 rounded-full shrink-0 border"
                :class="sectionIsDark(6) ? 'bg-black/40 border-white/10' : 'bg-slate-900/5 border-slate-900/10'"
              >
                <button
                  type="button"
                  class="px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer"
                  :class="installTab === 'skill'
                    ? 'nujin-gradient-bg text-white'
                    : (sectionIsDark(6) ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-950')"
                  @click="installTab = 'skill'"
                >
                  Use Your AI Agent
                </button>
                <button
                  type="button"
                  class="px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer"
                  :class="installTab === 'agent'
                    ? 'nujin-gradient-bg text-white'
                    : (sectionIsDark(6) ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-950')"
                  @click="installTab = 'agent'"
                >
                  Dedicated NujinAgent
                </button>
              </div>
            </div>

            <!-- Tab 1: Universal Skill -->
            <div v-if="installTab === 'skill'" class="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div
                class="md:col-span-5 p-5 rounded-2xl border space-y-3"
                :class="sectionIsDark(6) ? 'bg-black/40 border-white/10' : 'bg-white/80 border-slate-900/10'"
              >
                <div class="text-xs font-mono nujin-gradient-text font-semibold">01 &middot; Install Skill</div>
                <button
                  type="button"
                  class="w-full p-3 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs flex items-center justify-between gap-2 text-left border border-emerald-500/30 hover:border-emerald-400 transition cursor-pointer"
                  @click="copyCommand('npx skills add nujinAI/nujinSkills')"
                >
                  <span class="break-all leading-snug">npx skills add nujinAI/nujinSkills</span>
                  <span class="shrink-0 text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200">
                    {{ copiedCmd === 'npx skills add nujinAI/nujinSkills' ? 'Copied!' : 'Copy' }}
                  </span>
                </button>
                <button
                  type="button"
                  class="w-full p-2.5 rounded-xl bg-slate-900 text-slate-300 font-mono text-[11px] flex items-center justify-between gap-2 text-left border border-white/10 hover:border-white/25 transition cursor-pointer"
                  @click="copyCommand('git clone https://github.com/nujinAI/nujinSkills.git')"
                >
                  <span class="break-all leading-snug">git clone https://github.com/nujinAI/nujinSkills.git</span>
                  <span class="shrink-0 text-[10px] px-2 py-0.5 rounded bg-white/10 text-slate-200">
                    {{ copiedCmd === 'git clone https://github.com/nujinAI/nujinSkills.git' ? 'Copied!' : 'Copy' }}
                  </span>
                </button>
                <a
                  href="https://github.com/nujinAI/nujinSkills/archive/refs/heads/main.zip"
                  class="inline-block text-[11px] underline underline-offset-2"
                  :class="sectionIsDark(6) ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'"
                >
                  Or download ZIP &amp; open folder in your AI agent
                </a>
              </div>

              <div
                class="md:col-span-3 p-5 rounded-2xl border space-y-3"
                :class="sectionIsDark(6) ? 'bg-black/40 border-white/10' : 'bg-white/80 border-slate-900/10'"
              >
                <div class="text-xs font-mono nujin-gradient-text font-semibold">02 &middot; Open Any Agent</div>
                <p
                  class="text-xs leading-relaxed"
                  :class="sectionIsDark(6) ? 'text-slate-300' : 'text-slate-600'"
                >
                  Your agent loads <span class="font-mono">SKILL.md</span> automatically and configures Python on first run.
                </p>
                <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
                  <span
                    v-for="agent in ['Antigravity', 'Claude Code', 'Cursor', 'OpenClaw', 'Hermes']"
                    :key="agent"
                    class="px-2.5 py-1 rounded-full border"
                    :class="sectionIsDark(6) ? 'bg-white/5 border-white/10 text-slate-200' : 'bg-slate-900/5 border-slate-900/10 text-slate-800'"
                  >
                    {{ agent }}
                  </span>
                </div>
              </div>

              <div
                class="md:col-span-4 p-5 rounded-2xl border space-y-3"
                :class="sectionIsDark(6) ? 'bg-black/40 border-white/10' : 'bg-white/80 border-slate-900/10'"
              >
                <div class="text-xs font-mono nujin-gradient-text font-semibold">03 &middot; Speak Naturally</div>
                <p
                  class="text-xs leading-relaxed"
                  :class="sectionIsDark(6) ? 'text-slate-300' : 'text-slate-600'"
                >
                  Ask in plain English and run live paper trading in the background (even auto-restarting after reboots) before touching real capital.
                </p>
                <div class="p-3 rounded-xl bg-slate-950 text-cyan-300 font-mono text-[11px] italic">
                  &ldquo;Build a Gold day-trading strategy with MDD &lt; 2.5% and start it in paper mode.&rdquo;
                </div>
              </div>
            </div>

            <!-- Tab 2: Dedicated NujinAgent -->
            <div v-else class="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div
                class="md:col-span-5 p-5 rounded-2xl border space-y-3"
                :class="sectionIsDark(6) ? 'bg-black/40 border-white/10' : 'bg-white/80 border-slate-900/10'"
              >
                <div class="text-xs font-mono nujin-gradient-text font-semibold">01 &middot; Install NujinAgent</div>
                <p class="text-xs leading-relaxed" :class="sectionIsDark(6) ? 'text-slate-300' : 'text-slate-600'">
                  Dedicated AI agent shipping with nujinSkills preinstalled and a built-in WebUI.
                </p>
                <button
                  type="button"
                  class="w-full p-3 rounded-xl bg-slate-950 text-emerald-300 font-mono text-[11px] flex items-center justify-between gap-2 text-left border border-emerald-500/30 hover:border-emerald-400 transition cursor-pointer"
                  @click="copyCommand('git clone https://github.com/nujinAI/nujinAgent.git && cd nujinAgent && pip install -e .')"
                >
                  <span class="break-all leading-snug">git clone https://github.com/nujinAI/nujinAgent.git &amp;&amp; cd nujinAgent &amp;&amp; pip install -e .</span>
                  <span class="shrink-0 text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200">
                    {{ copiedCmd === 'git clone https://github.com/nujinAI/nujinAgent.git && cd nujinAgent && pip install -e .' ? 'Copied!' : 'Copy' }}
                  </span>
                </button>
              </div>

              <div
                class="md:col-span-4 p-5 rounded-2xl border space-y-2.5"
                :class="sectionIsDark(6) ? 'bg-black/40 border-white/10' : 'bg-white/80 border-slate-900/10'"
              >
                <div class="text-xs font-mono nujin-gradient-text font-semibold">02 &middot; Connect WebUI or CLI</div>
                <button
                  type="button"
                  class="w-full p-2.5 rounded-xl bg-slate-950 text-slate-200 font-mono text-xs flex items-center justify-between gap-2 text-left border border-white/10 hover:border-white/25 transition cursor-pointer"
                  @click="copyCommand('nujinagent webui')"
                >
                  <span>nujinagent webui</span>
                  <span class="shrink-0 text-[10px] px-2 py-0.5 rounded bg-white/10 text-slate-200">
                    {{ copiedCmd === 'nujinagent webui' ? 'Copied!' : 'Copy' }}
                  </span>
                </button>
                <button
                  type="button"
                  class="w-full p-2.5 rounded-xl bg-slate-950 text-slate-200 font-mono text-xs flex items-center justify-between gap-2 text-left border border-white/10 hover:border-white/25 transition cursor-pointer"
                  @click="copyCommand('nujinagent onboard')"
                >
                  <span>nujinagent onboard</span>
                  <span class="shrink-0 text-[10px] px-2 py-0.5 rounded bg-white/10 text-slate-200">
                    {{ copiedCmd === 'nujinagent onboard' ? 'Copied!' : 'Copy' }}
                  </span>
                </button>
              </div>

              <div
                class="md:col-span-3 p-5 rounded-2xl border space-y-3"
                :class="sectionIsDark(6) ? 'bg-black/40 border-white/10' : 'bg-white/80 border-slate-900/10'"
              >
                <div class="text-xs font-mono nujin-gradient-text font-semibold">03 &middot; Run Autonomously</div>
                <p class="text-xs leading-relaxed" :class="sectionIsDark(6) ? 'text-slate-300' : 'text-slate-600'">
                  Chat in your browser WebUI or start the CLI agent directly:
                </p>
                <button
                  type="button"
                  class="w-full p-2.5 rounded-xl bg-slate-950 text-cyan-300 font-mono text-xs flex items-center justify-between gap-2 text-left border border-white/10 hover:border-white/25 transition cursor-pointer"
                  @click="copyCommand('nujinagent agent')"
                >
                  <span>nujinagent agent</span>
                  <span class="shrink-0 text-[10px] px-2 py-0.5 rounded bg-white/10 text-slate-200">
                    {{ copiedCmd === 'nujinagent agent' ? 'Copied!' : 'Copy' }}
                  </span>
                </button>
              </div>
            </div>

            <div class="text-xs flex flex-wrap items-center justify-between gap-3 pt-2 border-t" :class="sectionIsDark(6) ? 'border-white/10 text-slate-400' : 'border-slate-900/10 text-slate-500'">
              <span>
                Rolling updates multiple times a week &mdash;
                <a
                  href="https://github.com/nujinAI/nujinSkills"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="underline underline-offset-4 font-medium"
                  :class="sectionIsDark(6) ? 'text-emerald-400' : 'text-emerald-700'"
                >
                  Star &amp; Watch on GitHub
                </a>
              </span>
              <span class="font-mono">No paywalls &middot; No subscriptions</span>
            </div>
          </div>
        </div>

        <!-- Community, Book & Dynamic Contributors -->
        <div id="community" class="max-w-5xl mx-auto w-full space-y-10">
          <div
            class="p-8 sm:p-12 rounded-3xl nujin-gradient-border space-y-6 text-center"
            :class="sectionIsDark(6) ? 'glass-surface-dark' : 'glass-surface-light'"
          >
            <span class="text-xs font-mono uppercase tracking-[0.2em] nujin-gradient-text font-semibold">
              Open-Source Movement
            </span>
            <h2
              class="font-display font-bold tracking-tight text-3xl sm:text-5xl max-w-2xl mx-auto leading-[1.1]"
              :class="sectionIsDark(6) ? 'text-white' : 'text-slate-950'"
            >
              Join the bridge to accessible finance.
            </h2>
            <p
              class="text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
              :class="sectionIsDark(6) ? 'text-slate-300' : 'text-slate-600'"
            >
              No courses, no paywalls, no upsells. Built openly with the community—and every merged contributor is credited right here.
            </p>

            <div class="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <a
                href="https://www.linkedin.com/company/nujinai/"
                target="_blank"
                rel="noopener noreferrer"
                class="px-7 py-3.5 rounded-full font-semibold text-sm text-white nujin-gradient-bg inline-flex items-center gap-2 hover:-translate-y-0.5"
              >
                <span>Follow on LinkedIn</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
              <a
                href="https://github.com/nujinAI/nujinSkills"
                target="_blank"
                rel="noopener noreferrer"
                class="px-6 py-3.5 rounded-full font-semibold text-sm border transition"
                :class="sectionIsDark(6)
                  ? 'border-white/15 bg-white/5 text-white hover:bg-white/10'
                  : 'border-slate-900/15 bg-slate-900/5 text-slate-900 hover:bg-slate-900/10'"
              >
                Star on GitHub
              </a>
              <a
                href="https://github.com/christonomous/CodeCapitalFreedom"
                target="_blank"
                rel="noopener noreferrer"
                class="px-6 py-3.5 rounded-full font-semibold text-sm border transition"
                :class="sectionIsDark(6)
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                  : 'border-emerald-700/25 bg-emerald-500/10 text-emerald-800 hover:bg-emerald-500/15'"
              >
                Read the Book: Code, Capital &amp; Freedom &rarr;
              </a>
            </div>
          </div>

          <!-- Contributors Bar -->
          <div
            class="p-6 rounded-3xl text-center space-y-4"
            :class="sectionIsDark(6) ? 'glass-surface-dark' : 'glass-surface-light'"
          >
            <div class="text-xs font-mono uppercase tracking-[0.2em] nujin-gradient-text font-semibold">
              Contributors
            </div>

            <div v-if="contributors.length" class="flex flex-wrap items-center justify-center gap-2.5">
              <a
                v-for="c in contributors"
                :key="c.login"
                :href="c.html_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono transition"
                :class="sectionIsDark(6)
                  ? 'border-white/10 bg-white/5 text-slate-200 hover:border-white/30'
                  : 'border-slate-900/10 bg-white/80 text-slate-800 hover:border-slate-900/30'"
              >
                <img
                  :src="c.avatar_url"
                  :alt="c.login"
                  class="w-5 h-5 rounded-full object-cover"
                  loading="lazy"
                />
                <span>@{{ c.login }}</span>
              </a>
            </div>

            <p class="text-xs" :class="sectionIsDark(6) ? 'text-slate-400' : 'text-slate-500'">
              {{ contributors.length ? 'Want to build with us?' : 'Built openly with the community —' }}
              read
              <a
                href="https://github.com/nujinAI/nujinSkills/blob/main/CONTRIBUTING.md"
                target="_blank"
                rel="noopener noreferrer"
                class="underline underline-offset-4 font-medium"
                :class="sectionIsDark(6) ? 'text-emerald-400' : 'text-emerald-700'"
              >
                CONTRIBUTING.md
              </a>
              to get started.
            </p>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useTheme } from '~/composables/useTheme';

const { resolvedTheme } = useTheme();
const surfaceDark = computed(() => resolvedTheme.value === 'dark');

const chapters = [
  { id: 'vision', label: '01 · Vision' },
  { id: 'gap', label: '02 · The Gap' },
  { id: 'surface', label: '03 · On the Surface' },
  { id: 'engine', label: '04 · Under the Hood' },
  { id: 'gates', label: '05 · 8 Safeguards' },
  { id: 'outcome', label: '06 · Outcome' },
  { id: 'ecosystem', label: '07 · Ecosystem' },
];

const sectionRefs = [];
const scrollProgress = ref(0);
const storyProgress = ref(0);
const gapSubProgress = ref(0);
const activeChapter = ref(0);

function setSectionRef (index, el) {
  if (el) {
    sectionRefs[index] = el;
  }
}

// Intentional Light vs Dark choreography:
// - Surface (#surface, idx 2) is ALWAYS crisp light porcelain
// - Under the Hood (#engine, idx 3 & #gates, idx 4) are ALWAYS deep obsidian dark
// - Hero, Gap, Outcome, Ecosystem automatically follow the user's system/chosen theme
function sectionIsDark (index) {
  if (index === 2) {
    return false;
  }
  if (index === 3 || index === 4) {
    return true;
  }
  return resolvedTheme.value === 'dark';
}

const chapterSurfaceTone = computed(() => {
  return sectionIsDark(activeChapter.value) ? 'dark' : 'light';
});

function updateScrollTracking () {
  if (typeof window === 'undefined') {
    return;
  }
  const y = window.scrollY;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  scrollProgress.value = Math.min(1, Math.max(0, y / maxScroll));

  const pivotY = window.innerHeight * 0.56;
  let currentIdx = 0;
  for (let i = 0; i < sectionRefs.length; i++) {
    const el = sectionRefs[i];
    if (!el) {
      continue;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top <= pivotY) {
      currentIdx = i;
    }
  }
  activeChapter.value = currentIdx;

  // Calibrate 3D story timeline piecewise-linearly to exact section positions
  if (sectionRefs.length === chapters.length && sectionRefs.every(Boolean)) {
    const anchors = sectionRefs.map((el, i) => {
      if (i === 0) {
        return 0;
      }
      return Math.max(0, el.offsetTop - window.innerHeight * 0.14);
    });
    const lastIdx = anchors.length - 1;
    if (y <= anchors[0]) {
      storyProgress.value = 0;
    } else if (y >= anchors[lastIdx]) {
      storyProgress.value = 1;
    } else {
      let seg = 0;
      for (let i = 0; i < lastIdx; i++) {
        if (y >= anchors[i]) {
          seg = i;
        }
      }
      if (seg === 1) {
        // Hold Act 2 in full focus across the 2-beat Zoom-Into-Noise -> Clean-Side runway
        const holdEnd = Math.max(anchors[1], anchors[2] - window.innerHeight * 0.72);
        if (y <= holdEnd) {
          storyProgress.value = 1 / lastIdx;
        } else {
          const tSpan = Math.max(1, anchors[2] - holdEnd);
          const frac = Math.min(1, Math.max(0, (y - holdEnd) / tSpan));
          storyProgress.value = (1 + frac) / lastIdx;
        }
      } else {
        const span = Math.max(1, anchors[seg + 1] - anchors[seg]);
        const frac = Math.min(1, Math.max(0, (y - anchors[seg]) / span));
        storyProgress.value = (seg + frac) / lastIdx;
      }
    }

    // Track continuous 0..1 progress inside #gap for zoom-into-noise -> sweep-to-clean
    const gapEl = sectionRefs[1];
    if (gapEl) {
      const gStart = gapEl.offsetTop - window.innerHeight * 0.12;
      const gEnd = gapEl.offsetTop + gapEl.offsetHeight - window.innerHeight * 0.92;
      gapSubProgress.value = Math.min(1, Math.max(0, (y - gStart) / Math.max(1, gEnd - gStart)));
    }
  } else {
    storyProgress.value = scrollProgress.value;
  }
}

// Interactive Surface Goal Presets
const activeGoalIndex = ref(0);
const goalPresets = [
  {
    label: 'Prop-Firm Day Trading',
    prompt: 'Build a Gold day-trading strategy with a strict 2.5% maximum drawdown and start paper trading.',
    specs: [
      { label: 'Timeframe', value: '5m – 15m' },
      { label: 'Risk Cap', value: 'Max 2.5% DD' },
      { label: 'Fees & Slippage', value: 'Included' },
      { label: 'Launch Mode', value: 'Paper First' },
    ],
  },
  {
    label: 'Macro Swing Investing',
    prompt: 'Create a multi-day trend & regime strategy across equity indices with steady equity growth.',
    specs: [
      { label: 'Timeframe', value: '4h – 1D' },
      { label: 'Risk Cap', value: 'Adaptive Stops' },
      { label: 'Cycle Check', value: 'Bull / Bear / Flat' },
      { label: 'Launch Mode', value: 'Supervised' },
    ],
  },
  {
    label: 'Precision Scalping',
    prompt: 'Design a short-horizon intraday system that only enters when expected profit clears real fees.',
    specs: [
      { label: 'Timeframe', value: '1m – 5m' },
      { label: 'Fee Filter', value: 'Cost ≤ 10% Stop' },
      { label: 'Noise Test', value: 'Jitter Verified' },
      { label: 'Launch Mode', value: 'Paper First' },
    ],
  },
];
const activeGoal = computed(() => goalPresets[activeGoalIndex.value]);

const engineStages = [
  {
    step: 'STAGE 01',
    tag: 'Hard Boundaries',
    title: 'Your risk limits lock in first',
    description: 'Drawdown ceilings, position limits, and account rules become unbreakable code boundaries before any strategy is explored.',
    guarantee: 'Never gambles beyond your defined rules',
  },
  {
    step: 'STAGE 02',
    tag: 'Zero Hindsight Bias',
    title: 'Real history sealed behind a wall',
    description: 'A full third of market history is locked away as an unseen final exam—so strategies cannot memorize past charts and fail live.',
    guarantee: 'Verified only on data never seen in training',
  },
  {
    step: 'STAGE 03',
    tag: 'Multi-Scale Structure',
    title: 'Reads raw price, not retail guesses',
    description: 'Breaks raw price and volume behavior into clean multi-timeframe components to uncover repeatable edges rather than subjective indicators.',
    guarantee: '130+ structured market features scanned on CPU',
  },
  {
    step: 'STAGE 04',
    tag: 'All-Weather Proof',
    title: 'Must survive every market cycle',
    description: 'Ideas built only for a bull run get tossed out. Patterns must hold steady across rallies, crashes, and quiet sideways regimes.',
    guarantee: 'Consistent across historical eras & conditions',
  },
];

const stressGates = [
  {
    num: '01',
    title: 'No Lucky Flukes',
    threshold: 'DSR ≥ 0.95',
    summary: 'Penalizes trial multiplicity so random statistical luck can never pass as real skill.',
    method: 'Deflated Sharpe Audit',
  },
  {
    num: '02',
    title: 'No Fragile Settings',
    threshold: '±10% Stable',
    summary: 'Performance must stay steady if inputs nudge slightly—rejecting overfit needle-in-haystack peaks.',
    method: 'Parameter Stability Surface',
  },
  {
    num: '03',
    title: 'Worst-Case Survival',
    threshold: '1,000 Runs',
    summary: 'Simulates a thousand shuffled losing streaks and tail shocks to contain ruin risk.',
    method: 'Monte Carlo Stress',
  },
  {
    num: '04',
    title: 'Unseen Future Exam',
    threshold: 'OOS ≥ 50%',
    summary: 'Cross-tests chronological blocks never revealed during discovery to block curve-fitting.',
    method: 'Walk-Forward CPCV',
  },
  {
    num: '05',
    title: 'Every Market Weather',
    threshold: '3 Regimes',
    summary: 'Checks profitability across bull trends, downturns, and range-bound conditions.',
    method: 'Regime Survival',
  },
  {
    num: '06',
    title: 'Real Fees Included',
    threshold: 'Cost ≤ 10%',
    summary: 'Deducts realistic spreads, commissions, and slippage so paper edge stays intact live.',
    method: 'Friction Clearance',
  },
  {
    num: '07',
    title: 'Noise Immunity',
    threshold: '≥ 80% Held',
    summary: 'Injects synthetic tick noise to ensure edge does not rely on fragile fill timing.',
    method: 'Jitter Resilience',
  },
  {
    num: '08',
    title: 'Steady Growth Curve',
    threshold: 'R² ≥ 0.85',
    summary: 'Demands smooth, repeatable compounding rather than erratic one-off outlier spikes.',
    method: 'Equity Linearity',
  },
];

const outcomePillars = [
  {
    eyebrow: 'MINIMUM STANDARD',
    title: 'Stop bleeding capital',
    body: 'Strict sizing, real cost gates, and emotion-free rules keep small mistakes from turning into blown accounts.',
  },
  {
    eyebrow: 'ZERO RISK TRIAL',
    title: 'Paper-trade live first',
    body: 'Let validated bots trade live market conditions in background paper mode before risking real money.',
  },
  {
    eyebrow: 'FULL OWNERSHIP',
    title: 'Open, local & free',
    body: '100% open-source software running locally on CPU—no black boxes, paywalls, or upsells.',
  },
];

const ecosystemProducts = [
  {
    name: 'nujinSkill',
    status: 'Available Now',
    active: true,
    platform: 'Universal Agent Skill',
    url: 'https://github.com/nujinAI/nujinSkills',
    description: 'Drop-in quant research, 8-gate audit, and execution engine compatible with modern AI coding agents.',
  },
  {
    name: 'nujinAgent',
    status: 'Available Now',
    active: true,
    platform: 'CLI & Built-in WebUI',
    url: 'https://github.com/nujinAI/nujinAgent',
    description: 'Dedicated autonomous agent with nujinSkill preinstalled for continuous research and self-auditing.',
  },
  {
    name: 'nujinDesktop',
    status: 'In Development',
    active: false,
    platform: 'macOS · Linux · Windows',
    url: null,
    description: 'Native institutional cockpit for real-time strategy visuals, stress diagnostics, and multi-broker control.',
  },
  {
    name: 'nujinOS',
    status: 'Roadmap',
    active: false,
    platform: 'Hardened Linux Distro',
    url: null,
    description: 'Specialized Linux environment tuned for deterministic autonomous agents and sandboxed execution.',
  },
  {
    name: 'nujinPhone',
    status: 'Concept',
    active: false,
    platform: 'Portable Terminal',
    url: null,
    description: 'Dedicated handheld device running local quant models with hardware-secured execution keys.',
  },
];

// Quick Start tabs & clipboard
const installTab = ref('skill');
const copiedCmd = ref(null);
function copyCommand (cmd) {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(cmd).catch(() => {});
  }
  copiedCmd.value = cmd;
  setTimeout(() => {
    if (copiedCmd.value === cmd) {
      copiedCmd.value = null;
    }
  }, 1800);
}

// Dynamic GitHub Contributors
const CONTRIBUTOR_REPOS = ['nujinAI/nujinSkills', 'nujinAI/nujinAgent'];
const contributors = ref([]);

async function fetchContributors () {
  try {
    const byLogin = new Map();
    await Promise.all(
      CONTRIBUTOR_REPOS.map(async (repo) => {
        const res = await fetch(`https://api.github.com/repos/${repo}/contributors?per_page=100`);
        if (!res.ok) {
          return;
        }
        const list = await res.json();
        if (!Array.isArray(list)) {
          return;
        }
        for (const c of list) {
          if (!c?.login || c.type === 'Bot') {
            continue;
          }
          const prev = byLogin.get(c.login);
          if (prev) {
            prev.contributions += c.contributions || 0;
          } else {
            byLogin.set(c.login, {
              login: c.login,
              avatar_url: c.avatar_url,
              html_url: c.html_url,
              contributions: c.contributions || 0,
            });
          }
        }
      }),
    );
    contributors.value = Array.from(byLogin.values()).sort(
      (a, b) => b.contributions - a.contributions,
    );
  } catch {
    // Graceful fallback when offline or rate-limited
  }
}

onMounted(() => {
  updateScrollTracking();
  window.addEventListener('scroll', updateScrollTracking, { passive: true });
  window.addEventListener('resize', updateScrollTracking, { passive: true });
  fetchContributors();
});

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', updateScrollTracking);
    window.removeEventListener('resize', updateScrollTracking);
  }
});
</script>
