(() => {
  document.querySelectorAll('[data-moment-collection]').forEach(collection => {
    const filters = collection.querySelector('.moment-filters'); const cards = [...collection.querySelectorAll('[data-category]')];
    filters.hidden = false;
    filters.addEventListener('click', event => {
      const button = event.target.closest('[data-filter]'); if (!button) return;
      filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      cards.forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
      const count = cards.filter(card => !card.hidden).length;
      collection.querySelector('.collection-count').textContent = count + (count === 1 ? ' moment' : ' moments');
      collection.querySelector('.filter-empty').hidden = count > 0;
    });
  });
  document.querySelectorAll('[data-photo-carousel]').forEach(carousel => {
    const controls = carousel.querySelector('[data-photo-controls]');
    if (!controls) return;

    const track = carousel.querySelector('[data-photo-track]');
    const previous = controls.querySelector('[data-photo-prev]');
    const next = controls.querySelector('[data-photo-next]');
    const position = controls.querySelector('[data-photo-position]');
    const total = track.childElementCount;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function currentIndex() {
      const index = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
      return Math.max(0, Math.min(index, total - 1));
    }

    function updatePosition() {
      const index = currentIndex();
      const label = (index + 1) + ' of ' + total + ' photos';
      if (position.textContent !== label) position.textContent = label;
      previous.setAttribute('aria-disabled', String(index === 0));
      next.setAttribute('aria-disabled', String(index === total - 1));
    }

    function move(step) {
      const current = currentIndex();
      const target = current + step;
      if (target < 0 || target >= total) return;
      track.scrollTo({
        left: target * track.clientWidth,
        behavior: reducedMotion.matches ? 'auto' : 'smooth',
      });
    }

    controls.hidden = false;
    updatePosition();
    track.addEventListener('scroll', updatePosition, { passive: true });
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    carousel.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    });
  });

  const dialog = document.querySelector('.photo-dialog'); let photos = []; let active = 0; let opener;
  if (dialog && typeof dialog.showModal === 'function') {
    const image = dialog.querySelector('.photo-full'); const previous = dialog.querySelector('.photo-prev'); const next = dialog.querySelector('.photo-next');
    const render = () => {
      const photo = photos[active]; image.src = photo.href; image.alt = photo.querySelector('img')?.alt || photo.dataset.caption || 'Photo';
      dialog.querySelector('.photo-caption').textContent = photo.dataset.caption || '';
      dialog.querySelector('.photo-counter').textContent = (active + 1) + ' / ' + photos.length;
      const focused = document.activeElement;
      previous.hidden = next.hidden = photos.length < 2; previous.disabled = active === 0; next.disabled = active === photos.length - 1;
      if (focused === next && next.disabled && !previous.hidden) previous.focus();
      if (focused === previous && previous.disabled && !next.hidden) next.focus();
    };
    document.addEventListener('click', event => {
      const trigger = event.target.closest('[data-lightbox]');
      if (!trigger || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault(); opener = trigger;
      photos = [...document.querySelectorAll('[data-lightbox]')].filter(photo => photo.dataset.gallery === trigger.dataset.gallery);
      active = photos.indexOf(trigger); render(); dialog.showModal(); document.body.classList.add('photo-open'); dialog.querySelector('.photo-close').focus();
    });
    previous.addEventListener('click', () => { if (active > 0) { active--; render(); } });
    next.addEventListener('click', () => { if (active < photos.length - 1) { active++; render(); } });
    dialog.querySelector('.photo-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { const rect = dialog.getBoundingClientRect(); if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close(); });
    dialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' && active > 0) { event.preventDefault(); active--; render(); }
      if (event.key === 'ArrowRight' && active < photos.length - 1) { event.preventDefault(); active++; render(); }
    });
    dialog.addEventListener('close', () => { document.body.classList.remove('photo-open'); image.removeAttribute('src'); opener?.focus(); });
  }
  document.querySelectorAll('[data-copy-url]').forEach(button => {
    if (!navigator.clipboard?.writeText) return;
    button.hidden = false;
    button.addEventListener('click', async () => {
      const status = button.parentElement.querySelector('[data-copy-status]');
      try { await navigator.clipboard.writeText(window.location.href); status.textContent = 'Link copied'; }
      catch { status.textContent = 'Please copy the link from your address bar.'; }
    });
  });
})();
