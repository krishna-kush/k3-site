// Makes every .key on the page feel physical: it sinks while held, whether
// by finger, mouse or keyboard, and clicks when sound is on.
import { thock } from '../sound/synth';

const DOWN = 'is-down';

const pitchOf = (key: HTMLElement) => Number(key.dataset.pitch ?? 1);

/** Taps a key from code (the keypad uses this for your real keyboard). */
export function tap(key: HTMLElement, ms = 120) {
  key.classList.add(DOWN);
  thock(pitchOf(key));
  setTimeout(() => key.classList.remove(DOWN), ms);
}

const release = () => {
  for (const key of document.querySelectorAll(`.key.${DOWN}`)) key.classList.remove(DOWN);
};

document.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  const key = (e.target as Element).closest<HTMLElement>('.key');
  if (!key || (key as HTMLButtonElement).disabled) return;
  key.classList.add(DOWN);
  thock(pitchOf(key));
});

window.addEventListener('pointerup', release);
window.addEventListener('pointercancel', release);

document.addEventListener('keydown', (e) => {
  if (e.repeat || (e.key !== 'Enter' && e.key !== ' ')) return;
  const key = (e.target as Element).closest?.<HTMLElement>('.key');
  if (!key) return;
  key.classList.add(DOWN);
  thock(pitchOf(key));
});

document.addEventListener('keyup', release);
