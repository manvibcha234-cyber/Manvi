/* ============================================================
   MANVI GURJAR — PERSONAL BLOG
   JavaScript: Animations, 3D Effects, Interactions
   ============================================================ */

'use strict';

// ── DOM Ready ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initNav();
  initHamburger();
  init3DCard();
  initScrollReveal();
  initCounters();
  initBlogTilt();
  initContactForm();
  initParallax();
  initTypewriter();
});

// ── Custom Cursor ──────────────────────────────────────────
function initCursor() {
  const cursor = document.getElementById('cursor');
  const trail  = document.getElementById('cursorTrail');
  if (!cursor || !trail) return;

  let mx = 0, my = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  // Smooth trail with requestAnimationFrame
  let tx = 0, ty = 0;
  function animateTrail() {
    tx += (mx - tx) * 0.15;
    ty += (my - ty) * 0.15;
    trail.style.left = tx + 'px';
    trail.style.top  = ty + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Hover effects
  document.querySelectorAll('a, button, .blog-card, .skill-pill, .gallery-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width  = '20px';
      cursor.style.height = '20px';
      trail.style.width   = '56px';
      trail.style.height  = '56px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width  = '';
      cursor.style.height = '';
      trail.style.width   = '';
      trail.style.height  = '';
    });
  });
}

// ── Navigation Scroll ──────────────────────────────────────
function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const onScroll = () => {
    if (window.scrollY > 60) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Active link highlight
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        links.forEach(l => {
          l.classList.remove('active');
          if (l.getAttribute('href') === `#${id}`) l.classList.add('active');
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => observer.observe(s));
}

// ── Hamburger / Mobile Menu ────────────────────────────────
function initHamburger() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close on link click
  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ── 3D Hero Card ───────────────────────────────────────────
function init3DCard() {
  const wrapper = document.getElementById('card3d');
  const inner   = wrapper?.querySelector('.card-inner');
  if (!wrapper || !inner) return;

  wrapper.addEventListener('mousemove', e => {
    const rect = wrapper.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) / (rect.width  / 2);
    const dy   = (e.clientY - cy) / (rect.height / 2);

    inner.style.transform = `rotateY(${dx * 18}deg) rotateX(${-dy * 18}deg) scale(1.03)`;
    inner.style.boxShadow = `${-dx * 20}px ${dy * 20}px 60px rgba(0,0,0,0.5),
                              inset 0 1px 0 rgba(196,149,106,0.15)`;
  });

  wrapper.addEventListener('mouseleave', () => {
    inner.style.transform = 'rotateY(0) rotateX(0) scale(1)';
    inner.style.boxShadow = '';
  });
}

// ── Scroll Reveal ─────────────────────────────────────────
function initScrollReveal() {
  // Target all major content elements
  const targets = document.querySelectorAll(
    '.about-grid, .blog-card, .gallery-item, .contact-grid, ' +
    '.section-title, .section-label, .about-desc, .about-info, ' +
    '.skills-section, .blog-header, .about-stats, .about-portrait, ' +
    '.contact-text, .contact-form'
  );

  targets.forEach(el => el.classList.add('reveal-up'));

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80 * i);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => obs.observe(el));
}

// ── Counter Animation ─────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  if (!counters.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const dur    = 1500;
      const step   = Math.ceil(dur / target);
      let current  = 0;

      const tick = setInterval(() => {
        current = Math.min(current + 1, target);
        el.textContent = current;
        if (current >= target) clearInterval(tick);
      }, step);

      obs.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => obs.observe(c));
}

// ── Blog Card 3D Tilt ────────────────────────────────────
function initBlogTilt() {
  const cards = document.querySelectorAll('.blog-card[data-tilt]');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = (e.clientX - cx) / (rect.width  / 2);
      const dy   = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(600px) rotateY(${dx * 6}deg) rotateX(${-dy * 6}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ── Contact Form ─────────────────────────────────────────
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form || !success) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      success.style.display = 'block';
      form.reset();
      btn.textContent = 'Send Message ✦';
      btn.disabled = false;
      setTimeout(() => { success.style.display = 'none'; }, 5000);
    }, 1200);
  });
}

// ── Parallax on Hero Orbs ─────────────────────────────────
function initParallax() {
  const orbs = document.querySelectorAll('.orb');
  if (!orbs.length) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    orbs.forEach((orb, i) => {
      const speed = 0.05 + i * 0.03;
      orb.style.transform = `translateY(${y * speed}px) scale(${1 + i * 0.02})`;
    });
  }, { passive: true });
}

// ── Typewriter for Hero Sub ───────────────────────────────
function initTypewriter() {
  const el = document.querySelector('.hero-sub');
  if (!el) return;

  const lines = [
    'Polytechnic Student · Dreamer · Creator',
    'Electronics Enthusiast · Writer · Explorer',
    'From Shamli · Going Everywhere 🌍',
  ];

  let lineIdx = 0, charIdx = 0, deleting = false, pausing = false;

  function tick() {
    const current = lines[lineIdx];

    if (pausing) return;

    if (!deleting) {
      charIdx++;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        pausing = true;
        setTimeout(() => { deleting = true; pausing = false; }, 2500);
      }
    } else {
      charIdx--;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        lineIdx  = (lineIdx + 1) % lines.length;
      }
    }
  }

  // Start typewriter after initial animation
  setTimeout(() => {
    el.textContent = '';
    setInterval(tick, deleting ? 40 : 65);
  }, 2000);
}

// ── Smooth Scroll for all anchor links ───────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Gallery hover 3D ─────────────────────────────────────
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('mousemove', e => {
    const rect = item.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) / (rect.width  / 2);
    const dy   = (e.clientY - cy) / (rect.height / 2);
    item.style.transform = `perspective(500px) rotateY(${dx * 5}deg) rotateX(${-dy * 5}deg) scale(1.02)`;
  });

  item.addEventListener('mouseleave', () => {
    item.style.transform = '';
  });
});

// ── Floating shapes mouse parallax ───────────────────────
document.addEventListener('mousemove', e => {
  const shapes = document.querySelectorAll('.shape');
  const xRatio = (e.clientX / window.innerWidth  - 0.5) * 2;
  const yRatio = (e.clientY / window.innerHeight - 0.5) * 2;

  shapes.forEach((shape, i) => {
    const depth = (i + 1) * 5;
    shape.style.transform = `translate(${xRatio * depth}px, ${yRatio * depth}px)`;
  });
});

// ── Page Load Progress Bar ────────────────────────────────
(function() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position: fixed; top: 0; left: 0; z-index: 99999;
    height: 2px; width: 0%; background: #c4956a;
    transition: width 0.4s ease; pointer-events: none;
  `;
  document.body.appendChild(bar);

  let w = 0;
  const interval = setInterval(() => {
    w = Math.min(w + Math.random() * 15, 90);
    bar.style.width = w + '%';
  }, 200);

  window.addEventListener('load', () => {
    clearInterval(interval);
    bar.style.width = '100%';
    setTimeout(() => bar.remove(), 600);
  });
})();