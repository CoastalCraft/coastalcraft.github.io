(() => {
  const grid = document.querySelector('[data-gallery-season]');
  if (!grid) return;

  const season = Number(grid.dataset.gallerySeason);
  const status = document.querySelector('[data-gallery-status]');
  const preview = grid.hasAttribute('data-gallery-preview');
  const directory = `/assets/seasons/season-${season}/`;
  const sources = ['historical', 'player-submission', 'realm-story'];
  const filenames = /^[a-z0-9][a-z0-9_-]*\.(?:webp|png|jpe?g|avif|gif)$/;
  const idPattern = /^[a-z0-9][a-z0-9-]{0,79}$/;
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;

  function validAsset(asset, folder, allowLegacy = false) {
    if (!asset || typeof asset.path !== 'string') return false;
    if (![asset.width, asset.height].every(n => Number.isInteger(n) && n > 0 && n <= 16384)) return false;
    const prefix = directory + folder + '/';
    if (asset.path.startsWith(prefix)) return filenames.test(asset.path.slice(prefix.length));
    return allowLegacy && (
      (season === 8 && asset.path === '/assets/seasons/season-8/spawn.webp') ||
      (season === 10 && asset.path === '/assets/images/heroes/season-10-spawn.webp')
    );
  }

  function validItem(item) {
    return item && item.season === season && typeof item.id === 'string' && idPattern.test(item.id) &&
      sources.includes(item.sourceType) && ['screenshot', 'artwork'].includes(item.kind) &&
      typeof item.alt === 'string' && item.alt.trim() &&
      typeof item.publishedOn === 'string' && datePattern.test(item.publishedOn) &&
      typeof item.hash?.sha256 === 'string' && /^[a-f0-9]{64}$/.test(item.hash.sha256) &&
      ['original', 'published'].includes(item.hash.basis) &&
      validAsset(item.image, 'gallery', item.sourceType === 'historical') && validAsset(item.thumbnail, 'thumbnails');
  }

  function text(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  function displayText(item) {
    const label = text(item.title) || (item.kind === 'artwork' ? 'Historical artwork' : 'Community screenshot');
    const contributor = text(item.contributor);
    return contributor ? `${label} · ${contributor}` : label;
  }

  function render(items) {
    const fragment = document.createDocumentFragment();
    for (const item of items) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = item.image.path;
      link.dataset.galleryImage = '';
      const img = document.createElement('img');
      img.src = item.thumbnail.path;
      img.width = item.thumbnail.width;
      img.height = item.thumbnail.height;
      img.alt = item.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      const label = document.createElement('p');
      label.className = 'note';
      label.textContent = displayText(item);
      link.append(img);
      li.append(link, label);
      fragment.append(li);
    }
    grid.replaceChildren(fragment);
  }

  function setupLightbox(items) {
    const dialog = document.querySelector('.gallery-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    const links = [...grid.querySelectorAll('[data-gallery-image]')];
    const picture = dialog.querySelector('img');
    const caption = dialog.querySelector('figcaption');
    const position = dialog.querySelector('[data-position]');
    const close = dialog.querySelector('[data-close]');
    let index = 0;
    let opener;

    function show(next) {
      index = (next + items.length) % items.length;
      const item = items[index];
      picture.src = item.image.path;
      picture.alt = item.alt;
      const details = [text(item.title), text(item.caption) || item.alt, text(item.contributor)].filter(Boolean);
      caption.textContent = [...new Set(details)].join(' · ');
      position.textContent = `${index + 1} / ${items.length}`;
    }

    for (const [itemIndex, link] of links.entries()) {
      link.addEventListener('click', event => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        opener = link;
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
  }

  async function loadGallery() {
    status.hidden = false;
    try {
      if (!Number.isSafeInteger(season) || season < 1) throw new Error('Unknown season');
      const response = await fetch(directory + 'gallery.json', {cache:'no-cache'});
      if (!response.ok) throw new Error('Manifest unavailable');
      const data = await response.json();
      if (data.version !== 1 || data.season !== season || !Array.isArray(data.items)) throw new Error('Invalid manifest');

      const seen = new Set();
      const valid = data.items.filter(item => {
        if (!validItem(item) || seen.has(item.id)) return false;
        seen.add(item.id);
        return true;
      });
      const historical = valid.filter(item => item.sourceType === 'historical');
      const recent = valid.filter(item => item.sourceType !== 'historical')
        .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
      const ordered = [...recent, ...historical];
      const items = preview ? ordered.slice(0, 3) : ordered;
      if (!items.length) {
        status.textContent = data.items.length ? 'Gallery images could not be loaded.' : 'This gallery has no published images yet.';
        return;
      }
      render(items);
      if (!preview) setupLightbox(items);
      status.hidden = true;
    } catch {
      status.textContent = 'Gallery images could not be loaded. Refresh the page to try again.';
    } finally {
      grid.removeAttribute('aria-busy');
    }
  }

  loadGallery();
})();
