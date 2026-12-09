/**
 * GRAVITRIC — Accessible FAQ Accordion Controller
 */
(function () {
  'use strict';

  const accordions = document.querySelectorAll('[data-accordion]');
  accordions.forEach((accordion) => {
    const items = Array.from(accordion.querySelectorAll('.accordion-item'));
    items.forEach((item) => {
      const trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        // Collapse siblings for clean single-focus reading
        items.forEach((sibling) => {
          sibling.classList.remove('is-open');
          const sibBtn = sibling.querySelector('.accordion-trigger');
          if (sibBtn) sibBtn.setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  });
})();
