/**
 * js/main.js — Core site functionality (back-to-top, contact form validation)
 */

document.addEventListener('DOMContentLoaded', function () {

  // ── Back to top ───────────────────────────────────────
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Contact form validation ───────────────────────────
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      // Clear previous errors
      contactForm.querySelectorAll('.field-error').forEach(function (el) {
        el.textContent = '';
      });

      const name = contactForm.querySelector('#name');
      const email = contactForm.querySelector('#email');
      const message = contactForm.querySelector('#message');

      if (name && name.value.trim() === '') {
        showError(name, 'Please enter your name.');
        valid = false;
      }

      if (email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
          showError(email, 'Please enter a valid email address.');
          valid = false;
        }
      }

      if (message && message.value.trim() === '') {
        showError(message, 'Please enter a message.');
        valid = false;
      }

      if (valid) {
        // Show success message (replace with real submission logic)
        const successMsg = contactForm.querySelector('.form-success');
        if (successMsg) {
          successMsg.style.display = 'block';
          contactForm.reset();
        }
      }
    });
  }

  function showError(field, message) {
    const errorEl = field.parentElement.querySelector('.field-error');
    if (errorEl) errorEl.textContent = message;
  }

});
