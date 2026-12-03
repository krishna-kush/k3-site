import { party } from '../fx/events';
import { thock } from '../sound/synth';

const OPEN_MS = 6000;
const AFTER_PARTY_MS = 2500;

for (const guard of document.querySelectorAll<HTMLElement>('[data-guard]')) {
  const cover = guard.querySelector<HTMLButtonElement>('[data-guard-cover]')!;
  const red = guard.querySelector<HTMLButtonElement>('[data-guard-red]')!;
  const note = guard.querySelector<HTMLElement>('[data-guard-note]')!;
  const said = note.textContent;
  let timer = 0;

  const close = () => {
    guard.classList.remove('open');
    cover.setAttribute('aria-expanded', 'false');
    red.disabled = true;
    note.textContent = said;
  };

  const closeIn = (ms: number) => {
    clearTimeout(timer);
    timer = window.setTimeout(close, ms);
  };

  cover.addEventListener('click', () => {
    guard.classList.add('open');
    cover.setAttribute('aria-expanded', 'true');
    red.disabled = false;
    red.focus({ preventScroll: true });
    note.textContent = 'Seriously?';
    thock(0.6);
    closeIn(OPEN_MS);
  });

  red.addEventListener('click', () => {
    thock(0.5);
    note.textContent = 'Told you.';
    party();
    closeIn(AFTER_PARTY_MS);
  });
}
