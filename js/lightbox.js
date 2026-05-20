/**
 * js/lightbox.js — Image lightbox and video modal
 */

document.addEventListener('DOMContentLoaded', function () {

  // ── IMAGE LIGHTBOX (photo.html) ───────────────────────
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (lightbox && galleryItems.length) {
    let currentIndex = 0;
    const images = Array.from(galleryItems).map(function (item) {
      return {
        src: item.getAttribute('data-src') || item.querySelector('img').src,
        alt: item.querySelector('img').alt
      };
    });

    function openLightbox(index) {
      currentIndex = index;
      lightboxImage.src = images[currentIndex].src;
      lightboxImage.alt = images[currentIndex].alt;
      lightbox.classList.add('lightbox--open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('lightbox--open');
      document.body.style.overflow = '';
      lightboxImage.src = '';
    }

    function navigate(direction) {
      currentIndex = (currentIndex + direction + images.length) % images.length;
      lightboxImage.src = images[currentIndex].src;
      lightboxImage.alt = images[currentIndex].alt;
    }

    galleryItems.forEach(function (item, index) {
      item.addEventListener('click', function () { openLightbox(index); });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', function () { navigate(-1); });
    if (lightboxNext) lightboxNext.addEventListener('click', function () { navigate(1); });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('lightbox--open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    });
  }

  // ── VIDEO MODAL (video.html) ──────────────────────────
  const videoModal = document.getElementById('videoModal');
  const videoModalIframe = document.getElementById('videoModalIframe');
  const videoModalClose = document.getElementById('videoModalClose');
  const videoModalOverlay = document.getElementById('videoModalOverlay');
  const filmEntries = document.querySelectorAll('.film-entry');

  if (videoModal && filmEntries.length) {
    function openVideoModal(videoUrl) {
      videoModalIframe.src = videoUrl + '?autoplay=1';
      videoModal.classList.add('video-modal--open');
      document.body.style.overflow = 'hidden';
    }

    function closeVideoModal() {
      videoModal.classList.remove('video-modal--open');
      videoModalIframe.src = '';
      document.body.style.overflow = '';
    }

    filmEntries.forEach(function (entry) {
      entry.addEventListener('click', function () {
        const url = entry.getAttribute('data-video-url');
        if (url) openVideoModal(url);
      });
    });

    if (videoModalClose) videoModalClose.addEventListener('click', closeVideoModal);
    if (videoModalOverlay) videoModalOverlay.addEventListener('click', closeVideoModal);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && videoModal.classList.contains('video-modal--open')) {
        closeVideoModal();
      }
    });
  }

});
