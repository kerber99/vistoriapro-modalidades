/*
  Configuração geral da página. Tudo que costuma mudar ao integrar ao aplicativo fica aqui.
  Pode ser sobrescrito antes do VP.init(), ex.: VP.init({ assetsPath: '/static/vistoriapro/' }).
*/
window.VP = window.VP || {};

window.VP.config = {
  // Elemento onde a página é montada (seletor CSS). No app, aponte para o contêiner da tela.
  appSelector: '#app',

  // Pasta (com "/" no final) onde ficam logo, ícones e pill. Troque se hospedar os arquivos em outro lugar.
  assetsPath: 'assets/',

  // Vídeo do YouTube mostrado em todas as páginas de modalidade (o Canva usa o mesmo vídeo em todas).
  videoId: '5wohToD3Ti8',

  // Opcional: MP4 local. Se o arquivo existir, toca daqui (funciona até abrindo o HTML direto do disco).
  videoLocal: 'assets/video.mp4',

  // Grade de ícones da home. As posições são calculadas aqui (não há coordenadas por modalidade):
  //  linhas   → quantos ícones em cada linha, na ordem de data/modalidades.js (linha incompleta fica centralizada)
  //  centroX  → centro horizontal da grade;  passoX → distância entre os centros de duas colunas
  //  topoY    → centro vertical da 1ª linha;  passoY → distância entre os centros de duas linhas
  //  (unidades do design de 1366 px de largura)
  grade: { linhas: [4, 4, 4, 3], centroX: 683, passoX: 270, topoY: 167.4, passoY: 285.5 },

  // Mensagem do pop-up das modalidades com `popup: true` (ver data/modalidades.js).
  popupMensagem: 'Está modalidade<br>não está mais em vigor'
};
