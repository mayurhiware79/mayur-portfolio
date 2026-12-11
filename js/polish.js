/* ========================================================================
   Polish Enhancements
   ======================================================================== */

(function () {
  'use strict';

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    initReadingProgress();
    initBackToTop();
    initRecognitionNav();
  }

  /* Reading Progress Bar
     ======================================================================== */
  function initReadingProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progressBar);

    function updateProgress() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (scrollTop / scrollHeight) * 100;
      progressBar.style.width = progress + '%';
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* Back to Top Button
     ======================================================================== */
  function initBackToTop() {
    const button = document.createElement('button');
    button.className = 'back-to-top';
    button.setAttribute('aria-label', 'Back to top');
    button.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    `;
    document.body.appendChild(button);

    function toggleButton() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      if (scrollTop > 300) {
        button.classList.add('visible');
      } else {
        button.classList.remove('visible');
      }
    }

    button.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    window.addEventListener('scroll', toggleButton, { passive: true });
    toggleButton();
  }

  /* Recognition Strip Navigation
     ======================================================================== */
  function initRecognitionNav() {
    // Find the recognition strip container
    const stripContainer = document.querySelector('[data-honors-strip]');
    if (!stripContainer) return;

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Wrap the strip in a container for positioning
    const wrapper = document.createElement('div');
    wrapper.className = 'recognition-strip-container';
    stripContainer.parentNode.insertBefore(wrapper, stripContainer);
    wrapper.appendChild(stripContainer);

    // Create prev button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'recognition-nav prev';
    prevBtn.setAttribute('aria-label', 'Previous award');
    prevBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    `;

    // Create next button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'recognition-nav next';
    nextBtn.setAttribute('aria-label', 'Next award');
    nextBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="9 18 15 12 9 6"></polyline>
      </svg>
    `;

    wrapper.appendChild(prevBtn);
    wrapper.appendChild(nextBtn);

    // Get all cards
    const cards = stripContainer.querySelectorAll('[data-podium="true"]');
    if (cards.length === 0) return;

    // Calculate card width + gap
    function getScrollAmount() {
      const cardWidth = cards[0].offsetWidth;
      const computedStyle = window.getComputedStyle(stripContainer);
      const gap = parseFloat(computedStyle.gap) || 0;
      return cardWidth + gap;
    }

    // Scroll handlers
    prevBtn.addEventListener('click', function () {
      const scrollAmount = getScrollAmount();
      stripContainer.scrollBy({
        left: -scrollAmount,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });

    nextBtn.addEventListener('click', function () {
      const scrollAmount = getScrollAmount();
      stripContainer.scrollBy({
        left: scrollAmount,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });

    // Update button visibility based on scroll position
    function updateButtonVisibility() {
      const isAtStart = stripContainer.scrollLeft <= 10;
      const isAtEnd = stripContainer.scrollLeft + stripContainer.offsetWidth >= stripContainer.scrollWidth - 10;

      prevBtn.style.display = isAtStart ? 'none' : 'flex';
      nextBtn.style.display = isAtEnd ? 'none' : 'flex';
    }

    stripContainer.addEventListener('scroll', updateButtonVisibility, { passive: true });
    window.addEventListener('resize', updateButtonVisibility);
    updateButtonVisibility();

    // Hide on mobile (CSS handles this too, but good to be explicit)
    if (window.innerWidth < 768) {
      prevBtn.style.display = 'none';
      nextBtn.style.display = 'none';
    }
  }
})();
