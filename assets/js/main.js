/**
 * GRAVITRIC — Core Motion, Navigation, Scroll Choreography & Interactive Controls
 * Pure Vanilla ES6+ (Zero dependencies / works over HTTP & file://)
 */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsHoverPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     1. Scroll Progress Bar & Sticky Header State
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('scrollProgressBar');
  const siteHeader = document.getElementById('siteHeader');
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  const timelineEls = Array.from(document.querySelectorAll('[data-process-timeline]'));

  let ticking = false;

  function updateOnScroll() {
    const scrollTop = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (siteHeader) {
      if (scrollTop > 24) {
        siteHeader.classList.add('is-scrolled');
      } else {
        siteHeader.classList.remove('is-scrolled');
      }
    }

    if (!prefersReducedMotion) {
      // Subtle GPU parallax on hero artwork / orbital rings
      for (const el of parallaxEls) {
        const speed = parseFloat(el.dataset.parallax || '0.12');
        const rect = el.getBoundingClientRect();
        if (rect.bottom > -120 && rect.top < window.innerHeight + 120) {
          const offset = (rect.top - window.innerHeight * 0.35) * speed;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
      }
    }

    // Scroll-linked vertical gold process timeline
    for (const timeline of timelineEls) {
      const rect = timeline.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.62;
      const total = Math.max(1, rect.height);
      const raw = (viewMid - rect.top) / total;
      const clamped = Math.min(1, Math.max(0, raw));
      timeline.style.setProperty('--timeline-progress', clamped.toFixed(4));

      const steps = timeline.querySelectorAll('.process-step');
      steps.forEach((step) => {
        const sRect = step.getBoundingClientRect();
        if (sRect.top <= viewMid + 20) {
          step.classList.add('is-active');
        } else {
          step.classList.remove('is-active');
        }
      });
    }

    ticking = false;
  }

  function requestScrollTick() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener('scroll', requestScrollTick, { passive: true });
  window.addEventListener('resize', requestScrollTick, { passive: true });
  updateOnScroll();

  /* ------------------------------------------------------------------------
     2. Desktop Mega-Dropdown & Mobile Slide-Out Drawer
     ------------------------------------------------------------------------ */
  const dropdownItems = document.querySelectorAll('.nav-item[data-dropdown]');
  dropdownItems.forEach((item) => {
    const trigger = item.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
      const isOpen = item.classList.contains('is-open');
      dropdownItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.nav-dropdown-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
      e.stopPropagation();
    });
  });

  document.addEventListener('click', (e) => {
    dropdownItems.forEach((item) => {
      if (!item.contains(e.target)) {
        item.classList.remove('is-open');
        const trigger = item.querySelector('.nav-dropdown-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdownItems.forEach((item) => {
        item.classList.remove('is-open');
        const trigger = item.querySelector('.nav-dropdown-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });
      closeMobileDrawer();
    }
  });

  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function openMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (drawerClose) drawerClose.focus();
  }

  function closeMobileDrawer() {
    if (!mobileDrawer || !mobileDrawer.classList.contains('is-open')) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.focus();
    }
    document.body.style.overflow = '';
  }

  if (navToggle) navToggle.addEventListener('click', openMobileDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeMobileDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeMobileDrawer);

  /* ------------------------------------------------------------------------
     3. Global Sequential Scroll Reveal Engine + Safety Fallback
     ------------------------------------------------------------------------ */
  const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));
  const sequenceGroups = Array.from(document.querySelectorAll('[data-scroll-sequence]'));

  function revealAllImmediately() {
    revealNodes.forEach((el) => el.classList.add('is-revealed'));
    sequenceGroups.forEach((group) => {
      group.querySelectorAll('[data-seq-item]').forEach((item) => item.classList.add('is-revealed'));
    });
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealAllImmediately();
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    revealNodes.forEach((el) => revealObserver.observe(el));

    const sequenceObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const items = entry.target.querySelectorAll('[data-seq-item]');
          items.forEach((item, idx) => {
            item.style.setProperty('--seq-delay', `${Math.min(idx * 55, 330)}ms`);
            item.classList.add('is-revealed');
          });
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
    );

    sequenceGroups.forEach((group) => sequenceObserver.observe(group));

    // Safety fallback: ensure any element passed by rapid scrolling or near viewport bottom always reveals
    function revealVisibleFallback() {
      const vh = window.innerHeight || 800;
      revealNodes.forEach((el) => {
        if (!el.classList.contains('is-revealed')) {
          const rect = el.getBoundingClientRect();
          if (rect.top < vh + 40) {
            el.classList.add('is-revealed');
          }
        }
      });
      sequenceGroups.forEach((group) => {
        const rect = group.getBoundingClientRect();
        if (rect.top < vh + 40) {
          const items = group.querySelectorAll('[data-seq-item]');
          items.forEach((item, idx) => {
            if (!item.classList.contains('is-revealed')) {
              item.style.setProperty('--seq-delay', `${Math.min(idx * 55, 330)}ms`);
              item.classList.add('is-revealed');
            }
          });
        }
      });
    }

    window.addEventListener('scroll', revealVisibleFallback, { passive: true });
    window.setTimeout(revealVisibleFallback, 650);
  }

  /* ------------------------------------------------------------------------
     4. Pointer Spotlight & Subtle 3D Tilt (Desktop Fine Pointer Only)
     ------------------------------------------------------------------------ */
  if (supportsHoverPointer && !prefersReducedMotion) {
    const interactiveCards = document.querySelectorAll('.card, .btn-primary');
    interactiveCards.forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);

        if (el.hasAttribute('data-tilt-card')) {
          const px = (x / rect.width - 0.5) * 2;
          const py = (y / rect.height - 0.5) * 2;
          el.style.transform = `perspective(900px) rotateX(${(-py * 3).toFixed(2)}deg) rotateY(${(px * 3).toFixed(2)}deg) translateY(-3px)`;
        }
      });

      el.addEventListener('pointerleave', () => {
        if (el.hasAttribute('data-tilt-card')) {
          el.style.transform = '';
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Consultation Form Validation & Confirmation (contact.html)
     ------------------------------------------------------------------------ */
  const consultationForm = document.getElementById('consultationForm');
  const formConfirmation = document.getElementById('formConfirmation');

  if (consultationForm && formConfirmation) {
    const requiredFields = [
      { id: 'fullName', errId: 'errFullName', msg: 'Please enter your full name.' },
      { id: 'businessEmail', errId: 'errBusinessEmail', msg: 'Please enter a valid business email address.', type: 'email' },
      { id: 'serviceInterest', errId: 'errServiceInterest', msg: 'Please select a primary area of interest.' },
      { id: 'scopeSummary', errId: 'errScopeSummary', msg: 'Please share a brief overview of your goals or environment.' }
    ];

    function validateField(cfg) {
      const input = document.getElementById(cfg.id);
      const err = document.getElementById(cfg.errId);
      if (!input || !err) return true;
      const val = input.value.trim();
      let valid = val.length > 0;
      if (valid && cfg.type === 'email') {
        valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      }
      if (!valid) {
        input.setAttribute('aria-invalid', 'true');
        err.textContent = cfg.msg;
      } else {
        input.removeAttribute('aria-invalid');
        err.textContent = '';
      }
      return valid;
    }

    requiredFields.forEach((cfg) => {
      const input = document.getElementById(cfg.id);
      if (input) {
        input.addEventListener('blur', () => validateField(cfg));
        input.addEventListener('input', () => {
          if (input.getAttribute('aria-invalid') === 'true') validateField(cfg);
        });
      }
    });

    consultationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let allValid = true;
      requiredFields.forEach((cfg) => {
        if (!validateField(cfg)) allValid = false;
      });

      const authCheck = document.getElementById('authorisationCheck');
      const authErr = document.getElementById('errAuthorisationCheck');
      if (authCheck && authErr) {
        if (!authCheck.checked) {
          allValid = false;
          authErr.textContent = 'Please confirm this acknowledgement before submitting.';
        } else {
          authErr.textContent = '';
        }
      }

      if (!allValid) return;

      const selectedService = document.getElementById('serviceInterest')?.value || 'Cybersecurity Consultation';
      const contactName = document.getElementById('fullName')?.value.trim() || 'there';
      const confirmNameEl = document.getElementById('confirmClientName');
      const confirmServiceEl = document.getElementById('confirmServiceName');
      if (confirmNameEl) confirmNameEl.textContent = contactName;
      if (confirmServiceEl) confirmServiceEl.textContent = selectedService;

      consultationForm.hidden = true;
      formConfirmation.classList.add('is-visible');
      formConfirmation.setAttribute('tabindex', '-1');
      formConfirmation.focus();
    });

    const resetBtn = document.getElementById('resetConsultationForm');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        consultationForm.reset();
        consultationForm.hidden = false;
        formConfirmation.classList.remove('is-visible');
      });
    }
  }
})();
