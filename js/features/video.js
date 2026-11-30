/*
  Vídeo das páginas de modalidade. A página mostra só a capa (rápida e sem rastreadores); ao clicar:
   1) se existir o arquivo local (VP.config.videoLocal), toca ele — funciona em qualquer situação;
   2) senão carrega o player do YouTube (IFrame API) — só funciona com a página em http/https;
   3) se falhar, mostra um cartão com o botão "Assistir no YouTube" (nunca o "Erro 153" do YouTube).
*/
(function (VP) {
  'use strict';

  // Confere se o MP4 local existe (carrega só os metadados; desiste em 3 s).
  function temVideoLocal() {
    return new Promise(resolve => {
      const v = document.createElement('video');
      const fim = ok => { v.onloadedmetadata = v.onerror = null; v.removeAttribute('src'); v.load(); resolve(ok); };
      v.preload = 'metadata';
      v.onloadedmetadata = () => fim(true);
      v.onerror = () => fim(false);
      setTimeout(() => fim(false), 3000);
      v.src = VP.config.videoLocal;
    });
  }

  // Carrega a IFrame API do YouTube uma única vez.
  let ytApi = null;
  function carregarYT() {
    if (ytApi) return ytApi;
    ytApi = new Promise((resolve, reject) => {
      if (window.YT && window.YT.Player) return resolve();
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = reject;
      window.onYouTubeIframeAPIReady = resolve;
      document.head.appendChild(s);
      setTimeout(reject, 10000);
    });
    ytApi.catch(() => { ytApi = null; });
    return ytApi;
  }

  function avisoVideo(box, id, motivo) {
    const dica = motivo === 'arquivo'
      ? 'O YouTube não permite tocar o vídeo com a página aberta direto do computador. Abra o site pelo arquivo <b>abrir-site.bat</b> para assistir aqui, ou assista no YouTube.'
      : 'Não foi possível carregar o vídeo aqui. Você pode assistir direto no YouTube.';
    box.innerHTML = `
      <div class="yt-fallback" role="alert">
        <p>${dica}</p>
        <a class="yt-btn" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Assistir no YouTube</a>
      </div>`;
  }

  async function tocar(btn) {
    const box = btn.closest('.video'), id = btn.dataset.video;

    // 1) MP4 local
    if (await temVideoLocal()) {
      const v = document.createElement('video');
      v.src = VP.config.videoLocal; v.controls = true; v.autoplay = true; v.playsInline = true;
      v.poster = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
      btn.replaceWith(v);
      v.play().catch(() => {});
      return;
    }
    // 2) YouTube (precisa de http/https)
    if (!VP.ehHttp) return avisoVideo(box, id, 'arquivo');
    try {
      await carregarYT();
      // Tenta tocar na hora (autoplay). Se o YouTube recusar (ex.: verificação anti-robô), recria o player sem
      // autoplay, mostrando o botão de play dele; só se isso também falhar aparece o cartão de aviso.
      const criar = autoplay => {
        const alvo = document.createElement('div');
        box.replaceChildren(alvo);
        new YT.Player(alvo, {
          width: '100%', height: '100%', videoId: id,
          playerVars: { autoplay: autoplay ? 1 : 0, rel: 0, modestbranding: 1, playsinline: 1, origin: location.origin },
          events: {
            onReady: ev => { if (autoplay) ev.target.playVideo(); },
            onError: ev => {
              console.warn('YouTube erro', ev.data, autoplay ? '(vai tentar sem autoplay)' : '');
              autoplay ? criar(false) : avisoVideo(box, id, 'erro');
            }
          }
        });
      };
      criar(true);
    } catch (err) {
      console.warn('YouTube API indisponível', err);
      avisoVideo(box, id, 'erro');          // API bloqueada/sem internet
    }
  }

  VP.features = VP.features || {};
  VP.features.video = {
    init(app) {
      app.addEventListener('click', e => {
        const btn = e.target.closest('.yt-facade');
        if (!btn || btn.dataset.busy) return;
        btn.dataset.busy = '1';
        tocar(btn);
      });
    }
  };
})(window.VP = window.VP || {});
