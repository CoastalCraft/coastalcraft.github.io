(() => {
  const gallery = document.querySelector('[data-gallery]');
  const dialog = document.querySelector('.gallery-dialog');
  if (!gallery || !dialog || typeof dialog.showModal !== 'function') return;

  const items = [...gallery.querySelectorAll('[data-gallery-image]')];
  const picture = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const position = dialog.querySelector('[data-position]');
  const close = dialog.querySelector('[data-close]');
  let index = 0;
  let opener;

  function show(next) {
    index = (next + items.length) % items.length;
    const item = items[index];
    picture.src = item.href;
    picture.alt = item.dataset.caption;
    caption.textContent = item.dataset.caption;
    position.textContent = `${index + 1} / ${items.length}`;
  }

  for (const [itemIndex, item] of items.entries()) {
    item.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = item;
      show(itemIndex);
      dialog.showModal();
      close.focus();
    });
  }

  const previous = dialog.querySelector('[data-previous]');
  const next = dialog.querySelector('[data-next]');
  previous.disabled = next.disabled = items.length < 2;
  previous.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (items.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1));
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    picture.removeAttribute('src');
    opener?.focus();
  });
})();
