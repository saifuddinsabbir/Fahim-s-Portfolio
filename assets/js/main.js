(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.querySelector('.site-header');
  var progress = document.querySelector('.scroll-progress');
  var toTop = document.querySelector('.to-top');

  /* ----- Mobile navigation ----- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var toggleLabel = toggle && toggle.querySelector('.nav-toggle-label');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    if (toggleLabel) toggleLabel.textContent = open ? 'Close' : 'Menu';
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !e.target.closest('.site-header')) setMenu(false);
    });
  }

  /* ----- Scroll: progress bar, header shadow, back-to-top ----- */
  var ticking = false;
  function onScroll() {
    var d = document.documentElement;
    var max = d.scrollHeight - d.clientHeight;
    var y = window.scrollY || d.scrollTop;
    if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    if (header) header.classList.toggle('scrolled', y > 8);
    if (toTop) toTop.classList.toggle('show', y > 900);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ----- Active section in navigation ----- */
  if ('IntersectionObserver' in window && nav) {
    var links = {};
    nav.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Object.keys(links).forEach(function (id) { links[id].classList.remove('current'); });
        if (links[entry.target.id]) links[entry.target.id].classList.add('current');
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { sectionObserver.observe(s); });
  }

  /* ----- Pause the hero rings while the hero is off screen ----- */
  var hero = document.querySelector('.hero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      hero.classList.toggle('offscreen', !entries[0].isIntersecting);
    }).observe(hero);
  }

  /* ----- Reveal on scroll ----- */
  var revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); revealObserver.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0.01 });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('in'); });
  }

  /* ----- Count-up numbers in the highlights strip ----- */
  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var start = null, duration = 800;
    function frame(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }
  if ('IntersectionObserver' in window && !reduceMotion) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { runCounter(entry.target); countObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countObserver.observe(el); });
  }

  /* ----- Publication filter (All by default) ----- */
  var filterButtons = document.querySelectorAll('.pub-filter button');
  var pubs = document.querySelectorAll('.pub');
  var countLabel = document.getElementById('pub-count');
  var labels = { all: 'works', published: 'published works', accepted: 'accepted works', review: 'manuscripts under review' };

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.getAttribute('data-filter');
      var shown = 0;
      filterButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
      pubs.forEach(function (pub) {
        var visible = filter === 'all' || pub.getAttribute('data-status') === filter;
        pub.hidden = !visible;
        pub.classList.remove('filter-in');
        if (visible) {
          pub.classList.add('in');
          if (!reduceMotion) {
            pub.style.setProperty('--fd', Math.min(shown, 6) * 20 + 'ms');
            void pub.offsetWidth;
            pub.classList.add('filter-in');
          }
          shown++;
        }
      });
      if (countLabel) countLabel.textContent = filter === 'all' ? 'Showing all ' + shown + ' works' : 'Showing ' + shown + ' ' + labels[filter];
    });
  });

  /* ----- Copy email ----- */
  var copyBtn = document.querySelector('.copy-email');
  if (copyBtn) {
    var copyText = copyBtn.querySelector('span');
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email');
      function done(msg) {
        copyText.textContent = msg; copyBtn.classList.add('copied');
        window.setTimeout(function () { copyText.textContent = 'Copy email'; copyBtn.classList.remove('copied'); }, 2400);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () { done('Copied'); }, function () { done('Select to copy'); });
      } else { done('Select to copy'); }
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ----- Image viewer ----- */
  var dialog = document.querySelector('.lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  var img = dialog.querySelector('.lightbox-img');
  var caption = dialog.querySelector('.lightbox-caption');
  var count = dialog.querySelector('.lightbox-count');
  var prev = dialog.querySelector('.lightbox-prev');
  var next = dialog.querySelector('.lightbox-next');
  var full = dialog.querySelector('.lightbox-full');
  var items = [], index = 0, opener = null;

  function show(i) {
    index = i;
    var link = items[index];
    var thumb = link.querySelector('img');
    img.classList.remove('swap'); void img.offsetWidth; img.classList.add('swap');
    img.src = link.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    caption.textContent = link.getAttribute('data-caption') || '';
    count.textContent = (index + 1) + ' of ' + items.length;
    full.href = link.getAttribute('href');
    prev.disabled = index === 0;
    next.disabled = index === items.length - 1;
  }

  document.querySelectorAll('[data-gallery]').forEach(function (gallery) {
    var links = Array.prototype.slice.call(gallery.querySelectorAll('a'));
    links.forEach(function (link, i) {
      link.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
        e.preventDefault();
        items = links; opener = link;
        show(i);
        dialog.showModal();
        document.body.classList.add('lightbox-open');
      });
    });
  });

  function step(d) { var n = index + d; if (n >= 0 && n < items.length) show(n); }
  prev.addEventListener('click', function () { step(-1); });
  next.addEventListener('click', function () { step(1); });
  dialog.querySelector('.lightbox-close').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('close', function () {
    document.body.classList.remove('lightbox-open');
    img.removeAttribute('src');
    if (opener) opener.focus({ preventScroll: true });
  });
  dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });

  var startX = null;
  dialog.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  dialog.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    startX = null;
  });
})();
