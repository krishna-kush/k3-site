// Whether keys make noise. Off until you switch it on; the pick is remembered.
export const SOUND = 'k3:sound';

const KEY = 'k3-sound';

let on = (() => {
  try {
    return localStorage.getItem(KEY) === 'on';
  } catch {
    return false;
  }
})();

export const soundOn = () => on;

export function setSound(next: boolean) {
  on = next;
  try {
    localStorage.setItem(KEY, next ? 'on' : 'off');
  } catch {
    // Blocked storage: sound still works for this visit.
  }
  window.dispatchEvent(new Event(SOUND));
}
