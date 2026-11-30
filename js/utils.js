/*
  Funções de apoio usadas pelas telas.
  Todo o código da página vive no objeto global `VP` (sem bundler), para funcionar até abrindo o HTML direto do disco.
*/
(function (VP) {
  'use strict';

  // Escapa texto para colocar com segurança dentro de HTML.
  VP.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Caminho de um arquivo da pasta de assets (VP.config.assetsPath).
  VP.asset = caminho => VP.config.assetsPath + caminho;

  // Posiciona um elemento .a no "palco" (x, y, largura em unidades do design de 1366 px).
  VP.pos = (x, y, w) => `--x:${x};--y:${y};--w:${w}`;

  // Converte o texto de data/conteudo.js em HTML: **negrito**, linha em branco = parágrafo, quebra simples = <br>.
  VP.md = t => VP.esc(t)
    .split(/\n\s*\n/)
    .map(p => '<p>' + p.trim().replace(/\n/g, '<br>').replace(/\*\*([\s\S]+?)\*\*/g, '<b>$1</b>') + '</p>')
    .join('');

  // Seta do botão dos painéis recolhíveis.
  VP.SETA = `<svg class="arrow" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" fill="none" stroke="#fffcf7" stroke-width="1.8"/><path d="M50 22.5V77.5M29 55.5L50 77.5L71 55.5" fill="none" stroke="#fffcf7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  // true quando a página é servida por http/https (o player do YouTube só funciona assim).
  VP.ehHttp = /^https?:$/.test(location.protocol);
})(window.VP = window.VP || {});
