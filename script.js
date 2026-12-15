document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileClose = document.getElementById('mobile-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-backdrop');

  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const openDrawer = () => {
    mobileDrawer?.classList.add('open');
    mobileBackdrop?.classList.add('open');
    mobileToggle?.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('drawer-open');
    document.body.classList.add('drawer-open');
  };

  const closeDrawer = () => {
    mobileDrawer?.classList.remove('open');
    mobileBackdrop?.classList.remove('open');
    mobileToggle?.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('drawer-open');
    document.body.classList.remove('drawer-open');
  };

  mobileToggle?.addEventListener('click', openDrawer);
  mobileClose?.addEventListener('click', closeDrawer);
  mobileBackdrop?.addEventListener('click', closeDrawer);
  document.querySelectorAll('#mobile-drawer a').forEach((l) => l.addEventListener('click', closeDrawer));
  document.querySelectorAll('.mobile-accordion-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.mobile-accordion');
      const isOpen = parent?.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  // FAQ Accordions
  document.querySelectorAll('.faq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item?.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  // Hero Pre-Qualification Lead Form
  const leadForm = document.getElementById('hero-lead-form');
  const leadStatus = document.getElementById('lead-status');
  leadForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = leadForm.querySelector('#lead-name')?.value.trim() || 'there';
    const goal = leadForm.querySelector('#lead-goal')?.value || 'Mortgage Quote';
    if (leadStatus) {
      leadStatus.textContent = `Thanks, ${name}! Your ${goal} request is received. Thomas Martin (NMLS #376205) will contact you shortly — or call/text 954-667-9110 now.`;
      leadStatus.classList.add('show');
    }
    leadForm.reset();
  });

  // Program Category Filter Tabs
  const filterTabs = document.querySelectorAll('.filter-tab');
  const programCards = document.querySelectorAll('.program-card');
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.cat;
      programCards.forEach((card) => {
        const cats = (card.dataset.cats || '').split(',');
        card.classList.toggle('hidden', cat !== 'all' && !cats.includes(cat));
      });
    });
  });

  // Interactive Monthly Mortgage Estimator
  const priceInput = document.getElementById('calc-price');
  const downInput = document.getElementById('calc-down');
  const rateInput = document.getElementById('calc-rate');
  const priceLabel = document.getElementById('calc-price-val');
  const downLabel = document.getElementById('calc-down-val');
  const rateLabel = document.getElementById('calc-rate-val');
  const monthlyOut = document.getElementById('calc-monthly');
  const loanOut = document.getElementById('calc-loan-amt');

  let loanTermYears = 30;

  const updateCalc = () => {
    if (!priceInput || !downInput || !rateInput) return;
    const price = Number(priceInput.value);
    const downPct = Number(downInput.value);
    const rate = Number(rateInput.value);
    const principal = price * (1 - downPct / 100);
    const r = rate / 100 / 12;
    const n = loanTermYears * 12;
    const monthly = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    if (priceLabel) priceLabel.textContent = `$${price.toLocaleString('en-US')}`;
    if (downLabel) downLabel.textContent = `${downPct}% ($${Math.round((price * downPct) / 100).toLocaleString('en-US')})`;
    if (rateLabel) rateLabel.textContent = `${rate.toFixed(3)}%`;
    if (monthlyOut) monthlyOut.textContent = `$${Math.round(monthly).toLocaleString('en-US')}/mo`;
    if (loanOut) loanOut.textContent = `Est. ${loanTermYears}-Yr Principal & Interest on $${Math.round(principal).toLocaleString('en-US')} loan`;
  };

  [priceInput, downInput, rateInput].forEach((el) => el?.addEventListener('input', updateCalc));
  updateCalc();

  // Click any National Average Rate tile to apply rate into calculator
  const rateTiles = document.querySelectorAll('.rate-tile');
  rateTiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      rateTiles.forEach((t) => t.classList.remove('active'));
      tile.classList.add('active');
      if (tile.dataset.term) {
        loanTermYears = Number(tile.dataset.term) || 30;
      }
      if (rateInput && tile.dataset.rate) {
        rateInput.value = tile.dataset.rate;
        updateCalc();
      }
    });
  });

  // Instant SEO Program Finder search
  const seoSearch = document.getElementById('seo-search');
  const seoCols = document.querySelectorAll('.seo-dir-col');
  const seoEmpty = document.getElementById('seo-empty-msg');

  seoSearch?.addEventListener('input', () => {
    const q = seoSearch.value.trim().toLowerCase();
    let visibleCount = 0;
    seoCols.forEach((col) => {
      let colVisible = 0;
      col.querySelectorAll('li').forEach((li) => {
        const match = !q || li.textContent.toLowerCase().includes(q);
        li.classList.toggle('hidden', !match);
        if (match) { colVisible++; visibleCount++; }
      });
      col.style.display = colVisible > 0 ? '' : 'none';
    });
    if (seoEmpty) seoEmpty.hidden = visibleCount > 0;
  });

  // Lock In This Scenario -> attaches estimate to hero lead form
  const lockBtn = document.getElementById('lock-scenario-btn');
  const scenarioBanner = document.getElementById('scenario-banner');
  lockBtn?.addEventListener('click', () => {
    if (!scenarioBanner || !priceInput || !downInput) return;
    const p = Number(priceInput.value).toLocaleString('en-US');
    const d = downInput.value;
    const rVal = rateInput ? `${Number(rateInput.value).toFixed(3)}%` : '';
    const m = monthlyOut?.textContent || '';
    scenarioBanner.textContent = `Scenario Attached: $${p} Price • ${d}% Down • ${loanTermYears}-Yr @ ${rVal} • Est. ${m}`;
    scenarioBanner.hidden = false;
  });

  // Reviews 60fps continuous smooth marquee with live pointer drag
  const sliderEl = document.getElementById('reviews-slider');
  const trackEl = document.getElementById('reviews-track');
  const dotsEl = document.getElementById('reviews-dots');
  const prevEl = document.getElementById('reviews-prev');
  const nextEl = document.getElementById('reviews-next');

  if (sliderEl && trackEl && dotsEl) {
    const origItems = Array.from(trackEl.children);
    const total = origItems.length;
    origItems.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      trackEl.appendChild(clone);
    });
    trackEl.querySelectorAll('img, a').forEach((el) => { el.draggable = false; });
    trackEl.addEventListener('dragstart', (e) => e.preventDefault());

    const gap = 24;
    let offsetPx = 0;
    let paused = false;
    let dragging = false;
    let dragStartX = 0;
    let dragStartOffset = 0;
    let lastTs = null;
    let lastDotIdx = -1;
    const speed = 38;

    const getStep = () => origItems[0].getBoundingClientRect().width + gap;
    const getLoopWidth = () => getStep() * total;

    const syncDots = () => {
      const step = getStep();
      if (!step) return;
      const activeIdx = Math.floor((offsetPx + step * 0.35) / step) % total;
      if (activeIdx !== lastDotIdx) {
        lastDotIdx = activeIdx;
        Array.from(dotsEl.children).forEach((d, i) => d.classList.toggle('active', i === activeIdx));
      }
    };

    const applyTransform = () => {
      const loopW = getLoopWidth();
      if (loopW > 0) offsetPx = ((offsetPx % loopW) + loopW) % loopW;
      trackEl.style.transform = `translate3d(-${offsetPx}px, 0, 0)`;
      syncDots();
    };

    dotsEl.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'reviews-dot' + (i === 0 ? ' active' : '');
      b.setAttribute('aria-label', `Review slide ${i + 1}`);
      b.addEventListener('click', () => {
        offsetPx = i * getStep();
        applyTransform();
      });
      dotsEl.appendChild(b);
    }

    const tick = (ts) => {
      if (lastTs !== null && !paused) {
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        offsetPx += speed * dt;
        applyTransform();
      }
      lastTs = ts;
      requestAnimationFrame(tick);
    };

    const nudge = (dir) => {
      offsetPx += dir * getStep();
      applyTransform();
    };

    prevEl?.addEventListener('click', () => nudge(-1));
    nextEl?.addEventListener('click', () => nudge(1));
    sliderEl.addEventListener('mouseenter', () => { paused = true; });
    sliderEl.addEventListener('mouseleave', () => { if (!dragging) paused = false; });

    const viewport = sliderEl.querySelector('.reviews-viewport');
    viewport?.addEventListener('pointerdown', (e) => {
      dragging = true;
      paused = true;
      dragStartX = e.clientX;
      dragStartOffset = offsetPx;
      viewport.setPointerCapture?.(e.pointerId);
    });
    viewport?.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      offsetPx = dragStartOffset + (dragStartX - e.clientX);
      applyTransform();
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      paused = false;
    };
    viewport?.addEventListener('pointerup', endDrag);
    viewport?.addEventListener('pointercancel', endDrag);

    window.addEventListener('resize', applyTransform);
    applyTransform();
    requestAnimationFrame(tick);
  }

  // Subtle scroll-reveal fade-up for cards & sections
  const revealTargets = document.querySelectorAll(
    '.program-card, .rates-panel, .calc-card, .step-card, .about-photo-card, .about-copy, .faq-item'
  );
  if (revealTargets.length && 'IntersectionObserver' in window) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      revealTargets.forEach((el) => {
        el.classList.add('reveal-up');
      });
      const revealObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const siblings = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal-up')) : [];
            const idx = Math.max(0, siblings.indexOf(el));
            el.style.transitionDelay = `${Math.min(idx * 55, 165)}ms`;
            el.classList.add('is-visible');
            obs.unobserve(el);
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
      );
      revealTargets.forEach((el) => revealObs.observe(el));
    }
  }
});
