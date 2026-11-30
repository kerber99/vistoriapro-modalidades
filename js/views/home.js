/*
  Tela inicial: topo azul com o título + grade de ícones das modalidades (data/modalidades.js) + rodapé.
  Cada ícone é um link para #/<id>. Modalidades com `popup: true` também usam link: o roteador abre o aviso.
*/
(function (VP) {
  'use strict';

  VP.views = VP.views || {};
  VP.views.home = function () {
    const { esc, pos, asset } = VP;

    // Posição de cada ícone: grade uniforme calculada a partir de VP.config.grade (linhas centralizadas).
    const g = VP.config.grade;
    const posicoes = [];
    g.linhas.forEach((qtd, linha) => {
      for (let col = 0; col < qtd; col++) {
        posicoes.push({
          cx: g.centroX + (col - (qtd - 1) / 2) * g.passoX,   // centro horizontal do ícone
          cy: g.topoY + linha * g.passoY                      // centro vertical do ícone
        });
      }
    });

    // Ícone + rótulo formam um único link, para o hover animar os dois juntos.
    const itens = VP.modalidades.map((m, i) => {
      const tam = m.tamanho || 200, p = posicoes[i] || { cx: 0, cy: 0 };
      return `
      <a class="a item" href="#/${m.id}" aria-label="${esc(m.nome)}" style="${pos((p.cx - tam / 2).toFixed(2), (p.cy - tam / 2).toFixed(2), tam)};--i:${i}">
        ${VP.icone('home', m.id, 300, 600, '(max-width: 760px) 120px, 200px', `width="${tam}" height="${tam}"${i >= 9 ? ' loading="lazy"' : ''}`)}
        <span class="a lbl t ${m.plain ? 'plain' : ''}" style="${pos(tam / 2 - 100, tam / 2 + 99.4, 200)};--fs:20.49">${VP.rotulosHome[m.id] || esc(m.nome)}</span>
      </a>`;
    }).join('');

    VP.app.innerHTML = `
      <section class="sec hero">
        <!-- Topo compacto (altura 483 em vez de 575): os ícones aparecem mais cedo, sem precisar rolar. -->
        <div class="stage" style="--h:483">
          <div class="a glow"></div>
          <div class="a tab" style="${pos(333.9, 0, 698.3)};height:calc(172.7 * var(--u))">
            <img class="a" style="${pos(140.6, 47.7, 417)}" src="${asset('logo-color.png')}" alt="VistoriaPro" width="1251" height="254">
          </div>
          <h1 class="a t l1" style="${pos(0, 225, 1366)};--fs:50.74;--lh:1.21;text-align:center">O que mudou em cada</h1>
          <div class="a t l2" style="${pos(0, 277.5, 1366)};--fs:90.07;--lh:1.21">modalidade?</div>
          <p class="a t sub" style="${pos(0, 396.7, 1366)};--fs:26.14;--lh:1.4">Nas vistorias de São Paulo</p>
        </div>
      </section>
      <section class="sec grid-sec">
        <div class="stage" style="--h:${(g.topoY + (g.linhas.length - 1) * g.passoY + 203).toFixed(1)}">
          ${itens}
        </div>
      </section>
      ${VP.views.footer(57.8, 676.8)}`;
    document.title = 'O que mudou em cada modalidade? | VistoriaPro';
    VP.features.footerTyping.start();           // animação de entrada do rodapé
  };
})(window.VP = window.VP || {});
