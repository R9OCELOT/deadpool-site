/* Deadpool fan page — interactions */
(function () {
  'use strict';

  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const progressBar = document.getElementById('progress-bar');
  const floatingTop = document.getElementById('floating-top');
  const hero = document.querySelector('.hero');
  let checkReveals = null;

  // --- Scroll state: header, progress bar, floating back-to-top, nav hide, hero parallax ---
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    if (checkReveals) checkReveals();
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;

    header.classList.toggle('scrolled', y > 20);
    if (progressBar) progressBar.style.width = pct + '%';
    if (floatingTop) floatingTop.classList.toggle('visible', y > 700);

    // Hide the floating nav while scrolling down, reveal it on the way up
    const menuOpen = navLinks.classList.contains('open');
    const focusInside = header.contains(document.activeElement);
    if (!menuOpen && !focusInside && y > 260 && y > lastY + 4) {
      header.classList.add('nav-hidden');
    } else if (y < lastY - 4 || y < 160 || menuOpen || focusInside) {
      header.classList.remove('nav-hidden');
    }
    lastY = y;

    // Hero parallax (only while the hero is anywhere near the viewport)
    if (hero) {
      const heroRange = window.innerHeight * 1.5;
      const p = y <= heroRange ? Math.max(0, y) : heroRange;
      hero.style.setProperty('--parallax', p.toFixed(1));
    }
  }

  function requestScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }

  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll, { passive: true });
  window.addEventListener('load', requestScroll);
  onScroll();

  // Trigger hero entrance transition after first paint (with a safety fallback)
  function revealHero() { document.documentElement.classList.add('hero-ready'); }
  window.requestAnimationFrame(function () {
    window.requestAnimationFrame(revealHero);
  });
  window.setTimeout(revealHero, 450);

  // --- Mobile menu ---
  function closeMenu() {
    navLinks.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }

  toggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    if (isOpen) header.classList.remove('nav-hidden');
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', function (e) {
    if (!header.contains(e.target) && navLinks.classList.contains('open')) {
      closeMenu();
    }
  });

  // --- Active nav section highlighting ---
  const navAnchors = Array.from(navLinks.querySelectorAll('a[href^="#"]'));
  const sections = navAnchors
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        navAnchors.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
    sections.forEach(function (s) { observer.observe(s); });
  }

  // --- Scroll-reveal animations ---
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealSelector = [
    '.section-header',
    '.depth-subhead',
    '.filter-bar',
    '.overview-card',
    '.timeline-item',
    '.origin-note',
    '.dossier-card',
    '.dossier-aside',
    '.power-card',
    '.powers-note',
    '.limit-item',
    '.compare-wrap',
    '.arsenal-card',
    '.variant-card',
    '.filter-empty',
    '.comic-cover',
    '.comic-item',
    '.read-card',
    '.creators-strip',
    '.movie-card',
    '.movies-note',
    '.media-card',
    '.relations-heading',
    '.relation-card',
    '.fact-card',
    '.facts-action',
    '.quote-banner-inner'
  ].join(', ');

  const revealEls = Array.from(document.querySelectorAll(revealSelector));

  if (reduceMotion) {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  } else {
    // Stagger cards inside the same parent for a wave effect
    revealEls.forEach(function (el) {
      const siblings = Array.from(el.parentElement ? el.parentElement.children : []);
      const idx = Math.max(0, siblings.filter(function (s) { return s.matches && s.matches(revealSelector); }).indexOf(el));
      el.style.setProperty('--reveal-delay', Math.min(idx, 5) * 80 + 'ms');
      el.classList.add('reveal');
    });

    // Position-driven reveal: immune to fast jumps (End key, scrollbar drag, anchor links)
    // where IntersectionObserver callbacks can be coalesced and miss elements.
    let pending = revealEls.slice();
    checkReveals = function () {
      if (!pending.length) return;
      const trigger = window.innerHeight * 0.92;
      const remaining = [];
      pending.forEach(function (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < trigger) {
          el.classList.add('in-view');
        } else {
          remaining.push(el);
        }
      });
      pending = remaining;
    };
    checkReveals();
  }

  // --- Variant filter chips + search ---
  const variantCards = Array.from(document.querySelectorAll('#variants-grid .variant-card'));
  const variantEmpty = document.getElementById('variant-empty');
  const variantSearch = document.getElementById('variant-search');
  const variantChips = Array.from(document.querySelectorAll('[data-filter]'));
  let activeVariantFilter = 'all';

  function applyVariantFilters() {
    const query = (variantSearch ? variantSearch.value : '').trim().toLowerCase();
    let shown = 0;
    variantCards.forEach(function (card) {
      const matchesCategory = activeVariantFilter === 'all' || card.dataset.category === activeVariantFilter;
      const haystack = ((card.dataset.search || '') + ' ' + card.textContent).toLowerCase();
      const matchesQuery = !query || haystack.includes(query);
      const visible = matchesCategory && matchesQuery;
      card.hidden = !visible;
      if (visible) shown++;
    });
    if (variantEmpty) variantEmpty.hidden = shown !== 0;
  }

  variantChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      activeVariantFilter = chip.dataset.filter;
      variantChips.forEach(function (c) { c.classList.toggle('active', c === chip); });
      applyVariantFilters();
    });
  });
  if (variantSearch) variantSearch.addEventListener('input', applyVariantFilters);

  // --- Reading guide filter chips ---
  const readCards = Array.from(document.querySelectorAll('#reading-grid .read-card'));
  const readChips = Array.from(document.querySelectorAll('[data-read-filter]'));

  readChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      const filter = chip.dataset.readFilter;
      readChips.forEach(function (c) { c.classList.toggle('active', c === chip); });
      readCards.forEach(function (card) {
        const cats = (card.dataset.readCategory || '').split(' ');
        card.hidden = filter !== 'all' && !cats.includes(filter);
      });
    });
  });

  // --- Quote rotator ---
  const quotes = [
    {
      text: 'Life is an endless series of train-wrecks with only brief, commercial-like breaks of happiness.',
      source: 'Deadpool (comics)'
    },
    {
      text: 'Maximum effort.',
      source: 'Deadpool (2016 film)'
    },
    {
      text: 'With great power comes great... responsibility. That\'s from Spider-Man, by the way.',
      source: 'Deadpool (2016 film)'
    },
    {
      text: 'I\'m a bad guy who gets paid to fight worse guys.',
      source: 'Deadpool (2016 film)'
    },
    {
      text: 'Chimichangas!',
      source: 'Deadpool (comics & films)'
    }
  ];

  const quoteText = document.getElementById('quote-text');
  const quoteAttrib = document.getElementById('quote-attrib');
  const quoteDots = document.getElementById('quote-dots');
  const quotePrev = document.getElementById('quote-prev');
  const quoteNext = document.getElementById('quote-next');
  let quoteIndex = 0;

  if (quoteText && quoteAttrib && quoteDots) {
    quotes.forEach(function (q, i) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'quote-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', 'Quote ' + (i + 1) + ' of ' + quotes.length);
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.addEventListener('click', function () { showQuote(i); });
      quoteDots.appendChild(dot);
    });

    function showQuote(i) {
      quoteIndex = (i + quotes.length) % quotes.length;
      const q = quotes[quoteIndex];
      quoteText.textContent = q.text;
      quoteAttrib.innerHTML = '&mdash; Deadpool <span>(' + q.source + ')</span>';
      Array.from(quoteDots.children).forEach(function (dot, idx) {
        dot.classList.toggle('active', idx === quoteIndex);
        dot.setAttribute('aria-selected', idx === quoteIndex ? 'true' : 'false');
      });
    }

    if (quotePrev) quotePrev.addEventListener('click', function () { showQuote(quoteIndex - 1); });
    if (quoteNext) quoteNext.addEventListener('click', function () { showQuote(quoteIndex + 1); });
  }

  // --- Random fact highlight ---
  const randomFactBtn = document.getElementById('random-fact');
  const factCards = Array.from(document.querySelectorAll('.fact-card'));
  if (randomFactBtn && factCards.length) {
    let lastIndex = -1;
    randomFactBtn.addEventListener('click', function () {
      let next;
      do { next = Math.floor(Math.random() * factCards.length); }
      while (factCards.length > 1 && next === lastIndex);
      lastIndex = next;
      factCards.forEach(function (c) { c.classList.remove('fact-highlight'); });
      const chosen = factCards[next];
      chosen.classList.add('fact-highlight');
      chosen.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      window.setTimeout(function () { chosen.classList.remove('fact-highlight'); }, 2400);
    });
  }
})();
