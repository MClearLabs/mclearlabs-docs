(() => {
  const imgs = Array.from(document.querySelectorAll('.shot-figure img, img.card-shot'));
  if (imgs.length === 0) return;

  const overlay = document.createElement('div');
  overlay.className = 'lb-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = `
    <button type="button" class="lb-close" aria-label="Close zoom">&times;</button>
    <button type="button" class="lb-nav lb-prev" aria-label="Previous image">&#8249;</button>
    <div class="lb-content">
      <img class="lb-img" alt="" />
      <div class="lb-bar">
        <span class="lb-caption"></span>
        <span class="lb-counter"></span>
      </div>
    </div>
    <button type="button" class="lb-nav lb-next" aria-label="Next image">&#8250;</button>
  `;
  document.body.appendChild(overlay);

  const lbImg = overlay.querySelector('.lb-img');
  const lbCaption = overlay.querySelector('.lb-caption');
  const lbCounter = overlay.querySelector('.lb-counter');
  const btnPrev = overlay.querySelector('.lb-prev');
  const btnNext = overlay.querySelector('.lb-next');
  const btnClose = overlay.querySelector('.lb-close');

  let current = 0;

  function render(index) {
    current = (index + imgs.length) % imgs.length;
    const el = imgs[current];
    const fig = el.closest('figure');
    const caption = fig?.querySelector('figcaption')?.textContent?.trim() || el.alt || '';
    lbImg.src = el.currentSrc || el.src;
    lbImg.alt = el.alt || '';
    lbCaption.textContent = caption;
    lbCounter.textContent = imgs.length > 1 ? `${current + 1} / ${imgs.length}` : '';
    btnPrev.style.display = imgs.length > 1 ? 'inline-flex' : 'none';
    btnNext.style.display = imgs.length > 1 ? 'inline-flex' : 'none';
  }

  function open(index) {
    render(index);
    overlay.classList.add('lb-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('lb-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  imgs.forEach((img, idx) => {
    img.setAttribute('title', 'Click to zoom');
    img.addEventListener('click', (e) => {
      e.preventDefault();
      open(idx);
    });
  });

  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    render(current - 1);
  });
  btnNext.addEventListener('click', (e) => {
    e.stopPropagation();
    render(current + 1);
  });
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('lb-open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') render(current - 1);
    else if (e.key === 'ArrowRight') render(current + 1);
  });
})();
