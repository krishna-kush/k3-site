import { replay } from '../fx/replay';
import { beep } from '../sound/synth';

const SCAN_MS = 600;
const SHOW_MS = 1800;

for (const code of document.querySelectorAll<HTMLElement>('[data-scan]')) {
  const say = code.querySelector<HTMLElement>('[data-scan-say]')!;
  const text = say.textContent;
  let timer = 0;

  code.addEventListener('click', () => {
    replay(code, 'scanning');
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      beep();
      say.textContent = '✓ Genuine k3';
      timer = window.setTimeout(() => (say.textContent = text), SHOW_MS);
    }, SCAN_MS);
  });
}
