/* =========================================================================
   Mayur Hiware - Portfolio Main Script
   GSAP + ScrollTrigger Powered Smooth Animations & Interactions
   ========================================================================= */

(function () {
  'use strict';

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    // Check if GSAP is available
    initHeroTheme();
    initCopyEmail();

    if (typeof gsap === 'undefined') {
      console.warn('GSAP not loaded. Running fallback initialization.');
      fallbackReveal();
      return;
    }

    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    initHeaderDock();
    initMobileMenu();
    initHeroAnimation(prefersReducedMotion);
    initIntroAndStats(prefersReducedMotion);
    initMagneticButtons();
    initMethodRoad(prefersReducedMotion);
    initWorkReel(prefersReducedMotion);
    initInsideTheBuild(prefersReducedMotion);
    initHonorsStrip(prefersReducedMotion);
    initLedgerAndAbout(prefersReducedMotion);
    initContactSection();
    initGeneralReveals(prefersReducedMotion);
  }

  /* -------------------------------------------------------------------------
     1. Header Dock & Dynamic Theme Color
     ------------------------------------------------------------------------- */
  function initHeaderDock() {
    const header = document.querySelector('header');
    if (!header) return;

    // Animate nav items in
    gsap.to('[data-nav-in]', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.05,
      delay: 0.2
    });

    // Function to update dock colors
    window.setDockColor = function (bg, fg) {
      const root = document.documentElement.style;
      if (bg) {
        root.setProperty('--dock-bg', bg);
        root.setProperty('--dock-fg', fg || '#2c2e2a');
      } else {
        root.removeProperty('--dock-bg');
        root.removeProperty('--dock-fg');
      }
    };

    // Update active nav link based on scroll position
    const navLinks = document.querySelectorAll('header nav a[href^="#"]');
    const sections = Array.from(navLinks).map(link => {
      const id = link.getAttribute('href').slice(1);
      return document.getElementById(id);
    }).filter(Boolean);

    function updateActiveNav() {
      const scrollY = window.scrollY + 120;
      let currentSection = null;

      sections.forEach(sec => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          currentSection = sec;
        }
      });

      navLinks.forEach(link => {
        const id = link.getAttribute('href').slice(1);
        if (currentSection && currentSection.id === id) {
          link.classList.remove('opacity-60');
          link.classList.add('opacity-100');
        } else {
          link.classList.remove('opacity-100');
          link.classList.add('opacity-60');
        }
      });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    // Toggle dark/light dock on dark sections
    if (typeof ScrollTrigger !== 'undefined') {
      document.querySelectorAll('[data-dock-night]').forEach(sec => {
        ScrollTrigger.create({
          trigger: sec,
          // clamp() keeps the trigger reachable when the section is near the
          // end of the page (the contact section can't scroll to 70px).
          start: 'clamp(top 70px)',
          end: 'bottom 70px',
          onToggle: self => {
            if (self.isActive) {
              window.setDockColor('#1e201b', '#f5f1e4');
            } else {
              window.setDockColor(null);
            }
          }
        });
      });
    }

    // Smooth scroll for in-page anchors
    document.addEventListener('click', e => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        history.pushState(null, '', href);
      }
    });
  }

  /* -------------------------------------------------------------------------
     2. Mobile Menu Drawer
     ------------------------------------------------------------------------- */
  function initMobileMenu() {
    const openBtn = document.querySelector('header button[aria-controls="site-menu"]');
    if (!openBtn) return;

    let menu = document.getElementById('site-menu');
    if (!menu) {
      // Create mobile drawer if not already rendered
      menu = document.createElement('div');
      menu.id = 'site-menu';
      menu.setAttribute('role', 'dialog');
      menu.setAttribute('aria-modal', 'true');
      menu.setAttribute('aria-label', 'Menu');
      menu.className = 'fixed inset-0 z-50 flex flex-col overflow-y-auto bg-night text-cream hidden';
      menu.innerHTML = `
        <div class="wrap flex h-16 items-center justify-between">
          <span class="text-[15px] font-medium uppercase tracking-[0.14em]">Mayur&nbsp;Hiware</span>
          <button type="button" aria-label="Close menu" id="close-site-menu" class="flex h-11 w-11 items-center justify-center rounded-full bg-sky text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <nav aria-label="Menu" class="wrap flex grow flex-col justify-center py-12">
          <ol role="list">
            <li class="border-b border-night-soft"><a href="#work" class="group flex items-baseline gap-5 py-4"><span class="t-micro tnum text-fog">01</span><span class="t-heading font-medium tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-2">Work</span><span class="t-sm ml-auto text-fog">6 projects</span></a></li>
            <li class="border-b border-night-soft"><a href="#method" class="group flex items-baseline gap-5 py-4"><span class="t-micro tnum text-fog">02</span><span class="t-heading font-medium tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-2">Method</span><span class="t-sm ml-auto text-fog">How I build</span></a></li>
            <li class="border-b border-night-soft"><a href="#skills" class="group flex items-baseline gap-5 py-4"><span class="t-micro tnum text-fog">03</span><span class="t-heading font-medium tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-2">Skills</span><span class="t-sm ml-auto text-fog">The toolbox</span></a></li>
            <li class="border-b border-night-soft"><a href="#honors" class="group flex items-baseline gap-5 py-4"><span class="t-micro tnum text-fog">04</span><span class="t-heading font-medium tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-2">Recognition</span><span class="t-sm ml-auto text-fog">6 competition podiums</span></a></li>
            <li class="border-b border-night-soft"><a href="#about" class="group flex items-baseline gap-5 py-4"><span class="t-micro tnum text-fog">05</span><span class="t-heading font-medium tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-2">About</span><span class="t-sm ml-auto text-fog">Who I am</span></a></li>
            <li class="border-b border-night-soft last:border-0"><a href="#contact" class="group flex items-baseline gap-5 py-4"><span class="t-micro tnum text-fog">06</span><span class="t-heading font-medium tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-2">Contact</span><span class="t-sm ml-auto text-fog">Email & socials</span></a></li>
          </ol>
        </nav>
        <div class="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pb-10">
          <a href="mailto:mayurhiware01@gmail.com" class="pill bg-white text-ink">mayurhiware01@gmail.com <span class="h-2 w-2 rounded-full bg-sky"></span></a>
          <p class="t-micro text-fog">
            <a href="https://github.com/mayurhiware79" target="_blank" rel="noopener noreferrer" class="u-link">GitHub</a> &middot;
            <a href="https://www.linkedin.com/in/mayur-hiware/" target="_blank" rel="noopener noreferrer" class="u-link">LinkedIn</a> &middot;
            <a href="https://www.instagram.com/mayurhiware79/" target="_blank" rel="noopener noreferrer" class="u-link">Instagram</a>
          </p>
        </div>
      `;
      document.body.appendChild(menu);
    }

    function openMenu() {
      menu.classList.remove('hidden');
      document.documentElement.style.overflow = 'hidden';
      openBtn.setAttribute('aria-expanded', 'true');
      gsap.fromTo(menu.querySelectorAll('li, .pill, p.t-micro'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: 'power3.out' }
      );
    }

    function closeMenu() {
      menu.classList.add('hidden');
      document.documentElement.style.overflow = '';
      openBtn.setAttribute('aria-expanded', 'false');
    }

    openBtn.addEventListener('click', openMenu);

    menu.addEventListener('click', e => {
      if (e.target.closest('#close-site-menu') || e.target.closest('a[href^="#"]')) {
        closeMenu();
      }
    });

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
        closeMenu();
      }
    });
  }

  /* -------------------------------------------------------------------------
     3. Hero Animations & Deck
     ------------------------------------------------------------------------- */
  function initHeroAnimation(reducedMotion) {
    const heroName = document.querySelector('[data-hero-name-line]');
    if (!heroName) return;

    if (!reducedMotion) {
      // Split characters for "MAYUR HIWARE"
      const text = heroName.textContent;
      heroName.innerHTML = '';
      const chars = text.split('').map(ch => {
        const span = document.createElement('span');
        span.style.display = 'inline-block';
        span.style.whiteSpace = 'pre';
        span.textContent = ch;
        heroName.appendChild(span);
        return span;
      });

      gsap.from(chars, {
        yPercent: 120,
        opacity: 0,
        rotationX: -90,
        duration: 1.1,
        ease: 'power4.out',
        stagger: {
          each: 0.03,
          from: 'center'
        },
        delay: 0.1
      });
    }

    // Hero fade in subtitle & tags with enhanced timing
    gsap.to('[data-hero-fade]', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out',
      delay: 0.4
    });

    // Parallax hero scale down on scroll with better easing
    if (typeof ScrollTrigger !== 'undefined' && !reducedMotion) {
      const sheet = document.querySelector('.sheet');
      if (sheet) {
        gsap.fromTo('[data-hero-stage]',
          { scale: 1, opacity: 1 },
          {
            scale: 0.96,
            opacity: 0.15,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: sheet,
              start: 'top bottom',
              end: 'top 50%',
              scrub: 1.5
            }
          }
        );
      }

      // Fade out scroll indicator
      const scrollIndicator = document.querySelector('.hero-scroll-indicator');
      if (scrollIndicator) {
        gsap.to(scrollIndicator, {
          opacity: 0,
          y: 20,
          scrollTrigger: {
            trigger: sheet,
            start: 'top bottom',
            end: 'top 80%',
            scrub: 1
          }
        });
      }
    }
  }

  /* -------------------------------------------------------------------------
     4. Introduction & Stats Tally Counters
     ------------------------------------------------------------------------- */
  function initIntroAndStats(reducedMotion) {
    const tally = document.querySelector('[data-tally]');
    if (!tally) return;

    // Reveal SVG rings and labels
    if (typeof ScrollTrigger !== 'undefined' && !reducedMotion) {
      ScrollTrigger.create({
        trigger: tally,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to('[data-ring]', { opacity: 1, duration: 0.6 });
          gsap.fromTo('[data-stat-label]',
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.15 }
          );

          // Counter numbers
          document.querySelectorAll('[data-count]').forEach(el => {
            const targetVal = parseInt(el.getAttribute('data-count'), 10);
            const obj = { val: 0 };
            gsap.to(obj, {
              val: targetVal,
              duration: 1.6,
              ease: 'power2.out',
              onUpdate: () => {
                const num = Math.round(obj.val);
                el.textContent = num < 10 ? '0' + num : num;
              }
            });
          });
        }
      });

      // Background drifting SVGs
      document.querySelectorAll('[data-drift]').forEach(el => {
        const speed = parseFloat(el.getAttribute('data-drift')) || 1;
        gsap.fromTo(el,
          { y: 50 * speed },
          {
            y: -50 * speed,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1
            }
          }
        );
      });
    } else {
      document.querySelectorAll('[data-ring]').forEach(r => r.style.opacity = '1');
      document.querySelectorAll('[data-stat-label]').forEach(l => l.style.opacity = '1');
    }
  }

  /* -------------------------------------------------------------------------
     5. Magnetic Button Effect
     ------------------------------------------------------------------------- */
  function initMagneticButtons() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    document.querySelectorAll('[data-magnet]').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - (rect.left + rect.width / 2)) * 0.35;
        const y = (e.clientY - (rect.top + rect.height / 2)) * 0.45;
        gsap.to(btn, { x, y, duration: 0.3, ease: 'power2.out' });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      });
    });
  }

  /* -------------------------------------------------------------------------
     6. Method / Pipeline Road SVG Animation
     ------------------------------------------------------------------------- */
  function initMethodRoad(reducedMotion) {
    const methodSec = document.getElementById('method');
    if (!methodSec) return;

    const road = methodSec.querySelector('[data-road]');
    const stations = methodSec.querySelectorAll('[data-station]');
    const chips = methodSec.querySelectorAll('[data-agent-chip]');
    const shipLink = methodSec.querySelector('[data-ship-link]');

    if (reducedMotion || typeof ScrollTrigger === 'undefined') {
      stations.forEach(st => { st.style.opacity = '1'; st.style.transform = 'none'; });
      chips.forEach(c => { c.style.opacity = '1'; });
      if (shipLink) shipLink.style.opacity = '1';
      return;
    }

    // Stations initial state
    gsap.set(stations, { scale: 0.8, opacity: 0.3 });
    gsap.set(chips, { scale: 0.8, opacity: 0 });
    if (shipLink) gsap.set(shipLink, { scale: 0.9, opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: methodSec,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1
      }
    });

    // Animate road drawSVG if available or strokeDashoffset
    if (road) {
      const len = road.getTotalLength ? road.getTotalLength() : 1200;
      road.style.strokeDasharray = len;
      road.style.strokeDashoffset = len;
      tl.to(road, { strokeDashoffset: 0, duration: 1, ease: 'none' }, 0);
    }

    // Step-by-step station activation
    [0.1, 0.3, 0.5, 0.7, 0.9].forEach((pos, idx) => {
      if (stations[idx]) {
        tl.to(stations[idx], {
          scale: 1,
          opacity: 1,
          duration: 0.1,
          ease: 'power2.out'
        }, pos);
      }
    });

    // Reveal agent chips and ship link
    tl.to(chips, { scale: 1, opacity: 1, duration: 0.15, stagger: 0.03 }, 0.6);
    if (shipLink) {
      tl.to(shipLink, { scale: 1, opacity: 1, duration: 0.15 }, 0.85);
    }
  }

  /* -------------------------------------------------------------------------
     7. Work Reel Horizontal Scroll Showcase
     ------------------------------------------------------------------------- */
  function initWorkReel(reducedMotion) {
    const workSec = document.getElementById('work');
    if (!workSec) return;

    const reel = workSec.querySelector('[data-reel]');
    const cards = workSec.querySelectorAll('[data-card]');
    const letterRows = workSec.querySelectorAll('[data-letter-row]');
    if (!reel || !cards.length) return;

    // Colors of projects for dynamic backdrop adaptation
    const projectColors = [
      '#FF007F', '#23AEFE', '#183B66', '#D91920', '#2c2e2a',
      '#2c2e2a', '#2c2e2a', '#FF5400', '#3B7FC4', '#7FBF00',
      '#6B7684', '#22C55E', '#FF5400', '#7B8794', '#8ED462'
    ];

    if (reducedMotion || typeof ScrollTrigger === 'undefined') {
      return;
    }

    let activeCardIndex = -1;

    function onCardCentered(idx) {
      if (idx === activeCardIndex || idx < 0 || idx >= projectColors.length) return;
      activeCardIndex = idx;
      const color = projectColors[idx] || '#FF007F';

      // Animate letter row colors
      gsap.to(letterRows, {
        color: color,
        duration: 0.45,
        ease: 'power2.out'
      });
    }

    // Horizontal scroll timeline
    const totalDist = reel.scrollWidth - window.innerWidth * 0.7;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: workSec,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.2,
        invalidateOnRefresh: true,
        onUpdate: () => {
          // Detect which card is closest to center
          const centerX = window.innerWidth / 2;
          let closestIdx = 0;
          let minDiff = Infinity;

          cards.forEach((card, i) => {
            const rect = card.getBoundingClientRect();
            const cardCenter = rect.left + rect.width / 2;
            const diff = Math.abs(cardCenter - centerX);
            if (diff < minDiff) {
              minDiff = diff;
              closestIdx = i;
            }
          });

          onCardCentered(closestIdx);
        }
      }
    });

    // Move reel horizontally
    tl.fromTo(reel,
      { x: () => window.innerWidth * 0.4 },
      { x: () => -(totalDist + window.innerWidth * 0.1), ease: 'none', duration: 1 }
    );

    // Subtle drift on letter rows
    letterRows.forEach((row, rIdx) => {
      tl.fromTo(row,
        { xPercent: rIdx % 2 === 0 ? -10 : -2 },
        { xPercent: rIdx % 2 === 0 ? -2 : -10, ease: 'none', duration: 1 },
        0
      );
    });

    onCardCentered(0);
  }

  /* -------------------------------------------------------------------------
     8. Inside the Build (Club Anva Case Study Chapters)
     ------------------------------------------------------------------------- */
  function initInsideTheBuild(reducedMotion) {
    const scene = document.getElementById('inside-the-build');
    if (!scene) return;

    const panels = scene.querySelectorAll('[data-build-panel]');
    const progressSpans = scene.querySelectorAll('.BuildScene-module__mf21Ga__progress span, [data-build-chapter] .BuildScene-module__mf21Ga__progress span');
    const counterSpan = scene.querySelector('.BuildScene-module__mf21Ga__counter span:first-child');
    if (!panels.length) return;

    const chapterTitles = [
      'The product', 'The interface', 'Access', 'Connected data',
      'On mobile', 'The craft', 'Explore the build'
    ];

    function setChapter(chap) {
      scene.setAttribute('data-build-chapter', String(chap));

      panels.forEach((p, idx) => {
        if (idx === chap) {
          p.style.opacity = '1';
          p.style.pointerEvents = 'auto';
          p.style.transform = 'translateY(0)';
        } else {
          p.style.opacity = '0';
          p.style.pointerEvents = 'none';
          p.style.transform = 'translateY(10px)';
        }
      });

      // Update progress indicators
      const allSpans = scene.querySelectorAll('[data-complete]');
      allSpans.forEach((sp, idx) => {
        sp.setAttribute('data-complete', idx <= chap ? 'true' : 'false');
      });

      // Update counter
      if (counterSpan) {
        counterSpan.innerHTML = `0${chap + 1} <span style="color:#7d8574">/ 07</span>`;
      }
    }

    if (typeof ScrollTrigger !== 'undefined' && !reducedMotion) {
      ScrollTrigger.create({
        trigger: scene,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: self => {
          const chap = Math.min(6, Math.floor(self.progress * 7));
          setChapter(chap);
        }
      });
    }

    // Default to chapter 0
    setChapter(0);
  }

  /* -------------------------------------------------------------------------
     9. Honors / Podiums Section - Simple Grid Animation (No Stacking)
     ------------------------------------------------------------------------- */
  function initHonorsStrip(reducedMotion) {
    const honorsSec = document.getElementById('honors');
    if (!honorsSec) return;

    const podiums = honorsSec.querySelectorAll('[data-podium]');
    if (!podiums.length) return;

    if (typeof ScrollTrigger !== 'undefined' && !reducedMotion) {
      // Simple fade-in animation on scroll
      ScrollTrigger.create({
        trigger: honorsSec,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          // Simple fade-in with stagger
          gsap.to(podiums, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out'
          });

          // Animate stars and stamps
          gsap.to('[data-star], [data-stamp]', {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            delay: 0.3
          });
        }
      });

      // Simple hover parallax effect
      podiums.forEach((podium) => {
        podium.addEventListener('mouseenter', () => {
          gsap.to(podium, {
            y: -6,
            duration: 0.3,
            ease: 'power2.out'
          });
        });

        podium.addEventListener('mouseleave', () => {
          gsap.to(podium, {
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
          });
        });
      });
    } else {
      // Fallback for reduced motion or no GSAP
      podiums.forEach(p => {
        p.style.opacity = '1';
      });
    }
  }

  /* -------------------------------------------------------------------------
     10. About & Ledger Section
     ------------------------------------------------------------------------- */
  function initLedgerAndAbout(reducedMotion) {
    const aboutSec = document.getElementById('about');
    if (!aboutSec) return;

    const ledgers = aboutSec.querySelectorAll('[data-ledger-in]');
    if (!ledgers.length) return;

    if (typeof ScrollTrigger !== 'undefined' && !reducedMotion) {
      ScrollTrigger.create({
        trigger: aboutSec,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          gsap.to(ledgers, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out'
          });
        }
      });
    } else {
      ledgers.forEach(l => { l.style.opacity = '1'; l.style.transform = 'none'; });
    }
  }

  /* -------------------------------------------------------------------------
     11. Contact Section & Copy Email Feature
     ------------------------------------------------------------------------- */
  function initContactSection() {
    const contactSec = document.getElementById('contact');
    if (!contactSec) return;

    // Contact reveals - faster animation
    // DISABLED: Removed scroll animations for "What I take on" section - only hover effects remain
    /*
    gsap.to('[data-offer-line]', {
      opacity: 1,
      y: 0,
      duration: 0.4,
      stagger: 0.05,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: contactSec,
        start: 'top 85%',
        once: true
      }
    });

    gsap.to('[data-offer-cta]', {
      opacity: 1,
      scale: 1,
      duration: 0.4,
      ease: 'back.out(1.3)',
      scrollTrigger: {
        trigger: contactSec,
        start: 'top 80%',
        once: true
      }
    });
    */
  }

  /* -------------------------------------------------------------------------
     12. General Scroll Reveals ([data-pop], [data-fade], [data-split])
     ------------------------------------------------------------------------- */
  function initGeneralReveals(reducedMotion) {
    if (reducedMotion || typeof ScrollTrigger === 'undefined') {
      fallbackReveal();
      return;
    }

    // data-pop elements
    document.querySelectorAll('[data-pop]').forEach(el => {
      const order = parseFloat(el.getAttribute('data-pop-order')) || 0;
      gsap.to(el, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        ease: 'power3.out',
        delay: order * 0.08,
        scrollTrigger: {
          trigger: el,
          start: 'clamp(top 88%)',
          once: true
        }
      });
    });

    // data-fade elements
    document.querySelectorAll('[data-fade]').forEach(el => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'clamp(top 90%)',
          once: true
        }
      });
    });

    // data-split headings
    document.querySelectorAll('[data-split]').forEach(el => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'clamp(top 86%)',
          once: true
        }
      });
    });
  }


  /* -------------------------------------------------------------------------
     Hero theme: header + social sidebar are white over the blue hero and
     switch to the normal dark/dock colours once the content sheet scrolls up.
     Plain scroll check so it works even without GSAP.
     ------------------------------------------------------------------------- */
  function initHeroTheme() {
    const root = document.documentElement;
    const sheet = document.querySelector('.sheet');
    if (!sheet) { root.classList.remove('on-hero'); return; }

    let ticking = false;
    function update() {
      ticking = false;
      const overHero = sheet.getBoundingClientRect().top > 70;
      root.classList.toggle('on-hero', overHero);
    }
    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* -------------------------------------------------------------------------
     Copy-email button in the contact section
     ------------------------------------------------------------------------- */
  function initCopyEmail() {
    const EMAIL = 'mayurhiware01@gmail.com';
    const btn = document.querySelector('button[aria-label="Copy email address"]');
    if (!btn) return;
    const status = btn.parentElement && btn.parentElement.querySelector('[aria-live]');

    function say(msg) {
      if (!status) return;
      status.textContent = msg;
      clearTimeout(say.t);
      say.t = setTimeout(() => { status.textContent = ''; }, 2500);
    }

    function legacyCopy() {
      const ta = document.createElement('textarea');
      ta.value = EMAIL;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }

    btn.addEventListener('click', () => {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(EMAIL).then(
          () => say('Copied \u2713'),
          () => say(legacyCopy() ? 'Copied \u2713' : 'Press Ctrl/Cmd+C to copy')
        );
      } else {
        say(legacyCopy() ? 'Copied \u2713' : 'Press Ctrl/Cmd+C to copy');
      }
    });
  }

  function fallbackReveal() {
    const selectors = [
      '[data-pop]', '[data-fade]', '[data-split]', '[data-hero-fade]',
      '[data-nav-in]', '[data-podium]', '[data-ring]', '[data-stat-label]',
      '[data-offer-line]', '[data-offer-cta]', '[data-ledger-in]', '[data-station]'
    ];
    document.querySelectorAll(selectors.join(',')).forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

})();
