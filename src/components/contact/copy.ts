const SHOW_MS = 1800;

for (const button of document.querySelectorAll<HTMLElement>('[data-copy]')) {
  const label = button.querySelector<HTMLElement>('.cap')!;
  const text = label.textContent;
  let timer = 0;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy!);
      label.textContent = 'Copied ✓';
    } catch {
      label.textContent = 'Copy blocked, sorry';
    }
    clearTimeout(timer);
    timer = window.setTimeout(() => (label.textContent = text), SHOW_MS);
  });
}
