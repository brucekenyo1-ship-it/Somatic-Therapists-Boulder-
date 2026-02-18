/* ============================================================
   SOMATIC THERAPISTS BOULDER — APP LOGIC
   ============================================================ */

(function () {
  'use strict';

  const searchInput  = document.getElementById('searchInput');
  const filterChips  = document.getElementById('filterChips');
  const therapistGrid = document.getElementById('therapistGrid');
  const resultCount  = document.getElementById('resultCount');
  const noResults    = document.getElementById('noResults');

  const cards = Array.from(therapistGrid.querySelectorAll('.therapist-card'));
  let activeFilter = 'all';
  let searchQuery  = '';

  /* ---- CHIP FILTER ---- */

  filterChips.addEventListener('click', function (e) {
    const chip = e.target.closest('.chip');
    if (!chip) return;

    // Update active chip styling
    filterChips.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
    chip.classList.add('chip--active');

    activeFilter = chip.dataset.filter;
    applyFilters();
  });

  /* ---- SEARCH ---- */

  searchInput.addEventListener('input', function () {
    searchQuery = this.value.trim().toLowerCase();
    applyFilters();
  });

  /* ---- FILTER LOGIC ---- */

  function applyFilters() {
    let visibleCount = 0;

    cards.forEach(function (card) {
      const tags    = (card.dataset.tags || '').toLowerCase();
      const text    = card.textContent.toLowerCase();
      const isBodywork = card.classList.contains('bodywork-integrated');

      // Check chip filter
      let passesFilter = false;
      if (activeFilter === 'all') {
        passesFilter = true;
      } else if (activeFilter === 'bodywork') {
        passesFilter = isBodywork;
      } else {
        passesFilter = tags.includes(activeFilter);
      }

      // Check search query
      let passesSearch = true;
      if (searchQuery.length > 0) {
        passesSearch = text.includes(searchQuery) || tags.includes(searchQuery);
      }

      const visible = passesFilter && passesSearch;

      if (visible) {
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    // Update result count
    const total = cards.length;
    if (activeFilter === 'all' && searchQuery.length === 0) {
      resultCount.textContent = 'Showing all ' + total + ' practitioners';
    } else {
      resultCount.textContent = 'Showing ' + visibleCount + ' of ' + total + ' practitioners';
    }

    // Show/hide no-results message
    noResults.style.display = visibleCount === 0 ? 'block' : 'none';
  }

  /* ---- INITIAL STATE ---- */

  applyFilters();

  /* ---- SMOOTH SCROLL for nav links ---- */

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---- KEYBOARD SHORTCUT: focus search on '/' ---- */

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
    if (e.key === 'Escape' && document.activeElement === searchInput) {
      searchInput.blur();
    }
  });

})();
