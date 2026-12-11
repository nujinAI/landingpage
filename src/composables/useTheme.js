import { computed, onMounted, ref, watch } from 'vue';

const STORAGE_KEY = 'nujin-theme';
const VALID_PREFS = ['system', 'light', 'dark'];

const preference = ref('system');
const systemDark = ref(false);
let mediaQuery = null;
let initialized = false;

function syncDomClass (theme) {
  if (typeof document === 'undefined') {
    return;
  }
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

function handleMediaChange (event) {
  systemDark.value = !!event.matches;
}

export function useTheme () {
  const resolvedTheme = computed(() => {
    if (preference.value === 'dark') {
      return 'dark';
    }
    if (preference.value === 'light') {
      return 'light';
    }
    return systemDark.value ? 'dark' : 'light';
  });

  if (typeof window !== 'undefined' && !initialized) {
    initialized = true;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && VALID_PREFS.includes(saved)) {
        preference.value = saved;
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }

    if (typeof window.matchMedia === 'function') {
      mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      systemDark.value = !!mediaQuery.matches;
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleMediaChange);
      } else if (mediaQuery.addListener) {
        mediaQuery.addListener(handleMediaChange);
      }
    }

    syncDomClass(resolvedTheme.value);
    watch(resolvedTheme, (nextTheme) => {
      syncDomClass(nextTheme);
    });
  }

  onMounted(() => {
    syncDomClass(resolvedTheme.value);
  });

  function setTheme (nextPref) {
    if (!VALID_PREFS.includes(nextPref)) {
      return;
    }
    preference.value = nextPref;
    try {
      window.localStorage.setItem(STORAGE_KEY, nextPref);
    } catch {
      // Ignore storage write errors
    }
    syncDomClass(resolvedTheme.value);
  }

  function cycleTheme () {
    const order = ['system', 'light', 'dark'];
    const idx = order.indexOf(preference.value);
    const next = order[(idx + 1) % order.length];
    setTheme(next);
  }

  return {
    preference,
    resolvedTheme,
    setTheme,
    cycleTheme,
  };
}
