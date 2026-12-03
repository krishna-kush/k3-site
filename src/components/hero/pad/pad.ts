// The hero keypad. Every key puts a line on the screen; a few also do real
// things (night mode, sound, jumping to an app), and while the pad is on
// screen your own keyboard presses the same keys.
import { PARTY, calm, centerOf } from '../../fx/events';
import { typeChar } from '../../fx/secret';
import { tap } from '../../keys/press';
import { SOUND, setSound, soundOn } from '../../sound/store';
import { thock } from '../../sound/synth';
import { THEME, currentTheme, flipTheme } from '../../theme/theme';
import { say, showSound } from './lcd';
import { HELLO, LIGHTS, PARTY_LINE, SOUND_LINES } from './lines';

const ARM_MS = 6000;
const HELLO_MS = 700;
const PARTY_HOLD_MS = 1500;

const pad = document.querySelector<HTMLElement>('[data-pad]');

if (pad) {
  const keys = [...pad.querySelectorAll<HTMLButtonElement>('[data-key]')];
  const byHot = new Map(keys.flatMap((k) => (k.dataset.hot ? [[k.dataset.hot, k] as const] : [])));
  const find = (id: string) => keys.find((k) => k.dataset.key === id);
  const soundKey = find('sound');
  const themeKey = find('theme');
  const quips: string[] = JSON.parse(find('space')?.dataset.quips ?? '[]');

  let armed = '';
  let armTimer = 0;
  let lastQuip = -1;
  let partyUntil = 0;

  // The party line wins over whatever the key that started the party says.
  const speak = (text: string) => {
    if (Date.now() > partyUntil) say(text);
  };

  const nextQuip = () => {
    let i = Math.floor(Math.random() * quips.length);
    if (i === lastQuip) i = (i + 1) % quips.length;
    lastQuip = i;
    return quips[i] ?? HELLO;
  };

  // App keys arm on the first press and jump to the app on the second.
  const jumpOrArm = (key: HTMLButtonElement) => {
    const id = key.dataset.key!;
    const target = key.dataset.jump ? document.querySelector(key.dataset.jump) : null;
    if (target && armed === id) {
      armed = '';
      target.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
      return true;
    }
    armed = target ? id : '';
    clearTimeout(armTimer);
    armTimer = window.setTimeout(() => (armed = ''), ARM_MS);
    return false;
  };

  /** clicked: a real click or tap (your keyboard's k3 is caught by secret.ts). */
  const act = (key: HTMLButtonElement, clicked: boolean) => {
    const id = key.dataset.key!;
    if (id === 'theme') return flipTheme(centerOf(key));
    if (id === 'sound') return setSound(!soundOn());
    if (id === 'space') return speak(nextQuip());
    if (clicked && (id === 'k' || id === '3')) typeChar(id);
    if (!jumpOrArm(key)) speak(key.dataset.say ?? '');
  };

  for (const key of keys) key.addEventListener('click', () => act(key, true));

  let onScreen = false;
  new IntersectionObserver(([entry]) => (onScreen = entry?.isIntersecting ?? false)).observe(pad);

  window.addEventListener('keydown', (e) => {
    if (!onScreen || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if ((e.target as Element).closest?.('input, textarea, select, [contenteditable]')) return;
    const key = byHot.get(e.key.toLowerCase());
    if (!key) return;
    tap(key);
    act(key, false);
  });

  const showSoundState = () => {
    soundKey?.setAttribute('aria-pressed', String(soundOn()));
    showSound(soundOn());
  };
  const showTheme = () => themeKey?.setAttribute('aria-checked', String(currentTheme() === 'dark'));

  window.addEventListener(SOUND, () => {
    showSoundState();
    if (soundOn()) thock(1.2);
    speak(soundOn() ? SOUND_LINES.on : SOUND_LINES.off);
  });

  window.addEventListener(THEME, () => {
    showTheme();
    speak(currentTheme() === 'dark' ? LIGHTS.dark : LIGHTS.light);
  });

  window.addEventListener(PARTY, () => {
    say(PARTY_LINE);
    partyUntil = Date.now() + PARTY_HOLD_MS;
  });

  showSoundState();
  showTheme();
  setTimeout(() => speak(HELLO), HELLO_MS);
}
