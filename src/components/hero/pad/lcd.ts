// The keypad screen types each line out letter by letter. Screen readers get
// the whole line at once through a separate live region.
import { calm } from '../../fx/events';

const TYPE_MS = 24;

const out = document.querySelector<HTMLElement>('[data-lcd-out]');
const sr = document.querySelector<HTMLElement>('[data-lcd-sr]');
const snd = document.querySelector<HTMLElement>('[data-lcd-snd]');
let timer = 0;

export function say(text: string) {
  if (!out) return;
  if (sr) sr.textContent = text;
  clearInterval(timer);
  if (calm()) {
    out.textContent = text;
    return;
  }
  let n = 0;
  out.textContent = '';
  timer = window.setInterval(() => {
    out.textContent = text.slice(0, ++n);
    if (n >= text.length) clearInterval(timer);
  }, TYPE_MS);
}

export function showSound(on: boolean) {
  if (snd) snd.textContent = on ? 'snd on' : 'snd off';
}
