/* =====================================================================
   NITU ADHIKARI — RESEARCH PORTFOLIO
   script.js  ·  plain JavaScript, no libraries

   1. Mobile menu (drawer)
   2. Active section highlight + scroll "water level" in the rail
   3. Reveal-on-scroll animation
   4. Project filters
   5. Case studies (expand / collapse, one open at a time)
   6. Links that open a specific project (e.g., from the timeline)
   7. Media viewer — figures (gallery) and PDF reports
   8. Small extras (footer year)

   You should not need to edit this file to add reports or images:
   just un-comment the MEDIA SLOT blocks in index.html.
   ===================================================================== */
(function () {
  'use strict';

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------------------------------
     1. MOBILE MENU
     ------------------------------------------------------------------- */
  const rail    = $('#rail');
  const menuBtn = $('.menu-btn');
  const scrim   = $('.scrim');
  const closeBtn = $('.rail-close');

  function setMenu(open) {
    rail.classList.toggle('is-open', open);
    scrim.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) closeBtn.focus();
  }
  menuBtn.addEventListener('click', () => setMenu(true));
  closeBtn.addEventListener('click', () => { setMenu(false); menuBtn.focus(); });
  scrim.addEventListener('click', () => setMenu(false));
  $$('a', rail).forEach(a => a.addEventListener('click', () => {
    if (rail.classList.contains('is-open')) setMenu(false);
  }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && rail.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
  });

  /* -------------------------------------------------------------------
     2. ACTIVE SECTION + SCROLL PROGRESS
     ------------------------------------------------------------------- */
  const sections = $$('[data-section]');
  const navLinks = $$('[data-nav]');
  const fill = $('.rail-track-fill');

  function setActive(id) {
    navLinks.forEach(a => {
      const match = a.getAttribute('href') === '#' + id;
      if (match) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  function onScroll() {
    // Section whose top has passed 35% of the viewport is "current"
    const marker = window.innerHeight * 0.35;
    let current = sections[0].id;
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= marker) current = s.id;
    }
    // At the very bottom, always highlight the last section
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
    }
    setActive(current);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    if (fill) fill.style.height = pct + '%';
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(() => { onScroll(); ticking = false; }); ticking = true; }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* -------------------------------------------------------------------
     3. REVEAL ON SCROLL
     ------------------------------------------------------------------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    // Small stagger for items that sit side by side in a grid
    revealEls.forEach(el => {
      const siblings = el.parentElement ? $$(':scope > .reveal', el.parentElement) : [];
      const i = siblings.indexOf(el);
      if (i > 0) el.style.transitionDelay = Math.min(i, 5) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* -------------------------------------------------------------------
     4. PROJECT FILTERS
     ------------------------------------------------------------------- */
  const filterBtns = $$('.filter-btn');
  const projects   = $$('.project');
  const countEl    = $('.filter-count');

  function applyFilter(cat) {
    let shown = 0;
    projects.forEach(p => {
      const cats = (p.dataset.cat || '').split(/\s+/);
      const visible = cat === 'all' || cats.includes(cat);
      p.classList.toggle('is-hidden', !visible);
      if (!visible && p.classList.contains('is-open')) closeProject(p);
      if (visible) { shown++; p.classList.add('is-visible'); }
    });
    filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
    if (countEl) countEl.textContent = shown + (shown === 1 ? ' project' : ' projects');
  }
  filterBtns.forEach(b => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
  applyFilter('all');

  /* -------------------------------------------------------------------
     5. CASE STUDIES — expand inline, one open at a time
     ------------------------------------------------------------------- */
  function getParts(project) {
    return { btn: $('.cs-toggle', project), detail: $('.cs-detail', project) };
  }

  function closeProject(project) {
    const { btn, detail } = getParts(project);
    project.classList.remove('is-open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (detail) detail.inert = true;
  }

  function openProject(project, { scroll = true } = {}) {
    projects.forEach(p => { if (p !== project && p.classList.contains('is-open')) closeProject(p); });
    const { btn, detail } = getParts(project);
    project.classList.add('is-open');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    if (detail) detail.inert = false;
    if (scroll) {
      // wait for the layout change, then bring the card into view
      setTimeout(() => project.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }), 60);
    }
  }

  projects.forEach(p => {
    const { btn, detail } = getParts(p);
    if (detail) detail.inert = true;
    if (!btn) return;
    btn.addEventListener('click', () => {
      p.classList.contains('is-open') ? closeProject(p) : openProject(p);
    });
  });

  /* -------------------------------------------------------------------
     6. LINKS THAT OPEN A PROJECT  (<a href="#p08" data-open-project="p08">)
        Also works on page load with a URL like  …/index.html#p03
     ------------------------------------------------------------------- */
  function openById(id) {
    const project = document.getElementById(id);
    if (!project || !project.classList.contains('project')) return false;
    if (project.classList.contains('is-hidden')) applyFilter('all');
    openProject(project);
    return true;
  }
  $$('[data-open-project]').forEach(a => a.addEventListener('click', e => {
    if (openById(a.dataset.openProject)) e.preventDefault();
  }));
  if (location.hash && /^#p\d+$/.test(location.hash)) {
    window.addEventListener('load', () => openById(location.hash.slice(1)));
  }

  /* -------------------------------------------------------------------
     7. MEDIA VIEWER
        • Figures: any <img> inside .cs-figures → opens as a gallery
          (all figures in the same project, with ← → navigation)
        • Reports: any <a data-pdf href="…pdf"> → opens in an embedded viewer
          If the PDF can't be shown (some phones), the "Open" button opens it directly.
     ------------------------------------------------------------------- */
  const viewer   = $('#viewer');
  const vTitle   = $('.viewer-title', viewer);
  const vCounter = $('.viewer-counter', viewer);
  const vOpen    = $('.viewer-open', viewer);
  const vStage   = $('.viewer-stage', viewer);
  const vCaption = $('.viewer-caption', viewer);
  const vPrev    = $('.viewer-nav.prev', viewer);
  const vNext    = $('.viewer-nav.next', viewer);
  let gallery = [];
  let index = 0;
  let lastFocus = null;

  function clearStage() { $$('img, iframe', vStage).forEach(n => n.remove()); }

  function openViewer() {
    lastFocus = document.activeElement;
    if (typeof viewer.showModal === 'function') viewer.showModal();
    else viewer.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
  }
  function closeViewer() {
    clearStage();
    if (viewer.open && typeof viewer.close === 'function') viewer.close();
    else viewer.removeAttribute('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  function showFigure(i) {
    index = (i + gallery.length) % gallery.length;
    const item = gallery[index];
    clearStage();
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    vStage.prepend(img);
    vTitle.textContent = item.title;
    vCaption.textContent = item.caption;
    vOpen.href = item.src;
    const multi = gallery.length > 1;
    vCounter.textContent = multi ? (index + 1) + ' / ' + gallery.length : '';
    vPrev.hidden = vNext.hidden = !multi;
  }

  function showPdf(href, title) {
    gallery = [];
    clearStage();
    const frame = document.createElement('iframe');
    frame.src = href + '#view=FitH';
    frame.title = title;
    vStage.prepend(frame);
    vTitle.textContent = title;
    vCaption.textContent = '';
    vCounter.textContent = '';
    vOpen.href = href;
    vPrev.hidden = vNext.hidden = true;
  }

  // Figures (event delegation so it works for any figure you un-comment later)
  document.addEventListener('click', e => {
    const trigger = e.target.closest('.cs-fig button');
    if (!trigger) return;
    const container = trigger.closest('.cs-figures');
    const projectTitle = (trigger.closest('.project')?.querySelector('h3')?.textContent || '').trim();
    const figs = $$('.cs-fig', container);
    gallery = figs.map(f => {
      const img = $('img', f);
      return {
        src: img.currentSrc || img.src,
        alt: img.alt || '',
        caption: ($('figcaption', f)?.textContent || '').trim(),
        title: projectTitle
      };
    });
    openViewer();
    showFigure(figs.indexOf(trigger.closest('.cs-fig')));
  });

  // Reports (PDF)
  document.addEventListener('click', e => {
    const link = e.target.closest('a[data-pdf]');
    if (!link) return;
    // Small screens: let the phone's own PDF viewer handle it
    if (window.innerWidth < 680) return;
    e.preventDefault();
    openViewer();
    showPdf(link.getAttribute('href'), link.dataset.title || link.textContent.trim());
  });

  vPrev.addEventListener('click', () => showFigure(index - 1));
  vNext.addEventListener('click', () => showFigure(index + 1));
  $('.viewer-close', viewer).addEventListener('click', closeViewer);
  viewer.addEventListener('cancel', e => { e.preventDefault(); closeViewer(); });       // Esc key
  viewer.addEventListener('click', e => { if (e.target === viewer) closeViewer(); });     // click on backdrop
  viewer.addEventListener('keydown', e => {
    if (!gallery.length) return;
    if (e.key === 'ArrowLeft')  showFigure(index - 1);
    if (e.key === 'ArrowRight') showFigure(index + 1);
  });

  /* -------------------------------------------------------------------
     8. EXTRAS
     ------------------------------------------------------------------- */
  const yearEl = $('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
