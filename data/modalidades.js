/*
  Lista das modalidades exibidas na home (grade de ícones).

  Campos:
    id      → usado na rota (#/<id>), no nome do ícone (assets/icons/home/<id>.png e icons/detail/<id>.png)
              e como chave dos textos em data/conteudo.js
    nome    → nome exibido
    ix, iy  → posição do ícone na grade (unidades do design do Canva: página de 1366 px de largura)
    is      → tamanho do ícone (lado)
    lx, ly, lw → posição e largura do rótulo (nome) sob o ícone
    plain   → true = rótulo sem sublinhado
    popup   → true = em vez de abrir uma página, mostra o pop-up de aviso ("não está mais em vigor")

  Para adicionar uma modalidade: inclua uma linha aqui, os 2 ícones em assets/icons/ e o texto em data/conteudo.js.
*/
window.VP = window.VP || {};

window.VP.modalidades = [
  { id: 'transferencia-fixa', nome: 'Transferência Fixa', ix: 170.89, iy: 67.38, is: 200, lx: 196.6, ly: 266.8, lw: 148.5 },
  { id: 'infracao-de-transito', nome: 'Infração de Trânsito', ix: 459.27, iy: 67.38, is: 200, lx: 473.1, ly: 266.8, lw: 167.1 },
  { id: 'revenda', nome: 'Revenda', ix: 713.32, iy: 67.38, is: 200, lx: 776.8, ly: 266.8, lw: 73.1 },
  { id: 'mera', nome: 'Mera', ix: 980.98, iy: 67.38, is: 200, lx: 1044.4, ly: 266.8, lw: 73.1 },

  { id: 'mera-sem-motor', nome: 'Mera sem Motor', ix: 170.89, iy: 351.68, is: 200, lx: 196.6, ly: 551.1, lw: 148.5 },
  { id: 'seguradora', nome: 'Seguradora', ix: 455.27, iy: 345.3, is: 208, lx: 473.1, ly: 551.1, lw: 167.1 },
  { id: 'financeira', nome: 'Financeira', ix: 713.32, iy: 351.68, is: 200, lx: 766.6, ly: 551.1, lw: 93.4 },
  { id: 'publico', nome: 'Público', ix: 980.98, iy: 351.68, is: 200, lx: 1044.4, ly: 551.1, lw: 73.1 },

  { id: 'pesado-10ton', nome: 'Pesado (10Ton +)', ix: 170.89, iy: 638.16, is: 200, lx: 196.6, ly: 837.6, lw: 148.5 },
  { id: 'infracao-pesada', nome: 'Infração Pesada', ix: 455.94, iy: 640.24, is: 200, lx: 471.6, ly: 839.7, lw: 168.6 },
  { id: 'pesado-45-99', nome: 'Pesado (4,5 a 9,9 Ton)', ix: 718.73, iy: 632.3, is: 200, lx: 754.6, ly: 837.6, lw: 117.5 },
  { id: 'autorizado-detran', nome: 'Autorizado Detran', ix: 980.98, iy: 638.16, is: 200, lx: 1000.3, ly: 839.6, lw: 161.4, plain: true, popup: true },

  { id: 'treinamento', nome: 'Treinamento', ix: 292.81, iy: 924.12, is: 200, lx: 306.7, ly: 1123.6, lw: 167.1 },
  { id: 'preparacao-leilao', nome: 'Preparação Leilão', ix: 594.27, iy: 924.12, is: 200, lx: 635.5, ly: 1123.6, lw: 117.5, plain: true },
  { id: 'cidade-sem-ecv', nome: 'Cidade sem ECV', ix: 904.3, iy: 917.7, is: 200, lx: 945.5, ly: 1128.9, lw: 117.5, plain: true, popup: true }
];

// Rótulos que quebram em duas linhas na home (como no design). Os demais usam só o `nome`.
window.VP.rotulosHome = {
  'transferencia-fixa': 'Transferência<br>Fixa',
  'mera-sem-motor': 'Mera sem<br>Motor',
  'pesado-10ton': 'Pesado<br>(10Ton +)',
  'pesado-45-99': 'Pesado (4,5 a<br>9,9 Ton)',
  'preparacao-leilao': 'Preparação<br>Leilão',
  'cidade-sem-ecv': 'Cidade<br>Sem ECV'
};
