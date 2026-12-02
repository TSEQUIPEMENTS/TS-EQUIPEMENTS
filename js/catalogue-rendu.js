/* =====================================================
   TS EQUIPEMENTS – CONSTRUCTION DES FICHES PRODUITS
   Lit js/catalogue.js et remplit les conteneurs
   <div data-catalogue="accueil|football|basketball">.
   Rien à modifier ici pour changer un produit : voir catalogue.js.
   ===================================================== */
(function () {
  'use strict';

  var CAT = window.TS_CATALOGUE;
  if (!CAT) return;

  var WA_DEFAULT = 'https://wa.me/22892747464';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n) {
    return Number(n).toLocaleString('fr-FR').replace(/[  ]/g, ' ');
  }

  // Un produit + les réglages propres à la page = la fiche à afficher
  function resolve(entry) {
    var p = CAT.produits[entry.id];
    if (!p) { console.warn('[catalogue] produit inconnu : ' + entry.id); return null; }
    var r = {};
    for (var k in p) r[k] = p[k];
    for (var k2 in entry) if (k2 !== 'id') r[k2] = entry[k2];
    r.id = entry.id;
    return r;
  }

  function currentVariant(p, code) {
    if (!p.variantes || !p.variantes.length) return null;
    var want = code || p.varianteParDefaut;
    for (var i = 0; i < p.variantes.length; i++) if (p.variantes[i].code === want) return p.variantes[i];
    return p.variantes[0];
  }

  // Ce qui est affiché pour la variante choisie
  function view(p, v) {
    return {
      nom: (v && v.nom) || p.nom || '',
      description: (v && v.description) || p.description || '',
      prix: v && v.prix != null ? v.prix : p.prix,
      image: (v && v.image) || p.image,
      alt: (v && (v.alt || v.nom)) || p.nom || '',
      cadre: (v && v.cadre) || p.cadre || 'pi-sq'
    };
  }

  function priceHtml(p, prix) {
    if (p.surDevis || prix == null) {
      return '<div class="price" style="color:var(--green);font-size:1rem;">Sur devis</div>';
    }
    return '<div class="price">' + fmt(prix) + ' F CFA</div>';
  }

  function card(p, page, base, ordre) {
    var v = currentVariant(p);
    var d = view(p, v);
    var h = '';
    h += '<div class="product" data-id="' + esc(p.id) + '" data-category="' + esc(p.categorie || '') +
         '" data-price="' + (d.prix || 0) + '" data-ordre="' + ordre + '"' + (v ? ' data-variant-code="' + esc(v.code) + '"' : '') + '>';
    if (p.badge) h += '<div class="badge' + (p.styleBadge ? ' ' + esc(p.styleBadge) : '') + '">' + esc(p.badge) + '</div>';
    h += '<div class="' + esc(d.cadre) + '" data-role="cadre">' +
           '<img data-role="image" src="' + esc(base + 'assets/' + d.image) + '" alt="' + esc(d.alt) +
           '" loading="lazy" decoding="async" data-emoji="' + esc(p.emoji || '') + '">' +
         '</div>';
    h += '<div class="product-body">';
    h += '<h4 data-role="nom">' + esc(d.nom) + '</h4>';
    h += '<p data-role="description">' + esc(d.description) + '</p>';

    if (v && p.pastilles) {
      h += '<div class="color-dots">' + p.variantes.map(function (x) {
        return '<div class="color-dot' + (x === v ? ' active' : '') + '" role="button" tabindex="0" style="background:' +
          esc(x.couleur) + '" title="' + esc(x.option) + '" aria-label="' + esc(x.option) + '" data-variant-dot="' + esc(x.code) + '"></div>';
      }).join('') + '</div>';
    } else if (v) {
      h += '<div class="model-sel"><label>' + esc(p.choixVariante || 'Modèle') + '</label><select data-variant>' +
        p.variantes.map(function (x) {
          return '<option value="' + esc(x.code) + '"' + (x === v ? ' selected' : '') + '>' + esc(x.option) +
            (x.prix != null && !p.surDevis ? ' — ' + fmt(x.prix) + ' F' : '') + '</option>';
        }).join('') + '</select></div>';
    }

    (p.options || []).forEach(function (o) {
      h += '<div class="model-sel"><label>' + esc(o.nom) + '</label><select>' +
        o.valeurs.map(function (val) { return '<option>' + esc(val) + '</option>'; }).join('') +
        '</select></div>';
    });

    h += '<div data-role="prix">' + priceHtml(p, d.prix) + '</div>';

    h += '<div class="product-actions">';
    if (p.surDevis) {
      h += '<a href="' + WA_DEFAULT + '" target="_blank" rel="noopener" class="whatsapp-btn">💬 Demander un devis</a>';
    } else {
      if (page === 'accueil') {
        h += '<div class="prod-qty-row"><label class="prod-qty-label">Qté</label>' +
             '<input class="prod-qty-input" type="number" min="1" max="99" value="1" aria-label="Quantité"></div>';
        h += '<button class="add product-add-btn" type="button">🛒 Ajouter au panier</button>';
      } else {
        h += '<button class="add" type="button">🛒 Ajouter au panier</button>';
      }
      h += '<a href="' + WA_DEFAULT + '" target="_blank" rel="noopener" class="whatsapp-btn">💬 Commander WhatsApp</a>';
    }
    h += '</div></div></div>';
    return h;
  }

  // Image introuvable → emoji à la place (comme avant)
  function onImgError(e) {
    var img = e.target;
    if (!img || img.getAttribute('data-role') !== 'image') return;
    var em = img.getAttribute('data-emoji') || '';
    img.style.display = 'none';
    if (!img.parentElement.querySelector('.img-emoji')) {
      var s = document.createElement('span');
      s.className = 'img-emoji';
      s.style.cssText = 'font-size:3rem;opacity:.3';
      s.textContent = em;
      img.parentElement.appendChild(s);
    }
  }

  function applyVariant(cardEl, code) {
    var entry = cardEl._ts;
    if (!entry) return;
    var v = currentVariant(entry.p, code);
    var d = view(entry.p, v);
    cardEl.setAttribute('data-variant-code', v.code);
    cardEl.setAttribute('data-price', d.prix || 0);
    var frame = cardEl.querySelector('[data-role="cadre"]');
    var img = cardEl.querySelector('[data-role="image"]');
    frame.className = d.cadre;
    var old = frame.querySelector('.img-emoji'); if (old) old.remove();
    img.style.display = '';
    img.classList.add('img-fading');
    setTimeout(function () {
      img.src = entry.base + 'assets/' + d.image;
      img.alt = d.alt;
      img.classList.remove('img-fading');
    }, 220);
    cardEl.querySelector('[data-role="nom"]').textContent = d.nom;
    cardEl.querySelector('[data-role="description"]').textContent = d.description;
    cardEl.querySelector('[data-role="prix"]').innerHTML = priceHtml(entry.p, d.prix);
    cardEl.querySelectorAll('[data-variant-dot]').forEach(function (dot) {
      dot.classList.toggle('active', dot.getAttribute('data-variant-dot') === v.code);
    });
  }

  function render(container) {
    var page = container.getAttribute('data-catalogue');
    var base = container.getAttribute('data-base') || '';
    var list = (CAT.pages[page] || []).map(resolve).filter(Boolean);
    container.innerHTML = list.map(function (p, i) { return card(p, page, base, i); }).join('');
    var cards = container.querySelectorAll('.product');
    for (var i = 0; i < cards.length; i++) cards[i]._ts = { p: list[i], base: base };

    container.addEventListener('error', onImgError, true);
    container.addEventListener('change', function (e) {
      if (e.target.matches('select[data-variant]')) applyVariant(e.target.closest('.product'), e.target.value);
    });
    container.addEventListener('click', function (e) {
      var dot = e.target.closest('[data-variant-dot]');
      if (dot) { applyVariant(dot.closest('.product'), dot.getAttribute('data-variant-dot')); return; }
      var add = e.target.closest('button.add');
      if (add && window.TSCart) window.TSCart.addFromCard(add);
    });
    container.addEventListener('keydown', function (e) {
      var dot = e.target.closest && e.target.closest('[data-variant-dot]');
      if (dot && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        applyVariant(dot.closest('.product'), dot.getAttribute('data-variant-dot'));
      }
    });
  }

  document.querySelectorAll('[data-catalogue]').forEach(render);
})();
