/**
 * Minimal standalone MIT config store for DSH Pixel Companions.
 * Zero host theme/palette/shader controls — only companion & seasonal state.
 */
const SEASONAL_THEMES = new Set(['auto', 'off', 'christmas', 'newyear', 'spring']);
const DECOR_STYLES = new Set(['pixel', 'painted']);
const ACCENT_IDS = new Set(['default', 'cobalt', 'iris', 'amber', 'mono']);

export const DEFAULT_CONFIG = Object.freeze({
  preset: 'full',
  accent: 'default',
  seasonalTheme: 'auto',
  decorStyle: 'pixel',
  petScale: 1.4,
  petSpeechBubble: false,
  floatingToggle: true,
  reducedMotion: false,
  modules: Object.freeze({
    whaleCompanions: true,
  }),
});

function cloneConfig(cfg) {
  return {
    preset: cfg.preset === 'silent' ? 'silent' : 'full',
    accent: ACCENT_IDS.has(cfg.accent) ? cfg.accent : 'default',
    seasonalTheme: SEASONAL_THEMES.has(cfg.seasonalTheme) ? cfg.seasonalTheme : 'auto',
    decorStyle: DECOR_STYLES.has(cfg.decorStyle) ? cfg.decorStyle : 'pixel',
    petScale:
      typeof cfg.petScale === 'number' && Number.isFinite(cfg.petScale)
        ? Math.min(2.2, Math.max(0.6, Math.round(cfg.petScale * 100) / 100))
        : 1.4,
    petSpeechBubble: Boolean(cfg.petSpeechBubble),
    floatingToggle: cfg.floatingToggle !== false,
    reducedMotion: Boolean(cfg.reducedMotion),
    modules: {
      whaleCompanions: cfg?.modules?.whaleCompanions !== false,
    },
  };
}

function mergeConfig(base, partial) {
  const next = cloneConfig(base);
  if (!partial || typeof partial !== 'object') return next;
  if (partial.preset === 'full' || partial.preset === 'silent') next.preset = partial.preset;
  if (ACCENT_IDS.has(partial.accent)) next.accent = partial.accent;
  if (SEASONAL_THEMES.has(partial.seasonalTheme)) next.seasonalTheme = partial.seasonalTheme;
  if (DECOR_STYLES.has(partial.decorStyle)) next.decorStyle = partial.decorStyle;
  if ('petScale' in partial) {
    const n = Number(partial.petScale);
    if (Number.isFinite(n)) next.petScale = Math.round(Math.min(2.2, Math.max(0.6, n)) * 100) / 100;
  }
  if (typeof partial.petSpeechBubble === 'boolean') next.petSpeechBubble = partial.petSpeechBubble;
  if (typeof partial.floatingToggle === 'boolean') next.floatingToggle = partial.floatingToggle;
  if (typeof partial.reducedMotion === 'boolean') next.reducedMotion = partial.reducedMotion;
  if (partial.modules && typeof partial.modules.whaleCompanions === 'boolean') {
    next.modules.whaleCompanions = partial.modules.whaleCompanions;
  }
  return next;
}

function parseRgb(str) {
  if (typeof str !== 'string') return null;
  const m = str.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
  if (!m) return null;
  return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
}

export function detectHostDark(doc, win) {
  if (!doc) return true;
  const html = doc.documentElement;
  const body = doc.body;
  for (const el of [html, body]) {
    if (!el) continue;
    const t = String(
      el.getAttribute?.('data-theme') ||
        el.getAttribute?.('data-color-scheme') ||
        el.getAttribute?.('data-ds-theme-source') ||
        '',
    ).toLowerCase();
    if (t.includes('dark')) return true;
    if (t.includes('light')) return false;
    if (el.classList?.contains?.('dark') || el.hasAttribute?.('data-ds-dark-theme')) return true;
    if (el.classList?.contains?.('light') || el.hasAttribute?.('data-ds-light-theme')) return false;
  }
  if (win && typeof win.getComputedStyle === 'function') {
    for (const el of [body, html]) {
      if (!el) continue;
      try {
        const parsed = parseRgb(win.getComputedStyle(el)?.backgroundColor);
        if (parsed && parsed.a > 0.05) {
          return 0.2126 * parsed.r + 0.7152 * parsed.g + 0.0722 * parsed.b < 128;
        }
      } catch {
        // ignore
      }
    }
  }
  try {
    return Boolean(win?.matchMedia?.('(prefers-color-scheme: dark)')?.matches);
  } catch {
    return true;
  }
}

export function createPetsConfigStore(opts = {}) {
  const storageKey = opts.storageKey ?? 'dsh-pixel-companions:v1';
  const doc = 'doc' in opts ? opts.doc : typeof document !== 'undefined' ? document : null;
  const win = 'win' in opts ? opts.win : typeof window !== 'undefined' ? window : null;
  const storage = 'storage' in opts ? opts.storage : win?.localStorage ?? null;

  let state = cloneConfig(DEFAULT_CONFIG);
  const listeners = new Set();

  try {
    const raw = storage?.getItem?.(storageKey);
    if (raw) state = mergeConfig(DEFAULT_CONFIG, JSON.parse(raw));
  } catch {
    state = cloneConfig(DEFAULT_CONFIG);
  }

  function persist() {
    try {
      storage?.setItem?.(storageKey, JSON.stringify(state));
    } catch {
      // ignore
    }
  }

  function notify() {
    const snap = cloneConfig(state);
    for (const fn of [...listeners]) {
      try {
        fn(snap);
      } catch {
        // isolate listener error
      }
    }
  }

  return {
    get: () => cloneConfig(state),
    set(partial) {
      state = mergeConfig(state, partial);
      persist();
      notify();
      return cloneConfig(state);
    },
    setModule(key, enabled) {
      if (key !== 'whaleCompanions') return cloneConfig(state);
      state = mergeConfig(state, { modules: { whaleCompanions: Boolean(enabled) } });
      persist();
      notify();
      return cloneConfig(state);
    },
    reset() {
      state = cloneConfig(DEFAULT_CONFIG);
      persist();
      notify();
      return cloneConfig(state);
    },
    subscribe(fn) {
      if (typeof fn !== 'function') return () => {};
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    resolveDark: () => detectHostDark(doc, win),
  };
}
