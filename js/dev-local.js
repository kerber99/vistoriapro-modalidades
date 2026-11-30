/*
  SÓ PARA DESENVOLVIMENTO LOCAL — pode ser removido na integração.
  Página aberta direto do disco (file://): o YouTube bloqueia o player embutido. Se o servidor local do
  abrir-site.bat (porta 8765) já estiver no ar, vai para ele automaticamente, mantendo a página atual.
*/
(function () {
  'use strict';
  if (location.protocol !== 'file:') return;
  const alvo = 'http://localhost:8765/';
  const sonda = new Image();                    // imagem do próprio site: confirma que é o servidor certo
  sonda.onload = () => location.replace(alvo + location.hash);
  sonda.src = alvo + 'assets/logo-white.png?ping=' + Date.now();
})();
