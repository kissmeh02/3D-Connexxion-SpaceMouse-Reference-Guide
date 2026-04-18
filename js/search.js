/**
 * Live search across all pages — builds a comprehensive index on load,
 * filters results in real-time, navigates to matching pages.
 */

var searchIndex = [];

function initSearchIndex() {
  document.querySelectorAll('.page').forEach(function (pg) {
    var id = pg.id.replace('pg-', '');

    // Index table rows, tips, descriptions, settings, and all readable content
    var selectors = [
      'tr',
      '.qt-text',
      '.app-hero-desc',
      '.app-hero-title',
      '.settings-list .setting-row',
      '.tip-box',
      '.caveat',
      '.dof-action',
      '.dof-desc',
      '.home-card-title',
      '.home-card-desc'
    ];

    pg.querySelectorAll(selectors.join(', ')).forEach(function (el) {
      var text = el.textContent.trim();
      if (text.length > 10) {
        searchIndex.push({ page: id, text: text.substring(0, 250) });
      }
    });
  });

  // Index button mapper data
  if (typeof BTN_DATA !== 'undefined') {
    Object.keys(BTN_DATA).forEach(function (key) {
      var b = BTN_DATA[key];
      searchIndex.push({
        page: 'mapper',
        text: b.name + ' — ' + b.def + ' ' + b.note
      });
    });
  }
}

function doSearch(q) {
  if (!q || q.length < 2) {
    closeSearch();
    return;
  }

  openSearch(q);

  var lower = q.toLowerCase();
  var results = searchIndex
    .filter(function (item) { return item.text.toLowerCase().indexOf(lower) !== -1; })
    .slice(0, 25);

  var container = document.getElementById('sr-results');
  document.getElementById('sr-title').textContent = results.length + ' results for "' + q + '"';

  if (!results.length) {
    container.innerHTML = '<div style="color:var(--tx2);font-size:13px">No results found. Try a different keyword.</div>';
    return;
  }

  // Escape regex special chars for safe highlighting
  var escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  var re = new RegExp('(' + escaped + ')', 'gi');

  container.innerHTML = results.map(function (r) {
    var hi = r.text.replace(re, '<mark>$1</mark>');
    var title = (typeof PAGE_TITLES !== 'undefined' && PAGE_TITLES[r.page])
      ? PAGE_TITLES[r.page]
      : r.page.toUpperCase();
    return '<div class="sr-item" onclick="nav(\'' + r.page + '\',null);closeSearch()" role="button" tabindex="0">' +
      '<div class="sr-item-title">' + title + '</div>' +
      '<div class="sr-item-context">' + hi + '</div>' +
      '</div>';
  }).join('');
}

function openSearch(q) {
  if (q && q.length >= 2) {
    document.getElementById('search-overlay').classList.add('visible');
  }
}

function closeSearch() {
  document.getElementById('search-overlay').classList.remove('visible');
  document.getElementById('search').value = '';
}

// Close on Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeSearch();
});

// Build index after DOM is ready
document.addEventListener('DOMContentLoaded', initSearchIndex);
