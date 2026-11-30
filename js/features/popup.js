/*
  Pop-up de aviso, aberto pelas modalidades com `popup: true` (Cidade sem ECV, Autorizado Detran).
  Acessível: role="alertdialog", foco preso no botão fechar, Esc fecha e o foco volta ao elemento de origem.
  Fecha clicando em qualquer ponto. Texto: VP.config.popupMensagem. Estilo/animações: css/popup.css.
*/
(function (VP) {
  'use strict';

  let el = null, focoAnterior = null;

  function aoTeclar(e) {
    if (e.key === 'Escape') fechar();
    if (e.key === 'Tab') { e.preventDefault(); el.querySelector('.popup-close').focus(); }
  }

  // navegar: limpa o #/<id> da URL ao fechar; instantaneo: remove sem animação (usado ao trocar de rota).
  function fechar(navegar = true, instantaneo = false) {
    if (!el) return;
    const atual = el; el = null;
    document.body.style.overflow = '';
    document.removeEventListener('keydown', aoTeclar);
    if (focoAnterior && focoAnterior.focus) focoAnterior.focus();
    if (navegar && location.hash.replace(/^#\/?/, '') !== '') history.pushState(null, '', location.pathname + location.search);
    if (instantaneo) { atual.remove(); return; }
    atual.classList.add('closing');            // animação de saída antes de remover
    setTimeout(() => atual.remove(), 260);
  }

  function abrir() {
    if (el) return;
    focoAnterior = document.activeElement;
    el = document.createElement('div');
    el.className = 'popup-overlay';
    el.innerHTML = `
      <div class="popup" role="alertdialog" aria-modal="true" aria-labelledby="popup-title">
        <div class="popup-head">
          <span class="popup-ring" aria-hidden="true"></span>
          <svg viewBox="0 0 100 100" aria-hidden="true" class="popup-ico">
            <path d="M50 12 L90 82 Q93 88 86 88 L14 88 Q7 88 10 82 Z" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>
            <rect x="46.5" y="34" width="7" height="26" rx="3.5" fill="#fff"/>
            <circle class="popup-dot" cx="50" cy="72" r="4.5" fill="#fff"/>
          </svg>
        </div>
        <p id="popup-title" class="popup-text">${VP.config.popupMensagem}</p>
        <button type="button" class="popup-close" aria-label="Fechar aviso">×</button>
      </div>`;
    el.addEventListener('click', e => { if (e.target === el || e.target.closest('.popup')) fechar(); });
    document.body.appendChild(el);
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', aoTeclar);
    el.querySelector('.popup-close').focus();
  }

  VP.features = VP.features || {};
  VP.features.popup = { abrir, fechar };
})(window.VP = window.VP || {});
