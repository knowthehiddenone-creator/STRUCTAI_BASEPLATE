/**
 * Landing Page Animations (GSAP)
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 927-1004). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

// ============================================================
function initLandingAnimations() {
  gsap.fromTo('#hero-eyebrow', {opacity:0, y:20}, {opacity:1, y:0, duration:0.7, delay:0.3});
  gsap.fromTo('#hero-h1', {opacity:0, y:30}, {opacity:1, y:0, duration:0.8, delay:0.5});
  gsap.fromTo('#hero-sub', {opacity:0, y:20}, {opacity:1, y:0, duration:0.7, delay:0.7});
  gsap.fromTo('#hero-pills', {opacity:0, y:15}, {opacity:1, y:0, duration:0.6, delay:0.9});
  gsap.fromTo('#hero-cta', {opacity:0, y:15}, {opacity:1, y:0, duration:0.6, delay:1.1});

  // Stats counter
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter('stat1', 0, 28, 1200);
        animateCounter('stat2', 0, 3, 800);
        animateCounter('stat3', 0, 21, 1000);
        animateCounter('stat4', 0, 30, 1100);
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });
  const statsEl = document.getElementById('stats-section');
  if (statsEl) observer.observe(statsEl);
}

function animateCounter(id, start, end, duration) {
  const el = document.getElementById(id);
  if (!el) return;
  const step = (end - start) / (duration / 16);
  let current = start;
  const timer = setInterval(() => {
    current = Math.min(current + step, end);
    el.textContent = Math.round(current) + (id === 'stat4' ? 's' : '');
    if (current >= end) clearInterval(timer);
  }, 16);
}

// ============================================================
// NAVIGATION
// ============================================================
function openApp() {
  const landing = document.getElementById('landing-page');
  const app = document.getElementById('app-page');
  const bg = document.getElementById('landing-bg');
  landing.style.opacity = '0';
  setTimeout(() => {
    landing.style.display = 'none';
    bg.style.display = 'none';
    document.getElementById('three-canvas').style.display = 'none';
    app.style.display = 'block';
    app.style.opacity = '0';
    setTimeout(() => { app.style.opacity = '1'; }, 20);
    document.body.style.background = '#F6F8FA';
    initApp();
  }, 400);
}

function backToLanding() {
  const app = document.getElementById('app-page');
  const landing = document.getElementById('landing-page');
  const bg = document.getElementById('landing-bg');
  app.style.opacity = '0';
  setTimeout(() => {
    app.style.display = 'none';
    bg.style.display = 'block';
    document.getElementById('three-canvas').style.display = 'block';
    landing.style.display = 'block';
    landing.style.opacity = '0';
    setTimeout(() => { landing.style.opacity = '1'; }, 20);
  }, 300);
}

function scrollToFeatures() {
  document.getElementById('features-section').scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
// APP INIT
// ============================================================
