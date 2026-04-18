/**
 * Filters visible cards/sections based on search query.
 * Matches against card text content and data-search attributes.
 */
function initSearch() {
  const searchInput = document.getElementById('search');
  if (!searchInput) return;

  searchInput.addEventListener('input', function () {
    const query = this.value.toLowerCase().trim();
    filterSections(query);
  });
}

/**
 * Shows/hides cards and sections based on a search query string.
 * @param {string} query - Lowercase trimmed search term.
 */
function filterSections(query) {
  const sections = document.querySelectorAll('.section');

  sections.forEach(section => {
    const cards = section.querySelectorAll('.card, .feature-item, .app-category, .axis-card');
    let hasVisibleCard = false;

    cards.forEach(card => {
      const text = (card.textContent + ' ' + (card.dataset.search || '')).toLowerCase();
      const isMatch = !query || text.includes(query);
      card.style.display = isMatch ? '' : 'none';
      if (isMatch) hasVisibleCard = true;
    });

    const hasTables = section.querySelector('table');
    section.style.display = (!query || hasVisibleCard || hasTables) ? '' : 'none';
  });
}

initSearch();
