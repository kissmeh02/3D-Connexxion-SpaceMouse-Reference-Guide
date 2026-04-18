/**
 * Page navigation, sidebar toggle, environment tab switching,
 * mobile menu, localStorage persistence, and keyboard shortcuts.
 */

var PAGE_TITLES = {
  home: 'Home',
  mapper: 'Button Mapper',
  dof: '6DoF Axes',
  solidworks: 'SOLIDWORKS',
  inventor: 'Autodesk Inventor',
  autocad: 'AutoCAD',
  fusion: 'Fusion 360',
  catia: 'CATIA',
  creo: 'PTC Creo',
  nx: 'Siemens NX',
  blender: 'Blender',
  maya: 'Autodesk Maya',
  '3dsmax': '3ds Max',
  cinema4d: 'Cinema 4D',
  zbrush: 'ZBrush',
  houdini: 'Houdini',
  rhino: 'Rhino 3D',
  sketchup: 'SketchUp Pro',
  unreal: 'Unreal Engine 5',
  unity: 'Unity'
};

/**
 * Navigate to a page by ID.
 * @param {string} pageId
 * @param {HTMLElement|null} el - clicked nav-item, or null
 */
function nav(pageId, el) {
  document.querySelectorAll('.page').forEach(function (p) { p.classList.remove('active'); });
  document.querySelectorAll('.nav-item').forEach(function (n) { n.classList.remove('active'); });

  var pg = document.getElementById('pg-' + pageId);
  if (pg) pg.classList.add('active');

  if (el) {
    el.classList.add('active');
  } else {
    var nb = document.querySelector('[data-page="' + pageId + '"]');
    if (nb) nb.classList.add('active');
  }

  var title = PAGE_TITLES[pageId] || pageId;
  document.getElementById('topbar-title').textContent = title;
  closeSearch();
  closeMobileMenu();

  // Scroll content to top on page change
  var content = document.getElementById('content');
  if (content) content.scrollTop = 0;

  // Persist last page
  try { localStorage.setItem('sm-last-page', pageId); } catch (e) { /* ignored */ }
}

/**
 * Toggle sidebar collapsed state.
 */
function toggleSidebar() {
  var sb = document.getElementById('sidebar');
  var ic = document.getElementById('collapse-icon');
  sb.classList.toggle('collapsed');
  ic.textContent = sb.classList.contains('collapsed') ? '\u25B6' : '\u25C0';

  var overlay = document.getElementById('search-overlay');
  overlay.style.left = sb.classList.contains('collapsed') ? '56px' : '220px';

  // Persist sidebar state
  try { localStorage.setItem('sm-sidebar-collapsed', sb.classList.contains('collapsed')); } catch (e) { /* ignored */ }
}

/**
 * Toggle mobile sidebar menu.
 */
function toggleMobileMenu() {
  var sb = document.getElementById('sidebar');
  var ov = document.getElementById('sb-overlay');
  sb.classList.toggle('mobile-open');
  if (ov) ov.classList.toggle('visible');
}

function closeMobileMenu() {
  var sb = document.getElementById('sidebar');
  var ov = document.getElementById('sb-overlay');
  if (sb) sb.classList.remove('mobile-open');
  if (ov) ov.classList.remove('visible');
}

/**
 * Switch environment tabs within an app page.
 * @param {string} app - App prefix (e.g. 'sw')
 * @param {string} env - Environment name (e.g. 'part', 'assy', 'draw')
 * @param {HTMLElement} el - The clicked tab element
 */
function setEnv(app, env, el) {
  var tabs = document.getElementById(app + '-env-tabs');
  if (tabs) {
    tabs.querySelectorAll('.env-tab').forEach(function (t) { t.classList.remove('active'); });
  }

  // Map tab prefix to page ID
  var appPageMap = { sw: 'solidworks' };
  var pageId = appPageMap[app] || app;
  var page = document.getElementById('pg-' + pageId);
  if (page) {
    page.querySelectorAll('.env-content').forEach(function (c) { c.classList.remove('active'); });
  }

  el.classList.add('active');

  var ec = document.getElementById(app + '-' + env);
  if (ec) ec.classList.add('active');
}

/**
 * Restore persisted state on load.
 */
function restoreState() {
  try {
    // Restore sidebar
    var collapsed = localStorage.getItem('sm-sidebar-collapsed');
    if (collapsed === 'true') {
      var sb = document.getElementById('sidebar');
      var ic = document.getElementById('collapse-icon');
      if (sb) sb.classList.add('collapsed');
      if (ic) ic.textContent = '\u25B6';
    }

    // Restore last page
    var lastPage = localStorage.getItem('sm-last-page');
    if (lastPage && PAGE_TITLES[lastPage]) {
      nav(lastPage, null);
    }
  } catch (e) { /* localStorage unavailable */ }
}

/**
 * Keyboard shortcuts.
 */
document.addEventListener('keydown', function (e) {
  // Ctrl+K or / to focus search (when not already in an input)
  if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && e.target.tagName !== 'INPUT')) {
    e.preventDefault();
    var search = document.getElementById('search');
    if (search) search.focus();
  }
});

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', restoreState);
