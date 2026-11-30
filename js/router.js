/*
  Roteador por hash (funciona sem servidor e em qualquer hospedagem estática):
    #/            → home
    #/<id>        → página da modalidade (id de data/modalidades.js)
    #/<id> com `popup: true` → mostra a home com o pop-up de aviso por cima
  Ao integrar a um app com roteador próprio, chame VP.views.home() / VP.views.detail(modalidade) /
  VP.features.popup.abrir() direto, no lugar deste arquivo.
*/
(function (VP) {
  'use strict';

  let primeiraCarga = true;

  // Ao trocar de página, leva o foco ao título (leitores de tela anunciam a nova página; o teclado recomeça do topo).
  function focarTitulo() {
    const h = VP.app.querySelector('h1');
    if (!h) return;
    h.setAttribute('tabindex', '-1');
    h.focus({ preventScroll: true });
  }

  function rota() {
    VP.features.popup.fechar(false, true);
    const id = location.hash.replace(/^#\/?/, '');
    const m = VP.modalidades.find(x => x.id === id);

    if (m && m.popup) {                       // abre o aviso sobre a home, sem trocar de página
      if (!document.querySelector('.hero')) { VP.views.home(); window.scrollTo(0, 0); }
      VP.features.popup.abrir();
      return;
    }
    m ? VP.views.detail(m) : VP.views.home();
    window.scrollTo(0, 0);
    if (!primeiraCarga) focarTitulo();
    primeiraCarga = false;
  }

  VP.router = {
    init() {
      window.addEventListener('hashchange', rota);
      rota();
    },
    rota
  };
})(window.VP = window.VP || {});
