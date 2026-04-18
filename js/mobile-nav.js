/**
 * Closes the mobile navigation menu when a nav link is clicked.
 */
function initMobileNav() {
  const navLinks = document.querySelector('.nav-links');
  if (!navLinks) return;

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

/**
 * Toggles the mobile hamburger menu open/closed.
 */
function toggleMobileMenu() {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) navLinks.classList.toggle('open');
}

initMobileNav();
