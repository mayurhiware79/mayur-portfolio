/* =========================================================================
   Adhivishnu M - Case Study Page Script
   Smooth Animations & Motion for Project Detail Pages
   ========================================================================= */

(function () {
  'use strict';

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    if (typeof gsap === 'undefined') {
      fallback();
      return;
    }

    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Header masthead entrance animations
    gsap.to('[data-mast-fade]', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      delay: 0.1
    });

    gsap.to('[data-mast-pop]', {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      stagger: 0.08,
      ease: 'back.out(1.5)',
      delay: 0.3
    });

    // Ghost watermark text scroll parallax
    const ghost = document.querySelector('[data-ghost]');
    if (ghost && typeof ScrollTrigger !== 'undefined' && !reduced) {
      gsap.fromTo(ghost, 
        { x: '0%' },
        {
          x: '-10%',
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2
          }
        }
      );
    }

    // Scroll reveals
    if (typeof ScrollTrigger !== 'undefined' && !reduced) {
      // Lift reveal for main screenshot image
      document.querySelectorAll('[data-reveal="lift"]').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, y: 40, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true
            }
          }
        );
      });

      // Standard reveals
      document.querySelectorAll('[data-reveal="true"], [data-reveal]:not([data-reveal="lift"])').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true
            }
          }
        );
      });
    } else {
      fallback();
    }
  }

  function fallback() {
    document.querySelectorAll('[data-mast-fade], [data-mast-pop], [data-reveal]').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }
})();
