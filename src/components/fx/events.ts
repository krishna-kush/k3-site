// Page-wide fun effects talk through window events, so any part of the
// page can ask for confetti or a party without importing the effect itself.
export const CONFETTI = 'k3:confetti';
export const PARTY = 'k3:party';

export interface Burst {
  x: number;
  y: number;
  count?: number;
}

export const burst = (detail: Burst) => window.dispatchEvent(new CustomEvent<Burst>(CONFETTI, { detail }));

export const party = () => window.dispatchEvent(new Event(PARTY));

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const centerOf = (el: Element) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};
