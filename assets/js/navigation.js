(() => {
  const nav = document.querySelector('.site-nav');
  const more = nav.querySelector('.nav-more');
  const extra = nav.querySelector('#more-sections');
  const sections = [...nav.querySelectorAll('.nav-links a')].map(link => ({
    link, heading: document.querySelector(link.hash)
  })).filter(item => item.heading);
  const compact = window.matchMedia('(max-width: 590px)');
  const interests = nav.querySelector('[href="#interests"]');
  const news = nav.querySelector('[href="#news"]');
  const papers = nav.querySelector('[href="#publications"]');
  function arrangeLinks() {
    if (compact.matches) extra.prepend(interests, news);
    else papers.before(interests, news);
    closeMenu();
    if (active) active.link.removeAttribute('aria-current');
    active = null;
    measure();
  }
  nav.classList.add('ready');

  function closeMenu() {
    more.setAttribute('aria-expanded', 'false');
  }
  more.addEventListener('click', () => {
    more.setAttribute('aria-expanded', more.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('click', e => {
    if (!more.contains(e.target)) closeMenu();
  });
  nav.addEventListener('focusout', e => {
    if (!nav.contains(e.relatedTarget)) closeMenu();
  });
  nav.addEventListener('keydown', e => {
    if (e.key === 'Escape' && more.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      more.focus();
    }
  });

  // Recompute heading offsets only when the layout changes.
  let extent, active, frame;
  function track() {
    frame = 0;
    const y = Math.max(0, window.scrollY);
    nav.classList.toggle('scrolled', y > 12);
    let current = sections[0];
    for (const section of sections) {
      if (section.start <= y + Math.min(90, window.innerHeight * .1)) current = section;
    }
    if (extent > 0 && y >= extent - 2) {
      // Several headings can share the last scroll position on tall screens.
      current = sections.find(s => s.link.hash === location.hash && s.start >= extent - 2)
        || sections[sections.length - 1];
    }
    if (current === active) return;
    if (active) active.link.removeAttribute('aria-current');
    current.link.setAttribute('aria-current', 'location');
    more.classList.toggle('is-current', extra.contains(current.link));
    active = current;
  }
  function measure() {
    const offset = nav.offsetHeight + 18;
    extent = document.documentElement.scrollHeight - window.innerHeight;
    for (const item of sections) {
      item.start = item.heading.getBoundingClientRect().top + window.scrollY - offset;
    }
    track();
  }
  window.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(track);
  }, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('hashchange', measure);
  window.addEventListener('pageshow', measure);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    observer.observe(document.querySelector('.wrapper > section'));
    observer.observe(document.querySelector('.wrapper > header'));
  }
  compact.addEventListener('change', arrangeLinks);
  arrangeLinks();

  const toggle = document.querySelector('.news-toggle');
  const older = [...document.querySelectorAll('#news-list li')].slice(5);
  if (toggle && older.length) {
    function showArchive(open) {
      for (const item of older) item.hidden = !open;
      toggle.setAttribute('aria-expanded', open);
      toggle.textContent = open ? 'Show less' : 'Show all news';
      measure();
    }
    toggle.hidden = false;
    showArchive(false);
    toggle.addEventListener('click', () => showArchive(toggle.getAttribute('aria-expanded') !== 'true'));
  }

  const filters = document.querySelector('.paper-filter');
  if (!filters) return;
  const cards = [...document.querySelectorAll('.pub-card')];
  const status = document.querySelector('.paper-status');
  const tags = [...document.querySelectorAll('.interest-tags a')];
  function filterPapers(topic) {
    filters.value = topic;
    for (const card of cards) {
      card.hidden = topic !== 'all' && !card.dataset.topics.split(' ').includes(topic);
    }
    for (const tag of tags) tag.classList.toggle('selected', tag.dataset.topic === topic);
    const count = cards.filter(card => !card.hidden).length;
    status.textContent = count + (count === 1 ? ' paper' : ' papers');
    measure();
  }
  filters.hidden = false;
  filters.addEventListener('change', () => filterPapers(filters.value));
  for (const tag of tags) {
    tag.addEventListener('click', event => {
      if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        filterPapers(tag.dataset.topic);
      }
    });
  }
  papers.addEventListener('click', () => filterPapers('all'));

  // Keep the original author order in the dialog. On cards, retain the first
  // author, the profile owner and, where space permits, the last author.
  const dialog = document.querySelector('.authors-dialog');
  if (!dialog || !dialog.showModal) return;
  const fitters = new Map();
  for (const card of cards) {
    const line = card.querySelector('.byline');
    const original = line.cloneNode(true);
    const names = [...original.children];
    const owner = names.findIndex(name => name.querySelector('strong'));
    const button = card.querySelector('.author');
    line.classList.add('fitted');
    button.addEventListener('click', () => {
      dialog.querySelector('.authors-title').textContent = card.querySelector('.title').textContent;
      dialog.querySelector('.authors-full').replaceChildren(...original.cloneNode(true).childNodes);
      dialog.showModal();
      dialog.scrollTop = 0;
    });

    function fit() {
      if (!line.clientWidth) return;
      const maxHeight = 2 * parseFloat(getComputedStyle(line).lineHeight) + 1;
      const keep = new Set([0, owner, names.length - 1].filter(i => i >= 0));
      for (let i = 1; i < Math.min(8, names.length - 1); i++) keep.add(i);
      const order = [...keep].reverse().filter(i => i !== 0 && i !== owner);
      do {
        const parts = [];
        let previous = -1;
        names.forEach((name, i) => {
          if (!keep.has(i)) return;
          if (previous >= 0) parts.push(i > previous + 1 ? ', …, ' : ', ');
          parts.push(name.cloneNode(true));
          previous = i;
        });
        if (previous < names.length - 1) parts.push(', …');
        line.replaceChildren(...parts);
        if (line.scrollHeight <= maxHeight && line.scrollWidth <= line.clientWidth) return;
      } while (order.length && keep.delete(order.shift()));
    }
    fitters.set(line, fit);
    fit();
  }
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
  });
  function fitAll() { fitters.forEach(fit => fit()); }
  if ('ResizeObserver' in window) {
    const widths = new WeakMap();
    const observer = new ResizeObserver(entries => {
      for (const {target, contentRect} of entries) {
        if (widths.get(target) === contentRect.width) continue;
        widths.set(target, contentRect.width);
        fitters.get(target)();
      }
    });
    fitters.forEach((fit, line) => observer.observe(line));
  } else {
    window.addEventListener('resize', fitAll);
    filters.addEventListener('change', fitAll);
    tags.forEach(tag => tag.addEventListener('click', fitAll));
  }
  if (document.fonts) document.fonts.ready.then(fitAll);
  measure();
})();
