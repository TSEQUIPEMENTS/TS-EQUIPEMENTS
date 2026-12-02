/* =====================================================
   TS EQUIPEMENTS – PANIER COMMUN (accueil, football, basketball)
   - Un seul panier, conservé quand on change de page
   - Choix de la boutique (Lomé ou Vogan) pour l'envoi WhatsApp
   - Boutons "Commander WhatsApp" avec message pré-rempli
   ===================================================== */
(function () {
  'use strict';

  var KEY = 'ts-panier-v1';
  var STORE_KEY = 'ts-boutique-v1';
  var STORES = {
    lome:  { label: 'Lomé – Dagué', num: '22892747464' },
    vogan: { label: 'Vogan',        num: '22890484881' }
  };

  /* ── Stockage (protégé : certains navigateurs le bloquent) ── */
  // Le panier vit le temps de la visite (onglet) : il est vidé quand le visiteur ferme
  // l'onglet ou le navigateur. Le choix de boutique (Lomé / Vogan) est retenu plus longtemps.
  function box(k) { return k === KEY ? window.sessionStorage : window.localStorage; }
  function read(k, fallback) {
    try { var v = box(k).getItem(k); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function write(k, v) {
    try { box(k).setItem(k, JSON.stringify(v)); } catch (e) { /* mémoire seule */ }
  }

  // Anciennes versions : le panier était gardé sans limite de durée -> on l'efface
  try { window.localStorage.removeItem(KEY); } catch (e) {}

  var items = read(KEY, []);
  if (!Array.isArray(items)) items = [];
  var store = read(STORE_KEY, 'lome');
  if (!STORES[store]) store = 'lome';

  /* ── Outils ── */
  function parsePrice(text) {
    if (typeof text === 'number') return text;
    var m = String(text || '').replace(/[\s  ]/g, '').match(/(\d{3,})/);
    return m ? parseInt(m[1], 10) : null;
  }
  function fmt(n) {
    return n.toLocaleString('fr-FR').replace(/[  ]/g, ' ') + ' F CFA';
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clean(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  function count() {
    return items.reduce(function (n, it) { return n + it.qty; }, 0);
  }
  function totals() {
    var sum = 0, devis = 0;
    items.forEach(function (it) {
      if (it.price) sum += it.price * it.qty; else devis += it.qty;
    });
    return { sum: sum, devis: devis };
  }

  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 3000);
  }

  function save() {
    write(KEY, items);
    var el = document.getElementById('cart-count');
    if (el) el.textContent = count();
    var cb = window.TSCartChanged;
    if (typeof cb === 'function') { try { cb(items); } catch (e) {} }
  }

  /* ── Ajouter un article ── */
  function add(it) {
    var name = clean(it.name) || 'Article';
    var size = clean(it.size);
    var qty = parseInt(it.qty, 10);
    if (!qty || qty < 1) qty = 1;
    var price = parsePrice(it.price);

    for (var i = 0; i < items.length; i++) {
      if (items[i].name === name && items[i].size === size) {
        items[i].qty += qty;
        if (price) items[i].price = price;
        save();
        toast('✅ ' + name + ' × ' + qty + ' ajouté au panier');
        return;
      }
    }
    items.push({ name: name, size: size, price: price, qty: qty });
    save();
    toast('✅ ' + name + ' × ' + qty + ' ajouté au panier');
  }

  /* ── Lire une fiche produit (nom, prix, taille, quantité) ── */
  function readCard(el) {
    var card = el && el.closest ? el.closest('.product') : null;
    if (!card) return null;
    var nameEl = card.querySelector('h4, h3');
    var priceEl = card.querySelector('.price');
    var details = [];
    // Les listes SANS onchange sont des choix d'acheteur (taille, pointure, genre…).
    // Les listes AVEC onchange changent déjà le nom du produit.
    card.querySelectorAll('select').forEach(function (s) {
      if (s.getAttribute('onchange') || s.hasAttribute('data-variant') || !s.value) return;
      var wrap = s.closest('.model-sel');
      var lab = wrap ? wrap.querySelector('label') : null;
      var opt = s.options[s.selectedIndex];
      details.push((lab ? clean(lab.textContent) + ' : ' : '') + clean(opt ? opt.textContent : s.value));
    });
    var qtyEl = card.querySelector('input[type="number"]');
    return {
      name: nameEl ? nameEl.textContent : 'Article',
      price: priceEl ? priceEl.textContent : null,
      size: details.join(' · '),
      qty: qtyEl ? qtyEl.value : 1
    };
  }

  function addFromCard(el) {
    var data = readCard(el);
    if (data) add(data);
  }

  /* ── Message WhatsApp ── */
  function cartLines() {
    return items.map(function (it) {
      return '• ' + it.name + (it.size ? ' (' + it.size + ')' : '') +
        ' × ' + it.qty + ' — ' + (it.price ? fmt(it.price * it.qty) : 'prix sur devis');
    });
  }

  function waUrl(text, storeKey) {
    var s = STORES[storeKey || store] || STORES.lome;
    return 'https://wa.me/' + s.num + '?text=' + encodeURIComponent(text);
  }

  function send(extra) {
    if (!items.length && !extra) { toast('⚠️ Votre panier est vide'); return; }
    var nl = '\n';
    var txt = 'Bonjour TS EQUIPEMENTS (' + STORES[store].label + ') !' + nl;
    if (extra) txt += extra + nl;
    if (items.length) {
      txt += nl + 'Ma commande :' + nl + cartLines().join(nl) + nl;
      var t = totals();
      if (t.sum) txt += nl + 'Total estimé : ' + fmt(t.sum) + (t.devis ? ' (+ articles sur devis)' : '') + nl;
    }
    window.open(waUrl(txt), '_blank', 'noopener');
  }

  /* ── Fenêtre du panier (créée si la page ne l'a pas) ── */
  function ensureModal() {
    if (document.getElementById('cart-modal-overlay')) return;
    var d = document.createElement('div');
    d.className = 'cart-modal-overlay';
    d.id = 'cart-modal-overlay';
    d.innerHTML =
      '<div class="cart-modal" role="dialog" aria-modal="true" aria-label="Mon panier">' +
        '<div class="cart-modal-head"><h3>🛒 Mon Panier</h3>' +
        '<button class="cart-modal-close" aria-label="Fermer" data-cart="close">&times;</button></div>' +
        '<div class="cart-modal-body" id="cart-modal-body"></div>' +
        '<div class="cart-modal-foot" id="cart-modal-foot" style="display:none;">' +
          '<div class="cart-total"><span>Total :</span><strong id="cart-modal-total">0</strong></div>' +
          '<button class="cart-send-btn" data-cart="send">💬 Envoyer sur WhatsApp</button>' +
          '<button class="cart-clear-btn" data-cart="clear">🗑 Vider le panier</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(d);
  }

  function ensureStorePicker() {
    var foot = document.getElementById('cart-modal-foot');
    if (!foot || foot.querySelector('.cart-store')) return;
    var box = document.createElement('div');
    box.className = 'cart-store';
    box.innerHTML =
      '<div class="cart-store-title">Boutique qui reçoit la commande</div>' +
      '<div class="cart-store-opts">' +
        Object.keys(STORES).map(function (k) {
          return '<label><input type="radio" name="ts-store" value="' + k + '"' +
            (k === store ? ' checked' : '') + '> ' + STORES[k].label + '</label>';
        }).join('') +
      '</div>';
    var send = foot.querySelector('.cart-send-btn');
    foot.insertBefore(box, send);
    var note = document.createElement('div');
    note.className = 'cart-note';
    note.textContent = 'La commande est envoyée sur WhatsApp. Le vendeur confirme le prix, la disponibilité et la livraison.';
    foot.insertBefore(note, send.nextSibling);
    box.addEventListener('change', function (e) {
      if (e.target.name === 'ts-store') { store = e.target.value; write(STORE_KEY, store); }
    });
  }

  function render() {
    ensureModal();
    ensureStorePicker();
    var body = document.getElementById('cart-modal-body');
    var foot = document.getElementById('cart-modal-foot');
    var totalEl = document.getElementById('cart-modal-total');
    if (!items.length) {
      body.innerHTML = '<div class="cart-empty"><span>🛒</span>Votre panier est vide.<br>Ajoutez des articles depuis le catalogue.</div>';
      foot.style.display = 'none';
      return;
    }
    body.innerHTML = items.map(function (it, i) {
      return '<div class="cart-item">' +
        '<div class="cart-item-num" style="font-size:.65rem;padding:2px;">' + (it.qty) + '×</div>' +
        '<div class="cart-item-info">' +
          '<div class="cart-item-name">' + esc(it.name) + '</div>' +
          '<div class="cart-item-detail">' + (it.size ? esc(it.size) + ' · ' : '') +
            (it.price ? esc(fmt(it.price)) + ' l\'unité' : 'Prix sur devis') + '</div>' +
          '<div class="cart-qty">' +
            '<button data-cart="dec" data-i="' + i + '" aria-label="Retirer un">−</button>' +
            '<span>' + it.qty + '</span>' +
            '<button data-cart="inc" data-i="' + i + '" aria-label="Ajouter un">+</button>' +
          '</div>' +
        '</div>' +
        '<button class="cart-item-del" data-cart="del" data-i="' + i + '" title="Supprimer" aria-label="Supprimer">×</button>' +
      '</div>';
    }).join('');
    foot.style.display = 'flex';
    var t = totals(), n = count();
    totalEl.textContent = n + ' article' + (n > 1 ? 's' : '') +
      (t.sum ? ' · ' + fmt(t.sum) + (t.devis ? ' + devis' : '') : '');
  }

  function open() {
    render();
    document.getElementById('cart-modal-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    var o = document.getElementById('cart-modal-overlay');
    if (o) o.classList.remove('open');
    document.body.style.overflow = '';
  }
  function remove(i) { items.splice(i, 1); save(); render(); }
  function clear() { items = []; save(); render(); toast('🗑 Panier vidé'); }

  /* ── Branchements automatiques ── */
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-cart]') : null;
    if (b) {
      var a = b.getAttribute('data-cart'), i = +b.getAttribute('data-i');
      if (a === 'close') close();
      else if (a === 'send') send();
      else if (a === 'clear') clear();
      else if (a === 'del') remove(i);
      else if (a === 'inc') { items[i].qty++; save(); render(); }
      else if (a === 'dec') { if (items[i].qty > 1) { items[i].qty--; save(); render(); } else remove(i); }
      return;
    }
    var ov = document.getElementById('cart-modal-overlay');
    if (ov && e.target === ov) { close(); return; }

    if (e.target.closest && e.target.closest('.cart-btn')) { e.preventDefault(); open(); return; }

    // Bouton "Commander WhatsApp" d'une fiche produit : message pré-rempli
    var link = e.target.closest ? e.target.closest('a[href*="wa.me/"]') : null;
    if (link && link.closest('.product')) {
      var d = readCard(link);
      var q = parseInt(d.qty, 10) || 1;
      var p = parsePrice(d.price);
      var txt = 'Bonjour TS EQUIPEMENTS (' + STORES[store].label + ') !\n' +
        (p ? 'Je souhaite commander :' : 'Je souhaite un devis pour :') + '\n• ' + clean(d.name) + (d.size ? ' (' + d.size + ')' : '') +
        ' × ' + q + (p ? ' — ' + fmt(p * q) : '') + (p ? '\n\nEst-il disponible ?' : '\n\nMerci de me faire une proposition.');
      link.href = waUrl(txt);
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  // Mise à jour du compteur au chargement, et si un autre onglet modifie le panier
  function init() { save(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) { items = read(KEY, []); save(); }
  });

  window.TSCart = {
    add: add, addFromCard: addFromCard, open: open, close: close, render: render,
    send: send, clear: clear, remove: remove, lines: cartLines,
    items: function () { return items.slice(); },
    store: function () { return STORES[store]; }
  };
})();
