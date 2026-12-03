// Day and night: flips the theme, remembers the pick and keeps the browser's
// theme-color in step with the background. The key matches ThemeInit.astro.
export type Theme = 'light' | 'dark';

/** Fired after the theme changes, so every switch and LED can follow. */
export const THEME = 'k3:theme';

const KEY = 'k3-theme';
const root = document.documentElement;
const night = matchMedia('(prefers-color-scheme: dark)');

export const currentTheme = (): Theme => (root.dataset.theme as Theme) ?? (night.matches ? 'dark' : 'light');

function setTheme(theme: Theme) {
  root.dataset.theme = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Private mode or blocked storage: the switch still works for this visit.
  }
}

function syncThemeColor() {
  const bg = getComputedStyle(document.body).backgroundColor;
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) meta.setAttribute('content', bg);
}

/** Flips day and night. With `from`, the new theme spreads out from that point. */
export function flipTheme(from?: { x: number; y: number }) {
  const apply = () => {
    setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    syncThemeColor();
    window.dispatchEvent(new Event(THEME));
  };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || calm) return apply();
  root.style.setProperty('--vt-x', `${from?.x ?? innerWidth / 2}px`);
  root.style.setProperty('--vt-y', `${from?.y ?? 0}px`);
  document.startViewTransition(apply);
}

night.addEventListener('change', () => {
  syncThemeColor();
  window.dispatchEvent(new Event(THEME));
});
