/* ═══════════════════════════════════════════════════════════════
   LUX BEAUTY BY KAILEY — JavaScript
   ───────────────────────────────────────────────────────────────
   WHAT IS JAVASCRIPT?
   HTML defines what's on the page.
   CSS defines how it looks.
   JavaScript defines how it BEHAVES — what happens when you
   click, scroll, hover, or interact with the page.

   This file handles 5 behaviors:
   1. Nav shadow when scrolling
   2. Mobile hamburger menu
   3. Scroll-reveal animations
   4. Testimonial carousel
   5. Portfolio category tabs
═══════════════════════════════════════════════════════════════ */

/* Wait until the full page has loaded before running any code.
   Without this, JavaScript might try to find elements that don't
   exist yet, which causes errors. */
document.addEventListener('DOMContentLoaded', function () {


  /* ──────────────────────────────────────────────────────────
     1. NAVIGATION — scroll shadow
     ──────────────────────────────────────────────────────────
     When the user scrolls down more than 40 pixels,
     we add a CSS class called "scrolled" to the nav bar.
     In nav.css, .nav.scrolled adds a subtle box-shadow.
     This makes the nav feel "elevated" from the content.
  ────────────────────────────────────────────────────────── */

  const nav = document.getElementById('mainNav');

  if (nav) {
    window.addEventListener('scroll', function () {
      // scrollY is how many pixels down the page the user has scrolled
      if (window.scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }, { passive: true }); // passive: true = better scroll performance
  }


  /* ──────────────────────────────────────────────────────────
     2. MOBILE NAVIGATION — hamburger menu
     ──────────────────────────────────────────────────────────
     On mobile, the desktop nav links are hidden.
     Tapping the hamburger icon reveals a full-screen overlay menu.
     Tapping the X or any link closes it.
  ────────────────────────────────────────────────────────── */

  const hamburger = document.getElementById('hamburger');
  const mobNav    = document.getElementById('mobNav');
  const mobClose  = document.getElementById('mobClose');
  const mobLinks  = document.querySelectorAll('.mob-link');

  function openNav() {
    mobNav.classList.add('open');
    hamburger.classList.add('is-open');
    document.body.style.overflow = 'hidden'; // Prevent page scrolling behind menu
    mobClose.focus(); // Move keyboard focus into the menu (accessibility)
  }

  function closeNav() {
    mobNav.classList.remove('open');
    hamburger.classList.remove('is-open');
    document.body.style.overflow = '';
    hamburger.focus(); // Return focus to hamburger button (accessibility)
  }

  if (hamburger && mobNav) {
    hamburger.addEventListener('click', openNav);
    // Also allow keyboard activation (Enter key)
    hamburger.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') openNav();
    });
  }
  if (mobClose) {
    mobClose.addEventListener('click', closeNav);
    mobClose.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') closeNav();
    });
  }
  // Close menu when any nav link is clicked
  mobLinks.forEach(function(link) {
    link.addEventListener('click', closeNav);
  });
  // Close on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobNav && mobNav.classList.contains('open')) {
      closeNav();
    }
  });


  /* ──────────────────────────────────────────────────────────
     3. SCROLL REVEAL ANIMATIONS
     ──────────────────────────────────────────────────────────
     Elements with class="reveal" start invisible (opacity: 0,
     slightly shifted down). When they scroll into the viewport,
     this code adds class="visible" which triggers the CSS
     transition that fades them in.

     We use IntersectionObserver — the modern, performant way
     to detect when elements enter the visible area.
  ────────────────────────────────────────────────────────── */

  const revealEls = document.querySelectorAll('.reveal');

  // Respect user preferences — some people have motion sensitivity
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    // If the user wants reduced motion, skip animations entirely
    revealEls.forEach(function(el) {
      el.style.opacity   = '1';
      el.style.transform = 'none';
      el.style.transition = 'none';
    });
  } else {
    // IntersectionObserver watches elements and fires a callback
    // when they enter or leave the visible viewport area
    const revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Stop watching once revealed — saves memory
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,            // Trigger when 10% of element is visible
      rootMargin: '0px 0px -30px 0px' // Trigger slightly before the bottom edge
    });

    revealEls.forEach(function(el) {
      revealObserver.observe(el);
    });

    // Immediately reveal anything already visible when page loads
    window.addEventListener('load', function() {
      revealEls.forEach(function(el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add('visible');
        }
      });
    });
  }


  /* ──────────────────────────────────────────────────────────
     4. TESTIMONIAL CAROUSEL
     ──────────────────────────────────────────────────────────
     The testimonials scroll horizontally.
     Left/right arrow buttons scroll by 400px.
     Users can also drag with their mouse (on desktop).
     Touch/swipe works automatically via CSS overflow-x.
  ────────────────────────────────────────────────────────── */

  const testiScroll = document.getElementById('testiScroll');
  const prevBtn     = document.getElementById('prevBtn');
  const nextBtn     = document.getElementById('nextBtn');

  if (testiScroll && prevBtn && nextBtn) {

    // Arrow button scrolling
    prevBtn.addEventListener('click', function() {
      testiScroll.scrollBy({ left: -420, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', function() {
      testiScroll.scrollBy({ left: 420, behavior: 'smooth' });
    });

    // Mouse drag-to-scroll
    let isDragging  = false;
    let dragStartX  = 0;
    let scrollStart = 0;

    testiScroll.addEventListener('mousedown', function(e) {
      isDragging  = true;
      dragStartX  = e.pageX - testiScroll.offsetLeft;
      scrollStart = testiScroll.scrollLeft;
      testiScroll.style.cursor = 'grabbing';
    });

    testiScroll.addEventListener('mouseleave', function() {
      isDragging = false;
      testiScroll.style.cursor = 'grab';
    });

    testiScroll.addEventListener('mouseup', function() {
      isDragging = false;
      testiScroll.style.cursor = 'grab';
    });

    testiScroll.addEventListener('mousemove', function(e) {
      if (!isDragging) return;
      e.preventDefault();
      const currentX = e.pageX - testiScroll.offsetLeft;
      const walk = (currentX - dragStartX) * 1.4; // 1.4 = drag speed multiplier
      testiScroll.scrollLeft = scrollStart - walk;
    });
  }


  /* ──────────────────────────────────────────────────────────
     5. PORTFOLIO CATEGORY TABS
     ──────────────────────────────────────────────────────────
     Clicking a category tab highlights it (adds .active class).
     In the future, you can extend this to actually filter
     the portfolio images by category.
  ────────────────────────────────────────────────────────── */

  const portCats = document.querySelectorAll('.port-cat');

  portCats.forEach(function(cat) {
    cat.addEventListener('click', function() {
      // Remove .active from all tabs
      portCats.forEach(function(c) { c.classList.remove('active'); });
      // Add .active to the clicked tab
      cat.classList.add('active');

      // Future: Add image filtering logic here
      // const category = cat.dataset.category;
      // filterPortfolio(category);
    });
  });


}); // End DOMContentLoaded
