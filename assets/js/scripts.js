var body = document.querySelector('body');
var menuTrigger = document.querySelector('#toggle-main-menu-mobile');
var menuContainer = document.querySelector('#main-menu-mobile');

if (menuTrigger && menuContainer) {
  menuTrigger.onclick = function() {
    menuContainer.classList.toggle('open');
    menuTrigger.classList.toggle('is-active');
    body.classList.toggle('lock-scroll');
  };
}

// Snelle zoek- en filterfunctie voor de menukaart
(function() {
  var searchInput = document.getElementById('menu-search');
  var clearBtn = document.getElementById('menu-search-clear');
  var resetBtn = document.getElementById('menu-reset-btn');
  var noResults = document.getElementById('menu-no-results');
  var filterBtns = document.querySelectorAll('.menu-filter-btn');
  var categories = document.querySelectorAll('.menu-category');

  if (!searchInput || !categories.length) {
    return;
  }

  var activeCategory = 'all';

  function applyFilter() {
    var query = searchInput.value.trim().toLowerCase();
    var totalVisible = 0;

    if (clearBtn) {
      clearBtn.hidden = query.length === 0;
    }

    categories.forEach(function(cat) {
      var catId = cat.getAttribute('data-category');
      var matchesCategory = activeCategory === 'all' || activeCategory === catId;
      var items = cat.querySelectorAll('.menu-item');
      var catVisibleCount = 0;

      items.forEach(function(item) {
        var haystack = item.getAttribute('data-search') || '';
        var matchesQuery = query === '' || haystack.indexOf(query) !== -1;
        var showItem = matchesCategory && matchesQuery;
        item.hidden = !showItem;
        if (showItem) {
          catVisibleCount++;
          totalVisible++;
        }
      });

      cat.hidden = catVisibleCount === 0;
    });

    if (noResults) {
      noResults.hidden = totalVisible > 0;
    }
  }

  searchInput.addEventListener('input', applyFilter);

  if (clearBtn) {
    clearBtn.addEventListener('click', function() {
      searchInput.value = '';
      applyFilter();
      searchInput.focus();
    });
  }

  filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      activeCategory = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach(function(b) {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');
      applyFilter();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function() {
      searchInput.value = '';
      activeCategory = 'all';
      filterBtns.forEach(function(b) {
        b.classList.toggle('is-active', b.getAttribute('data-filter') === 'all');
      });
      applyFilter();
    });
  }
})();
