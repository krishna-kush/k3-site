import { PARTY, burst } from './events';
import './secret';

const root = document.documentElement;
const PARTY_MS = 4200;
let timer = 0;

window.addEventListener(PARTY, () => {
  root.classList.add('party');
  clearTimeout(timer);
  timer = window.setTimeout(() => root.classList.remove('party'), PARTY_MS);
  for (let i = 0; i < 6; i++) {
    setTimeout(
      () => burst({ x: Math.random() * innerWidth, y: Math.random() * innerHeight * 0.5, count: 24 }),
      i * 240,
    );
  }
});
