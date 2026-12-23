(function () {
  'use strict';

  /* 헤더 상태 */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.pageYOffset > 6);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* 모바일: 현재 메뉴가 가로 탭 안에서 보이게 */
  var navBar = document.getElementById('primaryNav');
  var navActive = navBar ? navBar.querySelector('a.is-active') : null;
  if (navBar && navActive && navBar.scrollWidth > navBar.clientWidth) {
    var navDelta = navActive.getBoundingClientRect().left - navBar.getBoundingClientRect().left + navBar.scrollLeft - 12;
    navBar.scrollLeft = Math.max(0, navDelta);
  }

  /* 가로 스크롤이 더 남아 있을 때만 오른쪽 페이드 */
  function updateNavFade() {
    if (!navBar) return;
    var overflow = navBar.scrollWidth > navBar.clientWidth + 1;
    navBar.classList.toggle('is-scrollable', overflow);
    navBar.classList.toggle('is-at-end', overflow && (navBar.scrollLeft + navBar.clientWidth) >= navBar.scrollWidth - 2);
  }
  updateNavFade();
  if (navBar) navBar.addEventListener('scroll', updateNavFade, { passive: true });
  window.addEventListener('resize', updateNavFade, { passive: true });
  window.addEventListener('load', updateNavFade);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateNavFade);

  /* 블로그 목록: 카테고리 필터 */
  var filterBar = document.getElementById('filterBar');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.post-grid .post-card'));
  if (filterBar && cards.length) {
    var buttons = Array.prototype.slice.call(filterBar.querySelectorAll('button[data-filter]'));
    var countEl = document.getElementById('postCount');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-filter');
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var shown = 0;
        cards.forEach(function (card) {
          var match = key === 'all' || card.getAttribute('data-cat') === key;
          card.hidden = !match;
          if (match) shown += 1;
        });
        if (countEl) countEl.textContent = String(shown);
      });
    });
  }

  /* 글 상세: 목차 현재 위치 표시 */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var headings = tocLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
    if (headings.length) {
      var setCurrent = function (id) {
        tocLinks.forEach(function (a) {
          a.classList.toggle('is-current', a.getAttribute('href') === '#' + id);
        });
      };
      var visible = {};
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible[entry.target.id] = entry.isIntersecting;
        });
        for (var i = 0; i < headings.length; i++) {
          if (visible[headings[i].id]) { setCurrent(headings[i].id); break; }
        }
      }, { rootMargin: '-96px 0px -70% 0px', threshold: 0 });
      headings.forEach(function (h) { io.observe(h); });
    }
  }
})();
