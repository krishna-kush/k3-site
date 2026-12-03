// The secret word: type k3 on your keyboard, or press K then 3 on the keypad.
import { party } from './events';

let typed = '';

export function typeChar(c: string) {
  typed = (typed + c.toLowerCase()).slice(-2);
  if (typed !== 'k3') return;
  typed = '';
  party();
}

window.addEventListener('keydown', (e) => {
  if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) typeChar(e.key);
});
