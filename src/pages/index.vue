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
        class="min-h-screen flex items-center pt-24 pb-20 px-6 sm:px-10"
        :class="sectionIsDark(0) ? 'text-slate-100' : 'text-slate-900'"
      >
        <div class="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          <div class="lg:col-span-5 space-y-6 pt-8 lg:pt-0">
            <div
              class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wide border"
              :class="sectionIsDark(0)
                ? 'glass-surface-dark text-emerald-300 border-white/10'
                : 'glass-surface-light text-emerald-700 border-slate-900/10'"
            >
              <span class="w-2 h-2 rounded-full nujin-gradient-bg inline-block" />
              <span>Open Source &middot; 100% Free &middot; Runs on Your CPU</span>
            </div>

            <h1
              class="font-display font-extrabold tracking-tight leading-[1.04] text-4xl sm:text-5xl xl:text-6xl"
              :class="sectionIsDark(0) ? 'text-white' : 'text-slate-950'"
            >
              Markets aren&rsquo;t a casino.
              <span class="block nujin-gradient-text mt-1">
                You just need a protocol.
              </span>
            </h1>

            <p
              class="text-base sm:text-lg leading-relaxed max-w-xl"
              :class="sectionIsDark(0) ? 'text-slate-300' : 'text-slate-600'"
            >
              Most people lose money trading because they&rsquo;re guessing&mdash;not because markets are unbeatable.
              <strong :class="sectionIsDark(0) ? 'text-white' : 'text-slate-950'">NujinAI</strong>
              turns any AI agent into an A-to-Z trading system that builds an edge, stress-tests every strategy, and executes and monitors the trading bot for you.
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#start"
                class="px-6 py-3 rounded-full font-semibold text-sm sm:text-base text-white nujin-gradient-bg inline-flex items-center gap-2 hover:-translate-y-0.5"
              >
                <span>Start in 60 seconds</span>
                <span aria-hidden="true">&rarr;</span>
              </a>

              <a
                href="#gap"
                class="px-5 py-3 rounded-full font-semibold text-sm sm:text-base transition inline-flex items-center gap-2"
                :class="sectionIsDark(0)
                  ? 'glass-surface-dark text-white hover:bg-white/10'
                  : 'glass-surface-light text-slate-900 hover:bg-white'"
              >
                <span>See how it works</span>
              </a>

              <a
                href="https://github.com/nujinAI/nujinSkills"
                target="_blank"
                rel="noopener noreferrer"
                class="px-3 py-2.5 text-sm font-medium transition underline underline-offset-4"
                :class="sectionIsDark(0) ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'"
              >
                Explore GitHub
              </a>

              <a
                href="#book"
                class="px-3 py-2.5 text-sm font-medium transition underline underline-offset-4"
                :class="sectionIsDark(0) ? 'text-emerald-300 hover:text-emerald-200' : 'text-emerald-700 hover:text-emerald-900'"
              >
                Read the Why
              </a>
            </div>

            <div class="pt-2 flex flex-col sm:flex-row sm:items-center gap-3 text-xs">
              <span
                class="inline-flex items-center gap-2 font-mono uppercase tracking-wider"
                :class="sectionIsDark(0) ? 'text-slate-400' : 'text-slate-500'"
              >
                <span class="w-4 h-[1px] bg-current opacity-50" />
                Scroll through the protocol
              </span>
              <span :class="sectionIsDark(0) ? 'text-slate-500' : 'text-slate-400'">
                Open-source research &amp; education &mdash; not financial advice.
              </span>
            </div>
          </div>

          <!-- Right Column: Interactive Split-Screen AI Agent & Strategy Report Demo -->
          <div class="lg:col-span-7">
            <HeroAgentDemo :is-dark="sectionIsDark(0)" />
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
              You&rsquo;re trading the same markets as hedge funds&mdash;without their safety rails. Here is the difference between guessing and running a real protocol.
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
                Trading by gut feel
              </h3>
              <ul
                class="space-y-3 text-sm leading-relaxed"
                :class="sectionIsDark(1) ? 'text-slate-300' : 'text-slate-600'"
              >
                <li>&bull; Chasing lines and indicators that only look obvious in hindsight.</li>
                <li>&bull; Ignoring spreads, fees, and slippage until they quietly bleed the account.</li>
                <li>&bull; Sizing up after a win, revenge-trading after a loss.</li>
                <li>&bull; Testing on the same data you tuned on&mdash;so it looks great yesterday and breaks tomorrow.</li>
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
                  Across the Threshold &middot; The NujinAI Protocol
                </span>
                <span class="w-2.5 h-2.5 rounded-full nujin-gradient-bg" />
              </div>
              <h3
                class="font-display font-bold text-xl sm:text-2xl mb-4"
                :class="sectionIsDark(1) ? 'text-white' : 'text-slate-950'"
              >
                Trading by protocol
              </h3>
              <ul
                class="space-y-3 text-sm leading-relaxed"
                :class="sectionIsDark(1) ? 'text-slate-300' : 'text-slate-600'"
              >
                <li>&bull; Your risk limits are locked in code before a single trade is ever explored.</li>
                <li>&bull; Real fees, spreads, and slippage are baked into every simulation.</li>
                <li>&bull; Every idea faces unseen future data and 8 brutal stress tests&mdash;fragile ones get killed automatically.</li>
                <li>&bull; Live paper trading runs first. Protect capital as the floor; grow verified edges from there.</li>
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
                Just say what you want.
                <span class="block nujin-gradient-text mt-1">The agent runs the process.</span>
              </h2>
              <p class="text-base sm:text-lg leading-relaxed text-slate-600">
                You don&rsquo;t need to code, know quant math, or even like trading. On first run, NujinAI interviews you about your goals and risk limits&mdash;then handles research, testing, and paper trading from plain English.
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
                Simple on top.
                <span class="block nujin-gradient-text mt-1">Institutional underneath.</span>
              </h2>
              <p class="text-base sm:text-lg leading-relaxed text-slate-300">
                Behind the plain-English interface runs a strict 3-pillar quant pipeline&mdash;combining causal feature engineering, blind out-of-sample isolation, and automated failure autopsies.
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
              04 &middot; The 8 Cynic Gates
            </span>
            <h2 class="font-display font-bold tracking-tight text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-white">
              Eight stress gates.
              <span class="nujin-gradient-text">No fragile edges survive.</span>
            </h2>
            <p class="text-base sm:text-lg leading-relaxed text-slate-300">
              Before any strategy can touch paper trading, NujinAI actively tries to break it across 8 institutional falsification tests. Fail one, and it&rsquo;s discarded.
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
                05 &middot; What to Expect
              </span>
              <h2
                class="font-display font-bold tracking-tight text-3xl sm:text-5xl lg:text-6xl leading-[1.08]"
                :class="sectionIsDark(5) ? 'text-white' : 'text-slate-950'"
              >
                Protect capital first.
                <span class="block nujin-gradient-text mt-1">Compound what survives.</span>
              </h2>
              <p
                class="text-base sm:text-lg leading-relaxed"
                :class="sectionIsDark(5) ? 'text-slate-300' : 'text-slate-600'"
              >
                No &ldquo;get rich quick&rdquo; promises. NujinAI gives you a repeatable protocol built to stop you from losing money first&mdash;and systematically grow verified edges over time.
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
              06 &middot; The Ecosystem
            </span>
            <h2
              class="font-display font-bold tracking-tight text-3xl sm:text-5xl lg:text-6xl leading-[1.08]"
              :class="sectionIsDark(6) ? 'text-white' : 'text-slate-950'"
            >
              One engine. Five horizons.
            </h2>
            <p
              class="text-base sm:text-lg leading-relaxed"
              :class="sectionIsDark(6) ? 'text-slate-300' : 'text-slate-600'"
            >
              Start with a universal skill in your AI agent today&mdash;scaling toward a dedicated agent, desktop cockpit, hardened OS, and portable hardware.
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
                  Up and running in 60 seconds.
                </h2>
                <p
                  class="text-sm leading-relaxed"
                  :class="sectionIsDark(6) ? 'text-slate-300' : 'text-slate-600'"
                >
                  Runs locally on CPU. Add <span class="font-mono">nujinSkills</span> to your favorite AI agent, or launch the dedicated NujinAgent with a built-in WebUI.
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
                  &ldquo;Make me a prop-firm day-trading strategy for Gold with a 3% max drawdown to pass challenges.&rdquo;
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

        <!-- Featured Open Book Showcase -->
        <div id="book" class="max-w-4xl mx-auto w-full scroll-mt-24">
          <div
            class="p-7 sm:p-10 rounded-3xl nujin-gradient-border space-y-5 text-left"
            :class="sectionIsDark(6) ? 'glass-surface-dark' : 'glass-surface-light'"
          >
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-mono uppercase tracking-[0.18em] nujin-gradient-text font-semibold">
                The Why Behind NujinAI &middot; Open Book v1.0
              </span>
              <span
                class="text-[11px] font-mono px-2.5 py-0.5 rounded-full border"
                :class="sectionIsDark(6) ? 'border-white/15 text-slate-300' : 'border-slate-900/15 text-slate-600'"
              >
                Free PDF &middot; CC BY-NC-SA 4.0 &middot; EN &amp; DE
              </span>
            </div>

            <div>
              <h2
                class="font-display font-bold tracking-tight text-3xl sm:text-4xl leading-[1.1]"
                :class="sectionIsDark(6) ? 'text-white' : 'text-slate-950'"
              >
                Code, Capital &amp; Freedom
              </h2>
              <p
                class="mt-1.5 text-base sm:text-lg font-medium"
                :class="sectionIsDark(6) ? 'text-emerald-300' : 'text-emerald-700'"
              >
                Financial Sovereignty in the Age of AI
              </p>
            </div>

            <p
              class="text-sm sm:text-base leading-relaxed"
              :class="sectionIsDark(6) ? 'text-slate-300' : 'text-slate-600'"
            >
              Open research and education on financial sovereignty in a K-shaped AI economy &mdash; challenging how we think about money, markets, and participation. Inside: honest math instead of fairy-tale returns, why retail gets trapped, the physics of money, and how open code, disciplined risk management, and global capital markets actually work.
            </p>

            <!-- Direct 1-Click PDF Downloads -->
            <div class="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://github.com/christonomous/CodeCapitalFreedom/releases/download/v1.0/Code_Capital_Freedom_v1.0_EN.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="px-6 py-3 rounded-full font-semibold text-sm text-white nujin-gradient-bg inline-flex items-center gap-2 hover:-translate-y-0.5 transition"
              >
                <span>Download PDF (English)</span>
                <span aria-hidden="true">&darr;</span>
              </a>
              <a
                href="https://github.com/christonomous/CodeCapitalFreedom/releases/download/v1.0/Code_Kapital_Freiheit_v1.0_DE.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="px-6 py-3 rounded-full font-semibold text-sm border inline-flex items-center gap-2 transition"
                :class="sectionIsDark(6)
                  ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                  : 'border-emerald-700/25 bg-emerald-500/10 text-emerald-800 hover:bg-emerald-500/15'"
              >
                <span>PDF herunterladen (Deutsch)</span>
                <span aria-hidden="true">&darr;</span>
              </a>
            </div>

            <!-- Read Online & Open-Book Contributing Invitation -->
            <div
              class="pt-4 border-t flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-medium"
              :class="sectionIsDark(6) ? 'border-white/10' : 'border-slate-900/10'"
            >
              <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="https://github.com/christonomous/CodeCapitalFreedom/blob/main/en/00_table_of_contents.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="underline underline-offset-4 transition"
                  :class="sectionIsDark(6) ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-950'"
                >
                  Read Online (EN)
                </a>
                <a
                  href="https://github.com/christonomous/CodeCapitalFreedom/blob/main/de/00_inhaltsverzeichnis.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="underline underline-offset-4 transition"
                  :class="sectionIsDark(6) ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-950'"
                >
                  Online lesen (DE)
                </a>
              </div>
              <a
                href="https://github.com/christonomous/CodeCapitalFreedom/blob/main/CONTRIBUTING.md"
                target="_blank"
                rel="noopener noreferrer"
                class="underline underline-offset-4 font-semibold transition"
                :class="sectionIsDark(6) ? 'text-emerald-400 hover:text-emerald-300' : 'text-emerald-700 hover:text-emerald-900'"
              >
                Contribute on GitHub &rarr;
              </a>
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
              Finance shouldn&rsquo;t be gated.
            </h2>
            <p
              class="text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
              :class="sectionIsDark(6) ? 'text-slate-300' : 'text-slate-600'"
            >
              No courses. No paywalls. No upsells. Just an open-source protocol built with the community&mdash;every merged contributor is credited below.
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
const bookCoverLang = ref('en');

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
    label: 'Prop-Firm Trading',
    prompt: 'Make me a prop-firm day-trading strategy for Gold with a 3% max drawdown to pass challenges.',
    specs: [
      { label: 'Timeframe', value: '5m – 15m' },
      { label: 'Risk Cap', value: 'Max 3% DD' },
      { label: 'Costs', value: 'Fees & Slippage' },
      { label: 'Mode', value: 'Paper First' },
    ],
  },
  {
    label: 'Swing Cashflow Machine',
    prompt: 'Make me a Bitcoin strategy to generate monthly cashflow.',
    specs: [
      { label: 'Asset', value: 'BTCUSDT' },
      { label: 'Timeframe', value: '4h – 1D' },
      { label: 'Fee Filter', value: 'Cost ≤ 10% Stop' },
      { label: 'Mode', value: 'Paper First' },
    ],
  },
  {
    label: 'Investment Plan',
    prompt: 'Make me an investment portfolio to generate long-term wealth.',
    specs: [
      { label: 'Horizon', value: 'Multi-Month' },
      { label: 'Allocation', value: 'Multi-Market' },
      { label: 'Regimes', value: 'Bull / Bear / Flat' },
      { label: 'Mode', value: 'Paper First' },
    ],
  },
];
const activeGoal = computed(() => goalPresets[activeGoalIndex.value]);

const engineStages = [
  {
    step: 'STAGE 01',
    tag: 'Trader & Market Profile',
    title: 'Learns your rules & market physics',
    description: 'Captures your drawdown ceiling, broker limits, and sessions in trader_profile.md, then studies candidate markets across Months → Weeks → Recent Tape into a compounding market_journal.md.',
    guarantee: 'Fractional risk sizing — zero hardcoded lots',
  },
  {
    step: 'STAGE 02',
    tag: '66.7 / 33.3 Blind Split',
    title: 'Strict causality & sealed Blind OOS',
    description: 'Research stays locked to the first 66.7% In-Sample slice. A prefix-invariance pre-flight catches lookahead bias before the untouched 33.3% Blind Out-of-Sample exam is ever opened.',
    guarantee: 'Zero lookahead · 5-slice sub-era invariance',
  },
  {
    step: 'STAGE 03',
    tag: 'Trade-Management First',
    title: 'Causal primitives & structural exits',
    description: 'Signal-agnostic—201 TA-Lib indicators, causal market structure, 103-coordinate feature basis, or custom plugins—paired with structural invalidation, dynamic stop ratcheting, and EOD exits.',
    guarantee: 'Runs 100% locally on standard CPU',
  },
  {
    step: 'STAGE 04',
    tag: 'Auto-Autopsy Loop',
    title: 'Rejects fast, learns automatically',
    description: 'When a strategy fails any gate, the engine runs an In-Sample autopsy to diagnose why, logs the lesson to your market journal, and refines—without ever peeking at Blind OOS.',
    guarantee: 'Verbatim audit logs · zero silent fallbacks',
  },
];

const stressGates = [
  {
    num: '01',
    title: 'Deflated Sharpe Ratio',
    threshold: 'DSR ≥ 0.95',
    summary: 'Penalizes selection bias and trial multiplicity (López de Prado) so statistical luck can’t pose as alpha.',
    method: 'Multiple-Testing Audit',
  },
  {
    num: '02',
    title: 'Parameter Stability',
    threshold: '< 30% Drop',
    summary: 'Nudges parameters ±10% to kill overfitted “needle-in-a-haystack” cliffs.',
    method: 'Stability Surface',
  },
  {
    num: '03',
    title: 'Monte Carlo Stress',
    threshold: 'MDD₉₉ ≤ 3%',
    summary: 'Runs 1,000 shuffled equity paths to bound sequence risk and fat-tail ruin (Tail Ratio ≤ 2.5).',
    method: '1,000-Run Resampling',
  },
  {
    num: '04',
    title: 'Walk-Forward CPCV',
    threshold: 'OOS ≥ 50%',
    summary: 'Combinatorially Purged Cross-Validation across non-contiguous blocks to prevent regime overfitting.',
    method: 'Purged Cross-Validation',
  },
  {
    num: '05',
    title: 'Regime Survival',
    threshold: 'All Phases',
    summary: 'Verifies the edge holds across Bull, Bear, and Ranging market slices—not just one lucky trend.',
    method: 'Multi-Regime Slicing',
  },
  {
    num: '06',
    title: 'Microstructure Friction',
    threshold: 'Cost ≤ 10%',
    summary: 'Forces roundtrip spread, fees, and slippage under 10% of stop distance so live costs don’t kill expectancy.',
    method: 'Friction Floor',
  },
  {
    num: '07',
    title: 'Noise Jitter Resilience',
    threshold: '≥ 80% Held',
    summary: 'Injects synthetic price jitter to reject setups dependent on lucky micro-tick fills.',
    method: 'Tick Perturbation',
  },
  {
    num: '08',
    title: 'Equity Linearity',
    threshold: 'R² ≥ 0.85',
    summary: 'Requires smooth, repeatable compounding (K-Ratio ≥ 1.5) instead of erratic outlier spikes.',
    method: 'Curve Linearity',
  },
];

const outcomePillars = [
  {
    eyebrow: 'STEP 1 · DEFENSE',
    title: 'Stop bleeding capital',
    body: 'Hard risk caps, real fee checks, and code-enforced rules eliminate emotional blowups.',
  },
  {
    eyebrow: 'STEP 2 · PROOF',
    title: 'Paper-trade live first',
    body: 'Run approved bots on live feeds in paper mode; real execution stays locked behind an explicit NUJIN_LIVE_TRADING=1 interlock.',
  },
  {
    eyebrow: 'STEP 3 · OWNERSHIP',
    title: 'Open, local, yours',
    body: '100% free and open-source on your own CPU. No black boxes, no subscriptions, no lock-in.',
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
