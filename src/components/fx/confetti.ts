// Bursts of tiny keycaps that pop out, tumble and fall. Every bit cleans
// itself up.
import { CONFETTI, calm, type Burst } from './events';

const COLORS = ['#2b3cff', '#f02038', '#fdc50d', '#9333ea', '#2fd27a', '#fbf9f3'];
const LIFE_MS = 1600;
const box = document.querySelector<HTMLElement>('[data-confetti]');

if (box) {
  window.addEventListener(CONFETTI, (e) => {
    if (calm()) return;
    const { x, y, count = 20 } = (e as CustomEvent<Burst>).detail;
    for (let i = 0; i < count; i++) {
      const bit = document.createElement('i');
      const angle = Math.random() * Math.PI * 2;
      const speed = 60 + Math.random() * 160;
      bit.style.cssText =
        `left:${x}px;top:${y}px;--c:${COLORS[i % COLORS.length]};` +
        `--s:${7 + Math.random() * 7}px;` +
        `--tx:${Math.cos(angle) * speed}px;--ty:${Math.sin(angle) * speed - 60}px;` +
        `--spin:${Math.random() * 720 - 360}deg`;
      box.append(bit);
      setTimeout(() => bit.remove(), LIFE_MS);
    }
  });
}
