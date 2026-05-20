/**
 * js/utils.js — Shared utility functions
 */

/**
 * Smoothly scrolls the page to the top.
 */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Returns a debounced version of the given function.
 * The debounced function delays invoking `fn` until after `delay` ms
 * have elapsed since the last time it was called.
 *
 * @param {Function} fn    - The function to debounce.
 * @param {number}   delay - Delay in milliseconds.
 * @returns {Function} Debounced function.
 */
function debounce(fn, delay) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

/**
 * Marks the navigation link that matches the current page as active.
 * Compares each `.nav-link` href against `window.location.pathname`
 * and adds the `active` class to the matching link.
 */
function setActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname;

  navLinks.forEach((link) => {
    link.classList.remove('active');
    const linkPath = new URL(link.href, window.location.origin).pathname;

    // Match exact path, or treat root "/" as "index.html"
    const isHome =
      (currentPath === '/' || currentPath.endsWith('/index.html')) &&
      (linkPath === '/' || linkPath.endsWith('/index.html'));

    if (isHome || (!isHome && currentPath.endsWith(linkPath))) {
      link.classList.add('active');
    }
  });
}
