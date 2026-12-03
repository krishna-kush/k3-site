import { centerOf } from '../fx/events';
import { THEME, currentTheme, flipTheme } from './theme';

for (const button of document.querySelectorAll<HTMLElement>('[data-theme-switch]')) {
  const show = () => button.setAttribute('aria-checked', String(currentTheme() === 'dark'));
  button.addEventListener('click', () => flipTheme(centerOf(button)));
  window.addEventListener(THEME, show);
  show();
}
