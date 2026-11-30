/*
  Rodapé (idêntico em todas as páginas): endereço, telefones e contato.
  Para trocar telefones/endereço/e-mail, edite o HTML abaixo.
*/
(function (VP) {
  'use strict';

  // off = deslocamento vertical do rodapé no design; h = altura do palco do rodapé.
  VP.views = VP.views || {};
  VP.views.footer = function (off, h) {
    const { pos, asset } = VP;
    const P = (x, y, w, extra = '') => `style="${pos(x, y + off, w)}${extra}"`;
    return `
    <footer class="sec foot-sec foot">
      <div class="stage" style="--h:${h}">
        <img class="a selo" ${P(566, 36, 234)} src="${asset('pill-compuletra.png')}" alt="Compuletra">
        <h2 class="a" ${P(381.95, 109.55, 602.1)}><span class="uma">Uma solução</span><span class="comp">Compuletra</span></h2>
        <img class="a flogo" ${P(568.36, 296.34, 229.29)} src="${asset('logo-white.png')}" alt="VistoriaPro">

        <div class="a col-h" ${P(101.46, 402.54, 331.7, ';color:var(--green-light)')}>Endereço</div>
        <div class="a col-t" ${P(101.46, 434.68, 319.4)}>Rua Beck, nº 56 — Menino Deus · Porto Alegre · RS · CEP 90130-030</div>

        <div class="a col-h" ${P(517.15, 402.54, 331.7, ';color:var(--green-mid)')}>Telefones</div>
        <div class="a col-t" ${P(517.15, 434.68, 331.7)}>
          <a href="tel:+555132314848">RS Porto Alegre: (51) 3231 4848</a><br>
          <a href="tel:+551148580938">SP São Paulo: (11) 4858 0938</a><br>
          <a href="tel:+557128860206">BA Salvador: (71) 2886 0206</a>
        </div>

        <div class="a col-h" ${P(882.61, 402.54, 437.3, ';color:var(--green-dark)')}>Dúvidas? Entre em contato!</div>
        <div class="a col-t" ${P(882.61, 434.68, 421.5)}>E-mail Comercial: <a href="mailto:comercial@vistoriapro.com.br" style="text-decoration:none;letter-spacing:0">comercial@vistoriapro.com.br</a><br>Segunda a Sexta: 8h às 18h30 · Sábado: 8h às 12h</div>
      </div>
    </footer>`;
  };
})(window.VP = window.VP || {});
