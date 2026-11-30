/*
  Lista das modalidades exibidas na home (grade de ícones).
  A ORDEM da lista define a posição: preenche a grade da esquerda para a direita, linha por linha.
  Quantos ícones por linha e os espaçamentos ficam em VP.config.grade (data/config.js).

  Campos:
    id       → usado na rota (#/<id>), no nome do ícone (assets/icons/home/<id>.png e icons/detail/<id>.png)
               e como chave dos textos em data/conteudo.js
    nome     → nome exibido
    tamanho  → (opcional) lado do ícone em unidades do design de 1366 px; padrão 200
    plain    → (opcional) true = rótulo sem sublinhado
    popup    → (opcional) true = em vez de abrir uma página, mostra o pop-up de aviso ("não está mais em vigor")
    semVideo → (opcional) true = a página não mostra o vídeo do YouTube nem a faixa azul "Como se realiza…" (hoje: Pesado 10Ton +, Pesado 4,5 a 9,9 Ton e Infração Pesada). Para voltar com o vídeo, apague este campo

  Para adicionar uma modalidade: inclua uma linha aqui, os 2 ícones em assets/icons/, o texto em data/conteudo.js
  e, se a última linha da grade ficar cheia, ajuste VP.config.grade.linhas.
*/
window.VP = window.VP || {};

window.VP.modalidades = [
  { id: 'transferencia-fixa', nome: 'Transferência Fixa' },
  { id: 'infracao-de-transito', nome: 'Infração de Trânsito' },
  { id: 'revenda', nome: 'Revenda' },
  { id: 'mera', nome: 'Mera' },

  { id: 'mera-sem-motor', nome: 'Mera sem Motor' },
  { id: 'seguradora', nome: 'Seguradora', tamanho: 208 },
  { id: 'financeira', nome: 'Financeira' },
  { id: 'publico', nome: 'Público' },

  { id: 'pesado-10ton', nome: 'Pesado (10Ton +)', semVideo: true },
  { id: 'infracao-pesada', nome: 'Infração Pesada', semVideo: true },
  { id: 'pesado-45-99', nome: 'Pesado (4,5 a 9,9 Ton)', semVideo: true },
  { id: 'autorizado-detran', nome: 'Autorizado Detran', plain: true, popup: true },

  { id: 'treinamento', nome: 'Treinamento' },
  { id: 'preparacao-leilao', nome: 'Preparação Leilão', plain: true },
  { id: 'cidade-sem-ecv', nome: 'Cidade sem ECV', plain: true, popup: true }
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
