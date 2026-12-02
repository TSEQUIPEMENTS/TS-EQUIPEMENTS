/* TS FESTIVAL 2026 – visionneuse plein écran des photos */
(function () {
  'use strict';
  var items = Array.prototype.slice.call(document.querySelectorAll('#festival-2026 .fx-item'));
  if (!items.length) return;

  var lb = document.createElement('div');
  lb.className = 'fx-lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Photos du TS Festival 2026');
  lb.innerHTML =
    '<span class="fx-lb-count"></span>' +
    '<button class="fx-lb-btn fx-lb-close" aria-label="Fermer">×</button>' +
    '<button class="fx-lb-btn fx-lb-prev" aria-label="Photo précédente">‹</button>' +
    '<img alt="">' +
    '<button class="fx-lb-btn fx-lb-next" aria-label="Photo suivante">›</button>' +
    '<div class="fx-lb-cap"></div>';
  document.body.appendChild(lb);

  var img = lb.querySelector('img'), cap = lb.querySelector('.fx-lb-cap'), count = lb.querySelector('.fx-lb-count');
  var cur = 0, last = null;

  function show(i) {
    cur = (i + items.length) % items.length;
    var it = items[cur];
    img.src = it.getAttribute('data-full');
    img.alt = (it.querySelector('img') || {}).alt || '';
    cap.textContent = it.getAttribute('data-caption') || '';
    count.textContent = (cur + 1) + ' / ' + items.length;
    // précharge la suivante
    var nx = items[(cur + 1) % items.length];
    if (nx) { var pre = new Image(); pre.src = nx.getAttribute('data-full'); }
  }
  function open(i) {
    last = document.activeElement;
    show(i);
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    lb.querySelector('.fx-lb-close').focus();
  }
  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    img.removeAttribute('src');
    if (last && last.focus) last.focus();
  }

  items.forEach(function (it, i) {
    it.addEventListener('click', function () { open(i); });
    it.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
    });
  });
  lb.querySelector('.fx-lb-close').addEventListener('click', close);
  lb.querySelector('.fx-lb-prev').addEventListener('click', function () { show(cur - 1); });
  lb.querySelector('.fx-lb-next').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
  });
  // Glisser du doigt sur téléphone
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
