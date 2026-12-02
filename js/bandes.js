/* =====================================================
   TS EQUIPEMENTS – BANDES DÉFILANTES (accueil)
   Les photos des bandes qui défilent (activités sociales,
   meilleures ventes, godasses) sont chargées d'un coup,
   un peu AVANT que le visiteur arrive sur la section.
   Sans cela, certains navigateurs (Firefox, Safari, et
   Chrome sur connexion lente) n'affichent une photo qu'une
   fois entrée dans l'écran : on voyait des cases vides.
   ===================================================== */
(function () {
  'use strict';
  var bandes = document.querySelectorAll('.social-scroll-wrap, .scroll-track-wrap, .shoe-scroll-wrap');
  if (!bandes.length) return;

  function chargerTout(bande) {
    var imgs = bande.querySelectorAll('img[loading="lazy"]');
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].setAttribute('loading', 'eager');
      // relance le chargement pour les navigateurs qui ne réagissent pas au changement d'attribut
      var src = imgs[i].getAttribute('src');
      if (!imgs[i].complete) { imgs[i].src = ''; imgs[i].src = src; }
    }
  }

  if (!('IntersectionObserver' in window)) {
    for (var k = 0; k < bandes.length; k++) chargerTout(bandes[k]);
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { chargerTout(e.target); io.unobserve(e.target); }
    });
  }, { rootMargin: '900px 0px' });   // environ un écran et demi avant la section
  for (var j = 0; j < bandes.length; j++) io.observe(bandes[j]);
})();
