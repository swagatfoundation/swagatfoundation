// ============================================================
// Swagat Foundation — main.js
// ============================================================

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('mobile-open');
    });
  }

  /* ---------- Gallery filter (gallery.html) ---------- */
  var filterBar = document.getElementById('filterBar');
  var masonry = document.getElementById('masonry');
  if (filterBar && masonry) {
    var buttons = filterBar.querySelectorAll('.filter-btn');
    var items = masonry.querySelectorAll('.g-item');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.getAttribute('data-filter');
        items.forEach(function (item) {
          var cat = item.getAttribute('data-cat');
          if (filter === 'all' || filter === cat) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* ---------- Lightbox (gallery.html) ---------- */
  var lightbox = document.getElementById('lightbox');
  if (lightbox && masonry) {
    var lbImage = document.getElementById('lbImage');
    var lbCaption = document.getElementById('lbCaption');
    var lbClose = document.getElementById('lbClose');
    var lbPrev = document.getElementById('lbPrev');
    var lbNext = document.getElementById('lbNext');

    var allItems = Array.prototype.slice.call(masonry.querySelectorAll('.g-item'));
    var currentIndex = 0;

    function visibleItems() {
      return allItems.filter(function (item) { return item.style.display !== 'none'; });
    }

    function openAt(index) {
      var list = visibleItems();
      if (!list.length) return;
      currentIndex = (index + list.length) % list.length;
      var img = list[currentIndex].querySelector('img');
      lbImage.src = img.src;
      lbImage.alt = img.alt;
      lbCaption.textContent = img.alt || '';
      lightbox.classList.add('open');
    }

    allItems.forEach(function (item, i) {
      item.addEventListener('click', function () {
        var list = visibleItems();
        var idx = list.indexOf(item);
        openAt(idx);
      });
    });

    lbClose.addEventListener('click', function () {
      lightbox.classList.remove('open');
    });
    lbPrev.addEventListener('click', function () { openAt(currentIndex - 1); });
    lbNext.addEventListener('click', function () { openAt(currentIndex + 1); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') lightbox.classList.remove('open');
      if (e.key === 'ArrowLeft') openAt(currentIndex - 1);
      if (e.key === 'ArrowRight') openAt(currentIndex + 1);
    });
  }

  /* ---------- Contact form -> mailto (contact.html) ---------- */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('name').value;
      var phone = document.getElementById('phone').value;
      var topic = document.getElementById('topic').value;
      var message = document.getElementById('message').value;

      var subject = 'Enquiry: ' + topic;
      var body =
        'Name: ' + name + '\n' +
        'Phone: ' + phone + '\n' +
        'Topic: ' + topic + '\n\n' +
        'Message:\n' + message;

      var mailto = 'mailto:contact@swagatfoundation.org' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      window.location.href = mailto;
    });
  }

});
