# Guia do desenvolvedor — por onde começar

Este guia é o passo a passo para **rodar, alterar, testar e publicar** a página. Para a visão geral e a integração ao app,
veja o [README.md](README.md).

> Resumo: é HTML + CSS + JavaScript puro, **sem instalar nada**. Edite os arquivos, recarregue o navegador.

---

## 1. Rodar na sua máquina (2 minutos)

```powershell
git clone https://github.com/kerber99/vistoriapro-modalidades.git
cd vistoriapro-modalidades
```

Depois, **um** dos jeitos:

| Sistema | Como |
| --- | --- |
| Windows | Dois cliques em `abrir-site.bat` (abre `http://localhost:8765`) |
| Qualquer um | `npx serve .` ou `python -m http.server 8000` e abra o endereço mostrado |

Por que um servidor? O **vídeo do YouTube só toca em http/https**. Abrindo o `index.html` direto do disco, tudo funciona,
menos o player (aparece a capa com um link para o YouTube).

Depois de editar um arquivo: **`Ctrl+F5`** no navegador (limpa o cache). Não há build nem "compilar".

---

## 2. "Quero mudar X" → qual arquivo?

| Quero… | Arquivo | O que fazer |
| --- | --- | --- |
| Corrigir/atualizar um **texto** das modalidades | `data/conteudo.js` | Edite o texto da modalidade (antiga/nova) |
| Mudar **valor, procedimento, local** de uma modalidade | `data/conteudo.js` | Idem |
| Trocar o **vídeo** do YouTube | `data/config.js` | `videoId` (o código que vem depois de `v=` na URL) |
| **Esconder/mostrar o vídeo** (e a faixa azul "Como se realiza…") de uma modalidade | `data/modalidades.js` | `semVideo: true` na linha dela (hoje: os dois "Pesado" e "Infração Pesada"). Apague o campo para o vídeo voltar |
| Mudar a **mensagem do pop-up** | `data/config.js` | `popupMensagem` |
| Fazer uma modalidade **só mostrar o aviso** (pop-up) | `data/modalidades.js` | Coloque `popup: true` na linha dela |
| **Adicionar** uma modalidade | `data/modalidades.js` + `data/conteudo.js` + `assets/icons/` | Ver seção 3 |
| Mudar **telefones, endereço, e-mail** | `js/views/footer.js` | Edite o HTML do rodapé |
| Mudar os **botões verdes** do Treinamento | `data/conteudo.js` | `botoes` da modalidade `treinamento`. `href` pode ser link completo ou um arquivo de `assets/` |
| Trocar o **PDF do passo a passo** do aplicativo | `assets/passo-a-passo-aplicativo.pdf` | Substitua o arquivo mantendo o mesmo nome |
| Mudar a **altura do topo azul** da home | `js/views/home.js` | `--h:483` do primeiro `.stage` e os `y` do título/subtítulo (mova-os junto) |
| Mudar **espaçamento/colunas da grade** de ícones | `data/config.js` (desktop) e `css/responsive.css` (celular) | `grade` (`passoX`, `passoY`, `topoY`, `linhas`); no celular, `gap` e `repeat(3, 1fr)` |
| Mudar as **cores** | `css/base.css` | Variáveis em `:root` (`--navy`, `--blue`, `--green-*`…) |
| Mudar cor dos botões **Antiga (vermelho)** / **Nova (verde)** | `css/detail.css` | `.panel.antiga .pill` / `.panel.nova .pill` |
| Fazer os painéis já **abrirem expandidos** | `js/views/detail.js` | `ABRIR_EXPANDIDOS = true` |
| Mudar a **animação do rodapé** (logo sobe + digitação) | `js/features/footer-typing.js` | Tempos no objeto `TEMPOS` (ms por letra, pausas). Estilo em `css/footer.css` |
| Mudar **animações** (hover, entrada, pop-up) | `css/home.css`, `css/detail.css`, `css/popup.css` | Procure por `transition` e `@keyframes` |
| Mudar o visual no **celular** | `css/responsive.css` | Bloco `@media (max-width: 760px)` |
| Trocar **logo/imagens** | `assets/` | Substitua o arquivo mantendo o mesmo nome |
| Mudar um **link** (botão, voltar, logo) | `js/views/detail.js` ou `js/views/home.js` | Atributos `href` |

---

## 3. Receitas passo a passo

### 3.1 Editar o texto de uma modalidade
1. Abra `data/conteudo.js` e localize a modalidade pelo `id` (ex.: `"revenda"`).
2. Edite `antiga` (painel rosa) e/ou `nova` (painel verde).
3. Formatação do texto: `**negrito**`, linha em branco = novo parágrafo, `\n` simples = quebra de linha.

```js
"revenda": {
  "antiga": "**Modalidade:** Vistoria de Identificação Veicular\n\n**Local que era feito:** ...",
  "nova":   "**Tipo:** Segurança Veicular\n\n**Valor:** Conforme tabela vigente do Detran-SP. ..."
  // opcional: "alinhar": ["j", "j"]  → justifica o texto dos painéis (padrão: à esquerda)
}
```
4. Salve, `Ctrl+F5`, abra `#/revenda` e clique nos dois botões coloridos para conferir.

> Cuidado com aspas e vírgulas: um erro de sintaxe em `conteudo.js` deixa as páginas sem texto. O console do navegador (F12) mostra a linha do erro.

### 3.1.1 O Canva mudou: como sincronizar
O Canva (`DAHaoUFlB2s`, página por modalidade) é a fonte dos textos. Para cada página alterada: abra a chave da modalidade em
`data/conteudo.js`, compare campo a campo (**Tipo, Modalidade, Local, Valor, Procedimento**) e troque só o que mudou, mantendo o padrão
`**Campo:** texto` separado por linha em branco. Depois siga o checklist (seção 5) e publique (seção 6).

### 3.2 Adicionar uma nova modalidade
1. `data/modalidades.js`: copie uma linha existente e mude `id` (sem espaços/acentos, ex.: `"minha-modalidade"`) e `nome`.
   A posição é automática (a ordem da lista preenche a grade). Se a última linha ficar cheia, ajuste `grade.linhas` em `data/config.js`
   (ex.: `[4, 4, 4, 4]` ou `[4, 4, 4, 3, 1]`); `passoX`/`passoY` mudam os espaçamentos.
2. Ícones, em **PNG** (obrigatório) e, de preferência, **WebP** (mais leve; se faltar, o site usa o PNG sozinho):
   - `assets/icons/home/<id>.png` (600 px) + `<id>.webp` (600 px) + `<id>-300.webp` (300 px, usado no celular);
   - `assets/icons/detail/<id>.png` (750 px) + `<id>.webp` (750 px) + `<id>-450.webp` (450 px).
   Para gerar os WebP a partir do PNG (precisa do ffmpeg):
   ```powershell
   ffmpeg -i <id>.png -c:v libwebp -quality 82 <id>.webp
   ffmpeg -i <id>.png -vf scale=300:300 -c:v libwebp -quality 82 <id>-300.webp   # detail: scale=450:450 e <id>-450.webp
   ```
3. `data/conteudo.js`: crie a chave `"minha-modalidade"` com `antiga` e `nova` (`alinhar` é opcional).
4. Abra `#/minha-modalidade` para testar.

### 3.3 Mexer no CSS sem quebrar o layout
O design é **proporcional**: tudo é medido em `calc(N * var(--u))`, onde `--u` é "1 px do design de 1366 px" e escala com a tela.

- Em telas largas, **mantenha o padrão** `calc(N * var(--u))`; não use `px` fixos, ou o item não acompanha a tela.
- Para mover/dimensionar um elemento, use os valores `x, y, largura` (função `VP.pos(x, y, w)` nos arquivos `js/views/`).
- No celular (≤ 760 px) as páginas de modalidade viram uma coluna normal, em `px` (veja `css/responsive.css`).
- A ordem dos `<link>` no `index.html` importa: **`responsive.css` sempre por último**.

### 3.4 Um vídeo diferente por modalidade (hoje é um só)
1. Em `data/conteudo.js`, adicione `"videoId": "XXXXXXXXXXX"` na modalidade.
2. Em `js/views/detail.js`, na função `videoHtml(m)`, troque `const id = VP.config.videoId;` por
   `const id = ((VP.conteudo || {})[m.id] || {}).videoId || VP.config.videoId;`.

---

## 4. Como o código está organizado (mapa mental)

```
index.html  →  carrega CSS, data/*.js e js/*.js
data/       →  os DADOS (o que aparece)                      ← mexa aqui na maioria das vezes
js/views/   →  funções que montam o HTML de cada tela (home, detail, footer)
js/features/→  comportamentos (painéis expandir/recolher, vídeo, pop-up)
js/router.js→  decide qual tela mostrar pela URL (#/, #/<id>)
js/main.js  →  VP.init(): liga tudo
css/        →  estilos por área
```

Fluxo ao abrir `#/revenda`: `router.js` acha `revenda` em `VP.modalidades` → chama `VP.views.detail(m)` → ela lê o texto em
`VP.conteudo['revenda']` e escreve o HTML em `VP.app` → `features/panels.js` cuida do clique nos botões.

Todo o JS fica no objeto global `window.VP` (sem `import`/`export`) para funcionar também em `file://`.
Ao criar um arquivo `.js` novo, siga o mesmo padrão (`(function (VP) { ... })(window.VP = window.VP || {});`) e adicione o
`<script>` no `index.html` **antes** de `js/main.js`.

---

## 5. Antes de enviar uma alteração (checklist)

Abra `http://localhost:8765` (ou o endereço do seu servidor) e confira:

- [ ] **Home:** os 15 ícones aparecem; passar o mouse anima; sem imagem quebrada.
- [ ] **Uma página de modalidade:** os botões **Modalidade Antiga** e **Nova modalidade** abrem e fecham, com animação.
- [ ] **Treinamento:** "Passo a Passo" abre o PDF e o outro botão abre a loja (`loja.vistoriapro.com.br/download/`).
- [ ] **Rodapé:** ao abrir qualquer página, o logo sobe para dentro da pílula e "Uma solução Compuletra" é digitado.
- [ ] **Cidade sem ECV** e **Autorizado Detran:** abrem o pop-up; fecha com o X, clicando e com `Esc`.
- [ ] **Vídeo:** clicar na capa toca (em http/https).
- [ ] **Celular:** `F12` → ícone de celular (largura ~390 px): sem rolagem lateral, textos legíveis.
- [ ] **Console (F12):** sem erros em vermelho.

---

## 6. Enviar e publicar

> **Antes de publicar, troque a versão dos arquivos.** No `index.html`, os CSS e JS terminam em `?v=...`. Mudar esse número faz o
> celular baixar a versão nova (sem isso, quem já visitou pode ver a antiga em cache). Um comando que troca em todos de uma vez:
> ```powershell
> node -e "const f='index.html',fs=require('fs');fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace(/\?v=\w+/g,'?v='+Date.now().toString(36)))"
> ```

O site é publicado pelo **GitHub Pages** a partir da branch `main`. Cada push em `main` republica em 1–2 minutos
(https://kerber99.github.io/vistoriapro-modalidades/).

```powershell
git checkout -b minha-alteracao      # trabalhe em uma branch
# ... edite e teste ...
git add -A
git commit -m "Descreve o que mudou"
git push -u origin minha-alteracao   # abra um Pull Request para a main
```

Ao integrar ao app da VistoriaPro, siga a seção **"Integrar ao aplicativo"** do [README.md](README.md).

---

## 7. Problemas comuns

| Sintoma | Causa provável / solução |
| --- | --- |
| Mudei o arquivo e nada mudou | Cache: `Ctrl+F5`. Confirme que está editando o arquivo certo (`data/conteudo.js`, não uma cópia) |
| Página abre em branco | Erro de sintaxe em algum `.js` (vírgula/aspas). Veja o Console (F12) |
| Texto de uma modalidade sumiu | Chave de `conteudo.js` diferente do `id` em `modalidades.js` (precisam ser **idênticos**) |
| Imagem quebrada | Nome do arquivo ≠ `id`, ou `assetsPath` errado em `data/config.js` |
| Vídeo não toca / "Erro 153" | Página aberta por `file://`. Use `abrir-site.bat` ou um servidor (http/https) |
| Pop-up não abre | Falta `popup: true` na modalidade em `data/modalidades.js` |
| Layout "estranho" depois de mexer no CSS | Usou `px` fixo em vez de `calc(N * var(--u))`, ou mudou a ordem dos `<link>` |
| Estilo do app e da página se misturam | CSS global: use escopo, iframe ou Shadow DOM (ver README → Cuidados) |
