/**
 * js/navigation.js — Hamburger menu toggle and scroll behaviour
 */

document.addEventListener('DOMContentLoaded', function () {
  const nav = document.getElementById('navigation');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  // ── Hamburger toggle ──────────────────────────────────
  function toggleMenu() {
    const isOpen = navMenu.classList.toggle('nav-open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }

  // Close menu when a nav link is clicked (mobile)
  if (navMenu) {
    navMenu.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('nav-open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ── Scroll: add .nav-scrolled class past 80px ─────────
  function handleScroll() {
    if (nav) {
      nav.classList.toggle('nav-scrolled', window.scrollY > 80);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // Run once on load in case page is already scrolled
  handleScroll();
});
