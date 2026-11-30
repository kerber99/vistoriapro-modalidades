/*
  Painéis recolhíveis ("Modalidade Antiga" / "Nova modalidade").
  Clicar no botão colorido (.pill) alterna a classe `open` do painel; a animação é feita só por CSS
  (css/detail.css). Cada painel é independente e o botão mantém o aria-expanded atualizado.
*/
(function (VP) {
  'use strict';

  VP.features = VP.features || {};
  VP.features.panels = {
    init(app) {
      app.addEventListener('click', e => {
        const botao = e.target.closest('.pill');
        if (!botao) return;
        const painel = botao.closest('.panel');
        const aberto = painel.classList.toggle('open');
        botao.setAttribute('aria-expanded', String(aberto));
      });
    }
  };
})(window.VP = window.VP || {});
