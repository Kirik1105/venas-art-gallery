(() => {
  const dialog = document.querySelector('#viewer');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const cards = [...document.querySelectorAll('a.art')];
  const image = document.querySelector('#viewer-image');
  const title = document.querySelector('#viewer-title');
  const kind = document.querySelector('#viewer-kind');
  const original = document.querySelector('#viewer-original');
  let selected = 0;

  function show(index) {
    selected = (index + cards.length) % cards.length;
    const card = cards[selected];
    title.textContent = card.dataset.name;
    kind.textContent = card.dataset.kind;
    image.alt = card.dataset.alt;
    image.src = card.href;
    original.href = card.href;
    original.download = card.dataset.name + '.png';
    if (!dialog.open) dialog.showModal();
  }

  cards.forEach((card, index) => {
    card.addEventListener('click', event => {
      if (event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      show(index);
    });
  });
  document.querySelector('#prev').addEventListener('click', () => show(selected - 1));
  document.querySelector('#next').addEventListener('click', () => show(selected + 1));
  document.querySelector('#close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(selected + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
})();

