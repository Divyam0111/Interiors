/**
 * Lumière Interiors — main.js
 * Handles: Loader, Lenis smooth scroll, GSAP animations,
 * Navbar, Cursor, Horizontal scroll, Testimonial slider,
 * Before/After slider, Project filtering, Lightbox, Form
 */

/* ── Wait for GSAP + Lenis to be available ── */
window.addEventListener('load', () => {

  /* ──────────────────────────────────────────
     1. LOADER
  ────────────────────────────────────────── */
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    initAnimations();
  }, 1800);
  document.body.style.overflow = 'hidden';

  /* ──────────────────────────────────────────
     2. LENIS SMOOTH SCROLL
  ────────────────────────────────────────── */
  let lenis;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      mouseMultiplier: 0.9,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Connect GSAP ScrollTrigger to Lenis
    if (typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
    }
  }

  /* ──────────────────────────────────────────
     3. CUSTOM CURSOR
  ────────────────────────────────────────── */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  /* ──────────────────────────────────────────
     4. NAVBAR SCROLL
  ────────────────────────────────────────── */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ──────────────────────────────────────────
     5. MAIN ANIMATIONS INIT (after loader)
  ────────────────────────────────────────── */
  function initAnimations() {

    /* ── 1. HERO: staggered entrance ── */
    const heroItems = document.querySelectorAll('.hero .reveal-up');
    heroItems.forEach((el, i) => {
      gsap
        ? gsap.fromTo(el,
            { opacity: 0, y: 48 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: i * 0.18 + 0.2 })
        : (() => {
          el.style.transition = `opacity 0.9s ease ${i*0.15+0.1}s, transform 0.9s ease ${i*0.15+0.1}s`;
          el.classList.add('visible');
        })();
    });

    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      /* ── Fallback: IntersectionObserver reveals ── */
      const revealEls = document.querySelectorAll('.reveal-up:not(.hero .reveal-up), .reveal-left, .reveal-right');
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
      revealEls.forEach(el => obs.observe(el));
      return;
    }

    /* ════════════════════════════════════════════
       GSAP + ScrollTrigger animation suite
    ════════════════════════════════════════════ */
    gsap.registerPlugin(ScrollTrigger);

    /* ── 2. HERO VIDEO: parallax zoom on scroll ── */
    const heroVideo = document.getElementById('heroVideo');
    if (heroVideo) {
      gsap.to(heroVideo, {
        scale: 1.14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }

    /* ── 3. HERO SCROLL HINT: fade out as user scrolls ── */
    gsap.to('.hero-scroll-hint', {
      opacity: 0, y: 12,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: '15% top', scrub: true }
    });

    /* ── 4. MARQUEE: subtle scale on entry ── */
    gsap.fromTo('.marquee-wrapper',
      { opacity: 0 },
      { opacity: 1, duration: 0.6,
        scrollTrigger: { trigger: '.marquee-wrapper', start: 'top 95%', toggleActions: 'play none none none' }
      });

    /* ── 5. SECTION EYEBROWS & TITLES: staggered reveal ── */
    gsap.utils.toArray('.section-header').forEach(header => {
      const eyebrow = header.querySelector('.section-eyebrow');
      const title   = header.querySelector('.section-title');
      const tl = gsap.timeline({
        scrollTrigger: { trigger: header, start: 'top 80%', toggleActions: 'play none none none' }
      });
      if (eyebrow) tl.fromTo(eyebrow, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' });
      if (title)   tl.fromTo(title,   { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.3');
    });

    /* ── 6. PROJECT CARDS: cascading stagger ── */
    gsap.utils.toArray('.project-card').forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 60, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out', delay: (i % 3) * 0.12,
          scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' }
        });
    });

    /* ── 7. ABOUT IMAGE: slide in with depth ── */
    gsap.fromTo('.about-image-wrap',
      { opacity: 0, x: -70, rotate: -2 },
      { opacity: 1, x: 0, rotate: 0, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.about', start: 'top 75%', toggleActions: 'play none none none' }
      });
    gsap.fromTo('.about-badge',
      { opacity: 0, scale: 0.6 },
      { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.6)', delay: 0.5,
        scrollTrigger: { trigger: '.about', start: 'top 75%', toggleActions: 'play none none none' }
      });
    gsap.fromTo('.about-content',
      { opacity: 0, x: 60 },
      { opacity: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.about', start: 'top 75%', toggleActions: 'play none none none' }
      });

    /* ── 8. STATS COUNT-UP ── */
    document.querySelectorAll('.stat-num').forEach(el => {
      const text = el.textContent;
      const num  = parseFloat(text.replace(/[^0-9.]/g, ''));
      const suffix = text.replace(/[0-9.]/g, '');
      el.textContent = '0' + suffix;
      ScrollTrigger.create({
        trigger: el, start: 'top 80%',
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: num, duration: 2, ease: 'power2.out',
            onUpdate() { el.textContent = Math.round(this.targets()[0].val) + suffix; }
          });
        },
        once: true
      });
    });

    /* ── 9. SERVICE CARDS: staggered 3-D lift ── */
    gsap.utils.toArray('.service-card').forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 50, rotateX: 10 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.8, ease: 'power3.out', delay: (i % 3) * 0.1,
          scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' }
        });
    });

    /* ── 10. EXPERIENCE HEADER: parallax drift ── */
    gsap.fromTo('.experience-header',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.experience', start: 'top 80%', toggleActions: 'play none none none' }
      });

    /* ── 11. TESTIMONIALS: fade up ── */
    gsap.fromTo('.testimonials-slider',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.testimonials-slider', start: 'top 82%', toggleActions: 'play none none none' }
      });

    /* ── 12. BEFORE/AFTER: scale in ── */
    gsap.fromTo('.ba-wrapper',
      { opacity: 0, scale: 0.94 },
      { opacity: 1, scale: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.ba-wrapper', start: 'top 80%', toggleActions: 'play none none none' }
      });

    /* ── 13. BLOG CARDS: stagger ── */
    gsap.utils.toArray('.blog-card').forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', delay: i * 0.12,
          scrollTrigger: { trigger: card, start: 'top 86%', toggleActions: 'play none none none' }
        });
    });

    /* ── 14. CTA BANNER: background parallax ── */
    gsap.to('.cta-bg img', {
      y: 80, ease: 'none',
      scrollTrigger: { trigger: '.cta-banner', start: 'top bottom', end: 'bottom top', scrub: true }
    });
    gsap.fromTo('.cta-content',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-banner', start: 'top 75%', toggleActions: 'play none none none' }
      });

    /* ── 15. FOOTER: gentle slide up ── */
    gsap.fromTo('.footer-grid',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: '.footer', start: 'top 90%', toggleActions: 'play none none none' }
      });

    /* ── Remove CSS reveal classes (GSAP handles them) ── */
    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
      if (!el.closest('.hero')) {
        el.style.opacity = '';
        el.style.transform = '';
      }
    });
  }

  /* ──────────────────────────────────────────
     6. HORIZONTAL SCROLL (Experience)
  ────────────────────────────────────────── */
  const hWrapper = document.getElementById('hScrollWrapper');
  const hTrack   = document.getElementById('hScrollTrack');
  if (hWrapper && hTrack) {
    let isDragging = false;
    let startX = 0;
    let scrollLeft = 0;

    hWrapper.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.pageX - hWrapper.offsetLeft;
      scrollLeft = hWrapper.scrollLeft;
      hWrapper.style.cursor = 'grabbing';
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
      hWrapper.style.cursor = 'grab';
    });

    hWrapper.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - hWrapper.offsetLeft;
      const walk = (x - startX) * 1.4;
      hWrapper.scrollLeft = scrollLeft - walk;
    });

    // Touch events
    let touchStartX = 0, touchScrollLeft = 0;
    hWrapper.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].pageX;
      touchScrollLeft = hWrapper.scrollLeft;
    }, { passive: true });

    hWrapper.addEventListener('touchmove', (e) => {
      const touchX = e.touches[0].pageX;
      const walk = (touchX - touchStartX) * 1.4;
      hWrapper.scrollLeft = touchScrollLeft - walk;
    }, { passive: true });

    // GSAP-powered auto drift
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.to(hTrack, {
        x: () => -(hTrack.scrollWidth - hWrapper.clientWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: hWrapper,
          start: 'top 80%',
          end: 'bottom top',
          scrub: 1.5,
          invalidateOnRefresh: true,
        }
      });
    }
  }

  /* ──────────────────────────────────────────
     7. TESTIMONIALS SLIDER
  ────────────────────────────────────────── */
  const cards  = document.querySelectorAll('.testimonial-card');
  const dots   = document.querySelectorAll('.t-dot');
  const tPrev  = document.getElementById('tPrev');
  const tNext  = document.getElementById('tNext');
  let current  = 0;
  let autoSlide;

  function showTestimonial(idx) {
    cards[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (idx + cards.length) % cards.length;
    cards[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startAutoSlide() {
    autoSlide = setInterval(() => showTestimonial(current + 1), 5000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
  }

  if (tNext) tNext.addEventListener('click', () => { showTestimonial(current + 1); resetAutoSlide(); });
  if (tPrev) tPrev.addEventListener('click', () => { showTestimonial(current - 1); resetAutoSlide(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { showTestimonial(i); resetAutoSlide(); }));
  startAutoSlide();

  /* ──────────────────────────────────────────
     8. BEFORE / AFTER SLIDER
  ────────────────────────────────────────── */
  const baWrapper = document.getElementById('baWrapper');
  const baHandle  = document.getElementById('baHandle');
  const baAfter   = document.getElementById('baAfter');

  if (baWrapper && baHandle && baAfter) {
    let isDraggingBA = false;

    function setPosition(pos) {
      const rect = baWrapper.getBoundingClientRect();
      let x = pos - rect.left;
      x = Math.max(0, Math.min(x, rect.width));
      const pct = (x / rect.width) * 100;
      baHandle.style.left = pct + '%';
      baAfter.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    }

    baHandle.addEventListener('mousedown', () => isDraggingBA = true);
    window.addEventListener('mouseup', () => isDraggingBA = false);
    window.addEventListener('mousemove', (e) => { if (isDraggingBA) setPosition(e.clientX); });

    // Touch
    baHandle.addEventListener('touchstart', () => isDraggingBA = true, { passive: true });
    window.addEventListener('touchend', () => isDraggingBA = false);
    window.addEventListener('touchmove', (e) => {
      if (isDraggingBA) setPosition(e.touches[0].clientX);
    }, { passive: true });
  }

  /* ──────────────────────────────────────────
     9. PROJECT FILTERING
  ────────────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach(card => {
        const category = card.dataset.category;
        if (filter === 'all' || filter === category) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInCard 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ──────────────────────────────────────────
     10. LIGHTBOX
  ────────────────────────────────────────── */
  const lightbox      = document.getElementById('lightbox');
  const lightboxImg   = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev  = document.getElementById('lightboxPrev');
  const lightboxNext  = document.getElementById('lightboxNext');

  const projectImages = [
    { src: 'assets/images/project_living_room.jpg', alt: 'The Serene Villa' },
    { src: 'assets/images/project_bedroom.jpg',     alt: 'Azure Dream Suite' },
    { src: 'assets/images/project_office.jpg',      alt: 'Focused Flow Studio' },
    { src: 'assets/images/project_luxury.jpg',      alt: 'The Penthouse Edition' },
  ];
  let currentLightbox = 0;

  window.openLightbox = function(idx) {
    currentLightbox = idx;
    lightboxImg.src = projectImages[idx].src;
    lightboxImg.alt = projectImages[idx].alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function nextLightbox() {
    currentLightbox = (currentLightbox + 1) % projectImages.length;
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      lightboxImg.src = projectImages[currentLightbox].src;
      lightboxImg.alt = projectImages[currentLightbox].alt;
      lightboxImg.style.opacity = '1';
    }, 200);
  }

  function prevLightbox() {
    currentLightbox = (currentLightbox - 1 + projectImages.length) % projectImages.length;
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      lightboxImg.src = projectImages[currentLightbox].src;
      lightboxImg.alt = projectImages[currentLightbox].alt;
      lightboxImg.style.opacity = '1';
    }, 200);
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext)  lightboxNext.addEventListener('click', nextLightbox);
  if (lightboxPrev)  lightboxPrev.addEventListener('click', prevLightbox);
  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  lightboxImg.style.transition = 'opacity 0.2s ease';

  // Keyboard nav
  window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextLightbox();
    if (e.key === 'ArrowLeft') prevLightbox();
  });

  /* ──────────────────────────────────────────
     11. EMAIL FORM
  ────────────────────────────────────────── */
  const ctaForm  = document.getElementById('ctaForm');
  const ctaEmail = document.getElementById('ctaEmail');
  if (ctaForm) {
    ctaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = ctaEmail.value.trim();
      if (email) {
        const btn = ctaForm.querySelector('button');
        btn.textContent = 'Request Sent ✓';
        btn.style.background = '#4caf50';
        ctaEmail.value = '';
        setTimeout(() => {
          btn.textContent = 'Book Free Call';
          btn.style.background = '';
        }, 3500);
      }
    });
  }

  /* ──────────────────────────────────────────
     12. SMOOTH ANCHOR SCROLL (fallback)
  ────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -80, duration: 1.4 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});

/* ── CSS keyframe for filter animation ── */
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInCard {
    from { opacity: 0; transform: scale(0.97); }
    to   { opacity: 1; transform: scale(1); }
  }
`;
document.head.appendChild(style);
