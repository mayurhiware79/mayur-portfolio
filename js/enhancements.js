/* =========================================================================
   Portfolio Enhancements - Additional UI/UX Improvements
   ========================================================================= */

(function () {
  'use strict';

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    if (typeof gsap === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion) {
      initCardTiltEffect();
      initSmoothCursor();
      initProgressBar();
    }
  }

  /* -------------------------------------------------------------------------
     Card 3D Tilt Effect on Hover
     ------------------------------------------------------------------------- */
  function initCardTiltEffect() {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const cards = document.querySelectorAll('[data-card] a');
    
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;
        
        gsap.to(card, {
          rotationX: rotateX,
          rotationY: rotateY,
          transformPerspective: 1000,
          duration: 0.3,
          ease: 'power2.out'
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotationX: 0,
          rotationY: 0,
          duration: 0.5,
          ease: 'elastic.out(1, 0.5)'
        });
      });
    });
  }

  /* -------------------------------------------------------------------------
     Smooth Custom Cursor (Desktop Only)
     ------------------------------------------------------------------------- */
  function initSmoothCursor() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.innerHTML = '<div class="custom-cursor-dot"></div>';
    document.body.appendChild(cursor);

    const cursorDot = cursor.querySelector('.custom-cursor-dot');
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animate() {
      const dx = mouseX - cursorX;
      const dy = mouseY - cursorY;
      
      cursorX += dx * 0.15;
      cursorY += dy * 0.15;
      
      cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
      
      requestAnimationFrame(animate);
    }
    animate();

    // Expand cursor on hover over interactive elements
    const interactiveElements = 'a, button, [data-magnet], [data-card], .pill, [data-station]';
    
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveElements)) {
        cursor.classList.add('custom-cursor--hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveElements)) {
        cursor.classList.remove('custom-cursor--hover');
      }
    });

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
      .custom-cursor {
        position: fixed;
        top: 0;
        left: 0;
        width: 40px;
        height: 40px;
        pointer-events: none;
        z-index: 9999;
        mix-blend-mode: difference;
      }
      .custom-cursor-dot {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 8px;
        height: 8px;
        background: #fff;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .custom-cursor--hover .custom-cursor-dot {
        width: 40px;
        height: 40px;
        background: rgba(255, 255, 255, 0.2);
        border: 2px solid #fff;
      }
      @media (pointer: coarse) {
        .custom-cursor { display: none; }
      }
    `;
    document.head.appendChild(style);
  }

  /* -------------------------------------------------------------------------
     Page Reading Progress Bar
     ------------------------------------------------------------------------- */
  function initProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.innerHTML = '<div class="reading-progress-fill"></div>';
    document.body.appendChild(progressBar);

    const fill = progressBar.querySelector('.reading-progress-fill');

    function updateProgress() {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const progress = (scrolled / documentHeight) * 100;
      
      fill.style.transform = `scaleX(${Math.min(progress / 100, 1)})`;
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
      .reading-progress {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        z-index: 9998;
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(8px);
      }
      .reading-progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #5271ba, #6b8ed9, #8ed462);
        transform-origin: left;
        transform: scaleX(0);
        transition: transform 0.1s ease-out;
      }
      html.on-hero .reading-progress {
        opacity: 0;
      }
      @media (prefers-reduced-motion: reduce) {
        .reading-progress { display: none; }
      }
    `;
    document.head.appendChild(style);
  }

})();
