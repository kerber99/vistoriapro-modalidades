/*
  Animação de entrada do rodapé, igual à do Canva:
    1) o logo "Compuletra" sobe para dentro da pílula verde;
    2) "Uma solução" é digitado letra por letra;
    3) "Compuletra" é digitado em seguida.
  Começa quando o título do rodapé aparece na tela (uma vez a cada vez que o rodapé é desenhado).
  Os tempos ficam em TEMPOS, logo abaixo. Estilo: css/footer.css (.typing / .go / .on).
  Se o navegador não tiver IntersectionObserver, o rodapé aparece pronto, sem animação.
*/
(function (VP) {
  'use strict';

  const TEMPOS = {
    inicioDigitacao: 550,   // ms depois de o rodapé aparecer (o logo sobe nesse intervalo)
    porLetra: 105,          // ms entre uma letra e outra
    porEspaco: 250,         // pausa no espaço entre palavras
    entrePalavras: 180      // pausa entre "Uma solução" e "Compuletra"
  };

  let observador = null, timers = [];

  function parar() {
    if (observador) { observador.disconnect(); observador = null; }
    timers.forEach(clearTimeout); timers = [];
  }

  function digitar(rodape) {
    let t = TEMPOS.inicioDigitacao;
    rodape.querySelectorAll('h2 > span').forEach(palavra => {
      palavra.querySelectorAll('.ch').forEach(letra => {
        const el = letra;
        timers.push(setTimeout(() => el.classList.add('on'), t));
        t += TEMPOS.porLetra;
      });
      t += TEMPOS.entrePalavras;
    });
  }

  VP.features = VP.features || {};
  VP.features.footerTyping = {
    TEMPOS,
    // Chame logo depois de desenhar uma tela que tenha o rodapé (home.js e detail.js já chamam).
    start() {
      parar();
      const rodape = document.querySelector('.foot');
      const titulo = rodape && rodape.querySelector('h2');
      if (!titulo || !('IntersectionObserver' in window)) return;

      rodape.classList.add('typing');                       // estado inicial: letras e logo escondidos
      observador = new IntersectionObserver(entradas => {
        if (!entradas.some(e => e.isIntersecting)) return;
        parar();
        rodape.classList.add('go');                         // logo sobe
        digitar(rodape);                                    // letras
      }, { threshold: 0.6 });
      observador.observe(titulo);
    }
  };
})(window.VP = window.VP || {});
