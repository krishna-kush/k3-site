// The tab misses you: it asks for a key press while you're away and says hi when you return.
const AWAY = 'Press any key to continue…';
const BACK = 'Welcome back.';
const CHEER_MS = 2000;

const title = document.title;
let timer = 0;

document.addEventListener('visibilitychange', () => {
  clearTimeout(timer);
  if (document.hidden) {
    document.title = AWAY;
    return;
  }
  document.title = BACK;
  timer = window.setTimeout(() => (document.title = title), CHEER_MS);
});
