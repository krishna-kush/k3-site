// The rule switches don't turn off. Each try gets a different reply.
import { replay } from '../fx/replay';
import { thock } from '../sound/synth';

const REPLIES = ['Nope.', 'Not negotiable.', 'Glued on.', 'Nice try.', 'Still on.', 'We said no.'];
const SHOW_MS = 1600;

let next = 0;

for (const toggle of document.querySelectorAll<HTMLElement>('[data-nope]')) {
  const say = toggle.parentElement?.querySelector<HTMLElement>('[data-nope-say]');
  let timer = 0;

  toggle.addEventListener('click', () => {
    replay(toggle, 'tried');
    thock(0.7);
    if (!say) return;
    say.textContent = REPLIES[next++ % REPLIES.length]!;
    clearTimeout(timer);
    timer = window.setTimeout(() => (say.textContent = ''), SHOW_MS);
  });
}
