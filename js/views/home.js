/*
  Tela inicial: topo azul com o título + grade de ícones das modalidades (data/modalidades.js) + rodapé.
  Cada ícone é um link para #/<id>. Modalidades com `popup: true` também usam link: o roteador abre o aviso.
*/
(function (VP) {
  'use strict';

  VP.views = VP.views || {};
  VP.views.home = function () {
    const { esc, pos, asset } = VP;

    // Ícone + rótulo formam um único link, para o hover animar os dois juntos.
    const itens = VP.modalidades.map((m, i) => `
      <a class="a item" href="#/${m.id}" aria-label="${esc(m.nome)}" style="${pos(m.ix, m.iy, m.is)};--i:${i}">
        <img src="${asset('icons/home/' + m.id + '.png')}" alt="" width="${m.is}" height="${m.is}">
        <span class="a lbl t ${m.plain ? 'plain' : ''}" style="${pos(m.lx + m.lw / 2 - 100 - m.ix, m.ly - m.iy, 200)};--fs:20.49">${VP.rotulosHome[m.id] || esc(m.nome)}</span>
      </a>`).join('');

    VP.app.innerHTML = `
      <section class="sec hero">
        <div class="stage" style="--h:575">
          <div class="a glow"></div>
          <div class="a tab" style="${pos(333.9, 0, 698.3)};height:calc(172.7 * var(--u))">
            <img class="a" style="${pos(140.6, 47.7, 417)}" src="${asset('logo-color.png')}" alt="VistoriaPro">
          </div>
          <h1 class="a t l1" style="${pos(0, 267.9, 1366)};--fs:50.74;--lh:1.21;text-align:center">O que mudou em cada</h1>
          <div class="a t l2" style="${pos(0, 320.4, 1366)};--fs:90.07;--lh:1.21">modalidade?</div>
          <p class="a t sub" style="${pos(0, 439.6, 1366)};--fs:26.14;--lh:1.4">Nas vistorias de São Paulo</p>
        </div>
      </section>
      <section class="sec grid-sec">
        <div class="stage" style="--h:1227.2">
          ${itens}
        </div>
      </section>
      ${VP.views.footer(57.8, 676.8)}`;
    document.title = 'O que mudou em cada modalidade? | VistoriaPro';
    VP.features.footerTyping.start();           // animação de entrada do rodapé
  };
})(window.VP = window.VP || {});
