/* ============================================================
   SUBHASHIN MARVELS — PORTFOLIO JS
   Vanilla JS | No frameworks
   ============================================================ */

'use strict';

/* ── 1. CUSTOM CURSOR ──────────────────────────────────────── */
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let rafId;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // dot follows instantly
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // ring follows with easing
  function animateRing() {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    rafId = requestAnimationFrame(animateRing);
  }
  animateRing();

  // hover effect on interactive elements
  const hoverEls = document.querySelectorAll('a, button, .service-card, .portfolio-item, .testi-dot, .social-icon, .ba-container');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
})();


/* ── 2. NAVBAR SCROLL EFFECT ──────────────────────────────── */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMobile = document.getElementById('navMobile');

  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // hamburger toggle
  if (hamburger && navMobile) {
    hamburger.addEventListener('click', () => {
      navMobile.classList.toggle('open');
    });

    // close on link click
    navMobile.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navMobile.classList.remove('open'));
    });
  }

  // smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


/* ── 3. SCROLL REVEAL (INTERSECTION OBSERVER) ─────────────── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal-up');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // fire once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  els.forEach(el => observer.observe(el));
})();


/* ── 4. ANIMATED COUNTERS ─────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.result-num[data-target]');
  if (!counters.length) return;

  let fired = false;

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const val = Math.round(easeOut(progress) * target);
      el.textContent = val + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const section = document.getElementById('results');
  if (!section) return;

  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !fired) {
      fired = true;
      counters.forEach(el => animateCounter(el));
      obs.disconnect();
    }
  }, { threshold: 0.3 });

  obs.observe(section);
})();


/* ── 5. BEFORE / AFTER SLIDER ─────────────────────────────── */
(function initBeforeAfter() {
  const container = document.getElementById('baContainer');
  const after     = document.getElementById('baAfter');
  const handle    = document.getElementById('baHandle');
  if (!container || !after || !handle) return;

  let isDragging = false;
  let currentPct = 50;

  function setPosition(pct) {
    pct = Math.max(5, Math.min(95, pct));
    currentPct = pct;
    after.style.width  = pct + '%';
    handle.style.left  = pct + '%';
  }

  function getPercent(clientX) {
    const rect = container.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  }

  // mouse
  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    setPosition(getPercent(e.clientX));
  });
  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    setPosition(getPercent(e.clientX));
  });
  document.addEventListener('mouseup', () => { isDragging = false; });

  // touch
  container.addEventListener('touchstart', (e) => {
    isDragging = true;
    setPosition(getPercent(e.touches[0].clientX));
  }, { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    setPosition(getPercent(e.touches[0].clientX));
  }, { passive: true });
  document.addEventListener('touchend', () => { isDragging = false; });

  // init
  setPosition(50);
})();


/* ── 6. PORTFOLIO MODAL ────────────────────────────────────── */
(function initModal() {
  const overlay = document.getElementById('modalOverlay');
  const iframe  = document.getElementById('modalIframe');
  const closeBtn = document.getElementById('modalClose');
  if (!overlay || !iframe || !closeBtn) return;

  const items = document.querySelectorAll('.portfolio-item');

  function openModal(embedUrl) {
    iframe.src = embedUrl + '?autoplay=1&rel=0';
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('open');
    iframe.src = '';
    document.body.style.overflow = '';
  }

  items.forEach(item => {
    item.addEventListener('click', () => {
      const embed = item.dataset.embed;
      if (embed) openModal(embed);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
})();


/* ── 7. TESTIMONIAL AUTO SLIDER ────────────────────────────── */
(function initTestimonials() {
  const track = document.getElementById('testiTrack');
  const dots  = document.querySelectorAll('.testi-dot');
  if (!track || !dots.length) return;

  const cards = track.querySelectorAll('.testi-card');
  let current = 0;
  let autoTimer;
  const total = cards.length;

  function goTo(idx) {
    current = (idx + total) % total;
    // each card is 100% wide (no gap offset needed since we overflow-hidden)
    track.style.transform = `translateX(calc(-${current * 100}% - ${current * 24}px))`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 4000);
  }
  function stopAuto() {
    clearInterval(autoTimer);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      stopAuto();
      goTo(parseInt(dot.dataset.idx, 10));
      startAuto();
    });
  });

  // swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      stopAuto();
      goTo(diff > 0 ? current + 1 : current - 1);
      startAuto();
    }
  });

  goTo(0);
  startAuto();
})();


/* ── 8. HERO SECTION ENTER ANIMATION ──────────────────────── */
(function initHeroEntrance() {
  // Trigger hero reveal-up elements immediately (don't wait for scroll)
  const heroEls = document.querySelectorAll('.hero .reveal-up');
  // Small delay so CSS transition fires after paint
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      heroEls.forEach(el => el.classList.add('visible'));
    });
  });
})();


/* ── 9. PARALLAX ORBS (subtle, on mouse) ──────────────────── */
(function initParallax() {
  const orbs = document.querySelectorAll('.orb');
  if (!orbs.length) return;

  let ticking = false;

  document.addEventListener('mousemove', (e) => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const cx = (e.clientX / window.innerWidth  - 0.5) * 2;
      const cy = (e.clientY / window.innerHeight - 0.5) * 2;

      orbs[0] && (orbs[0].style.transform = `translate(${cx * -18}px, ${cy * -18}px) scale(1)`);
      orbs[1] && (orbs[1].style.transform = `translate(${cx *  12}px, ${cy *  12}px) scale(1)`);
      orbs[2] && (orbs[2].style.transform = `translate(${cx *  20}px, ${cy *  10}px) scale(1)`);
      ticking = false;
    });
  });
})();


/* ── 10. PAGE LOAD FADE-IN ─────────────────────────────────── */
(function initPageLoad() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });
  // Fallback in case load fires late
  setTimeout(() => { document.body.style.opacity = '1'; }, 600);
})();
