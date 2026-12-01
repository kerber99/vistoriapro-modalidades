/*
  Página de uma modalidade (#/<id>).
  Topo: dois painéis recolhíveis ("Modalidade Antiga" e "Nova modalidade") ou, quando o conteúdo só tem
  `texto` (ex.: Treinamento), ícone + texto + botões. Base: "Como se realiza…", vídeo e botão Voltar.
  Os textos vêm de data/conteudo.js; o comportamento de expandir/recolher fica em js/features/panels.js.
*/
(function (VP) {
  'use strict';

  // Os dois painéis começam recolhidos; para já abrir expandidos, troque para true.
  const ABRIR_EXPANDIDOS = false;

  function painel(m, cls, titulo, texto, alinhamento) {
    const { esc, md, asset } = VP;
    return `
      <section class="panel ${cls}${ABRIR_EXPANDIDOS ? ' open' : ''}">
        <button type="button" class="pill" id="pill-${cls}" aria-expanded="${ABRIR_EXPANDIDOS}" aria-controls="corpo-${cls}">
          <span class="ttl">${titulo}</span>${VP.SETA}
        </button>
        <div class="pbox"><div class="pbox-in">
          <div class="pcontent" id="corpo-${cls}" role="region" aria-labelledby="pill-${cls}">
            <div class="pic">${VP.icone('detail', m.id, 450, 750, '(max-width: 760px) 150px, 240px', 'width="240" height="240" loading="lazy"')}<div class="nm">${esc(m.nome)}</div></div>
            <div class="ptxt ${alinhamento === 'j' ? 'j' : 's'}">${md(texto)}</div>
          </div>
        </div></div>
      </section>`;
  }

  function videoHtml(m) {
    const { esc, pos } = VP;
    const id = VP.config.videoId;
    return `
      <p class="a t watch" style="${pos(283, 254.9, 800)};--fs:31.47">Assista nossos conteúdos no Youtube</p>
      <div class="a video" style="${pos(124.5, 310.8, 1115)};height:calc(626.7 * var(--u))">
        <button type="button" class="yt-facade" data-video="${id}" aria-label="Reproduzir vídeo: ${esc(m.nome)}">
          <img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="" loading="lazy"
               onerror="if(!this.dataset.f){this.dataset.f=1;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'}">
          <span class="yt-play" aria-hidden="true"></span>
          ${VP.ehHttp ? '' : '<span class="yt-note">Para assistir aqui na página, abra o site pelo arquivo <b>abrir-site.bat</b>. Clique para ver no YouTube.</span>'}
        </button>
      </div>`;
  }

  VP.views = VP.views || {};
  VP.views.detail = function (m) {
    const { esc, pos, md, asset } = VP;
    const c = (VP.conteudo || {})[m.id] || {};
    const botoes = c.botoes || [];

    const aba = `
      <div class="a tab navy" style="${pos(333.9, 0, 698.3)};height:calc(172.7 * var(--u))">
        <a class="a logo-link" style="${pos(140.6, 47.7, 417)}" href="#/" aria-label="VistoriaPro - início"><img src="${asset('logo-white.png')}" alt="VistoriaPro" width="688" height="140"></a>
      </div>`;

    const topo = c.antiga
      ? `<div class="flow">
           <div class="hdr">${aba}</div>
           <div class="panels">
             ${painel(m, 'antiga', 'Modalidade Antiga', c.antiga, (c.alinhar || [])[0])}
             ${painel(m, 'nova', 'Nova modalidade', c.nova, (c.alinhar || [])[1])}
           </div>
         </div>`
      : `<div class="stage" style="--h:${botoes.length ? 1064 : 900}">
           ${aba}
           <div class="a d-icon" style="${pos(154.5, 321.35, 250)}">${VP.icone('detail', m.id, 450, 750, '(max-width: 760px) 160px, 250px', 'width="250" height="250"')}</div>
           <div class="a t detail-name" style="${pos(128.6, 573.6, 301.1)};--fs:36.3">${esc(m.nome)}</div>
           <div class="a ptxt s" style="${pos(529.6, 292.8, 725.8)}">${md(c.texto || '')}</div>
           ${botoes.map((b, i) => `<a class="a btn-verde" style="${pos(i ? 684 : 107, 847, i ? 574 : 541)};height:calc(147 * var(--u))" href="${esc(/^(https?:|mailto:|tel:|\/)/.test(b.href) ? b.href : asset(b.href))}" target="_blank" rel="noopener"><span class="btn-txt">${esc(b.texto)}</span>${b.detalhe ? `<small class="btn-det">${esc(b.detalhe)}</small>` : ''}</a>`).join('')}
         </div>`;

    VP.app.innerHTML = `
      <section class="sec detail-sec">
        <h1 class="sr-only">${esc(m.nome)}: modalidade antiga e nova</h1>
        ${topo}
        <!-- Parte de baixo: "Como se realiza...", vídeo e botão voltar -->
        <!-- m.semVideo (data/modalidades.js): sem vídeo também some a faixa "Como se realiza…" (ela apresenta o vídeo);
             fica só o botão Voltar, num palco baixo -->
        <div class="stage" style="--h:${m.semVideo ? 190 : 1176}">
          ${m.semVideo ? '' : `<div class="a cta" style="${pos(128.5, 0, 1113)};height:calc(202 * var(--u))">
            <div class="a t c1" style="${pos(0, 38.3, 1113)};--fs:48.68;position:absolute">Como se realiza a nova vistoria na</div>
            <div class="a t c2" style="${pos(0, 82.9, 1113)};--fs:69.73;position:absolute">modalidade de segurança?</div>
          </div>
          ${videoHtml(m)}`}
          <a class="a back" style="${pos(498.6, m.semVideo ? 50 : 993, 368.8)}" href="#/">Voltar ao Início</a>
        </div>
      </section>
      ${VP.views.footer(69, 639)}`;
    document.title = `${m.nome} | VistoriaPro`;
    VP.features.footerTyping.start();           // animação de entrada do rodapé
  };
})(window.VP = window.VP || {});
