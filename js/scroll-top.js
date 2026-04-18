/**
 * Toggles visibility of the scroll-to-top button based on scroll position.
 */
function initScrollTop() {
  const SCROLL_THRESHOLD = 400;
  const scrollBtn = document.querySelector('.scroll-top');
  if (!scrollBtn) return;

  window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('visible', window.scrollY > SCROLL_THRESHOLD);
  });
}

initScrollTop();
