var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile menu
(function () {
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('nav-menu');
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
  }
  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
})();

// Campaign tracking: keep gclid / UTM params for the session and pass them to Square
(function () {
  var KEYS = ['gclid', 'utm_source', 'utm_medium', 'utm_campaign'];
  var KEY = 'plb_campaign';
  var saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(KEY) || '{}') || {}; } catch (e) { saved = {}; }
  var params = new URLSearchParams(window.location.search);
  var found = false;
  KEYS.forEach(function (k) {
    var v = params.get(k);
    if (v) { saved[k] = v; found = true; }
  });
  if (found) {
    try { sessionStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
  }
  if (!Object.keys(saved).length) return;
  document.querySelectorAll('a[href*="book.squareup.com"]').forEach(function (link) {
    try {
      var url = new URL(link.href);
      KEYS.forEach(function (k) { if (saved[k]) url.searchParams.set(k, saved[k]); });
      link.href = url.toString();
    } catch (e) {}
  });
})();

// Google Ads conversion on any booking click: Square links, "Book Now" and "Text to Book" (never blocks navigation)
document.addEventListener('click', function (e) {
  var link = e.target.closest && e.target.closest('a');
  if (!link) return;
  var href = link.getAttribute('href') || '';
  var isBooking = href.indexOf('book.squareup.com') !== -1 ||
                  href.indexOf('sms:') === 0 ||
                  /book now|text to book/i.test(link.textContent);
  if (isBooking && typeof gtag === 'function') {
    gtag('event', 'conversion', {'send_to': 'AW-16802995507/LsH0CNy-r8MdELO6pcw-'});
  }
});
