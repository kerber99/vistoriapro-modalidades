/*
  Ponto de entrada. VP.init(opcoes) monta a página dentro do contêiner e liga os recursos.
  `opcoes` sobrescreve VP.config (ver data/config.js), ex.: VP.init({ appSelector: '#vistoriapro', assetsPath: '/static/vp/' }).
*/
(function (VP) {
  'use strict';

  VP.init = function (opcoes) {
    Object.assign(VP.config, opcoes || {});
    VP.app = document.querySelector(VP.config.appSelector);
    if (!VP.app) throw new Error('VistoriaPro: contêiner não encontrado (' + VP.config.appSelector + ')');
    VP.features.panels.init(VP.app);
    VP.features.video.init(VP.app);
    VP.router.init();
  };

  // Inicia sozinho. Para iniciar manualmente (com opções), defina `window.VP = { autoInit: false }` antes dos scripts.
  if (VP.autoInit !== false) VP.init();
})(window.VP = window.VP || {});
