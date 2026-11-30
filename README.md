# VistoriaPro — "O que mudou em cada modalidade?"

Landing page das vistorias de São Paulo (nova regulamentação do Detran-SP): uma home com a grade de modalidades e uma
página por modalidade, com os painéis recolhíveis **Modalidade Antiga** × **Nova modalidade**, vídeo e rodapé.

Site publicado: https://kerber99.github.io/vistoriapro-modalidades/
Design de origem (Canva): `DAHaoUFlB2s` (página de 1366 px de largura).

> **Vai mexer no código? Comece pelo [GUIA-DEV.md](GUIA-DEV.md)**: como rodar, "quero mudar X → qual arquivo",
> receitas passo a passo, checklist de teste, como publicar e problemas comuns.

**Sem build, sem framework, sem dependências de npm.** HTML + CSS + JavaScript puro. Funciona em qualquer hospedagem
estática (ou dentro de um app), e também abrindo o `index.html` direto do disco.

---

## Estrutura

```
GUIA-DEV.md           Passo a passo para o desenvolvedor (rodar, alterar, testar, publicar)
index.html            Casca da página: carrega os estilos, os dados e os scripts (nessa ordem)
assets/               Imagens e arquivos:
                        logo-color.png, logo-white.png        logos (topo claro / topo escuro e rodapé)
                        pill-compuletra-barra.png / -logo.png pílula verde do rodapé, em duas camadas (o logo sobe na animação)
                        icons/home/<id>.png + .webp + -300.webp      ícones da home (WebP é o usado; PNG é a reserva)
                        icons/detail/<id>.png + .webp + -450.webp    ícones das páginas de modalidade
                        passo-a-passo-aplicativo.pdf          PDF aberto pelo botão "Passo a Passo" do Treinamento
                        og-image.png, favicon-*.png, apple-touch-icon.png   prévia do link (WhatsApp) e ícones da aba/celular
css/
  base.css            Cores (variáveis), reset e o "palco" que escala o design (unidade --u)
  home.css            Topo azul e grade de ícones (hover + animação de entrada)
  detail.css          Página de modalidade: painéis recolhíveis, faixa "Como se realiza…", botões
  video.css           Capa do YouTube, player, cartão de aviso
  footer.css          Rodapé
  popup.css           Pop-up de aviso e animações
  responsive.css      Celular (<= 760px) e "reduzir movimento". Sempre por último
data/                 ← o que o time de conteúdo/produto edita
  config.js           Configuração (contêiner, pasta de assets, vídeo, mensagem do pop-up)
  modalidades.js      Lista das modalidades da home (id, nome). A ordem define a posição na grade
  conteudo.js         Textos de cada modalidade (antiga / nova), alinhamento e botões
js/
  utils.js            esc(), pos(), md(), asset(), SETA
  views/              Telas: footer.js, home.js, detail.js (cada uma devolve HTML)
  features/           Comportamentos: panels.js (expandir/recolher), video.js, popup.js, footer-typing.js (animação do rodapé)
  router.js           Roteador por hash (#/, #/<id>)
  main.js             Ponto de entrada: VP.init()
  dev-local.js        Só desenvolvimento local (redirecionamento file:// → localhost). Remover na integração
abrir-site.bat        Abre o site local (porta 8765) via servidor.ps1 — necessário para o YouTube tocar fora de http
servidor.ps1          Servidor estático mínimo para uso local no Windows
```

Todo o JavaScript vive no objeto global **`window.VP`** (sem `import`/`export`, para continuar funcionando em `file://`):

| Objeto | O que é |
| --- | --- |
| `VP.config` | Configuração (`data/config.js`) |
| `VP.modalidades`, `VP.rotulosHome` | Lista da home (`data/modalidades.js`) |
| `VP.conteudo` | Textos por modalidade (`data/conteudo.js`) |
| `VP.views.home / detail(m) / footer` | Funções que desenham as telas |
| `VP.features.panels / video / popup / footerTyping` | Comportamentos |
| `VP.router` | Roteador |
| `VP.init(opcoes)` | Monta a página |

---

## Rodar localmente

- **Windows:** dê dois cliques em `abrir-site.bat` (abre `http://localhost:8765`). O vídeo do YouTube **só toca em http/https**;
  abrindo o `index.html` direto do disco, aparece a capa com um link para o YouTube.
- **Qualquer sistema:** `npx serve .` ou `python -m http.server 8000` dentro da pasta.

---

## Tarefas comuns

### Mudar um texto
Edite `data/conteudo.js`. Formato: `**negrito**`, linha em branco = novo parágrafo, quebra simples = `<br>`.
O texto fica alinhado à esquerda (mais legível); para justificar, use `alinhar: ['j','j']` (painel antigo, painel novo).
Treinamento usa `texto` + `botoes: [{ texto, href, detalhe }]` (botões verdes; `detalhe` é a linha pequena abaixo, ex.: "PDF · 9 MB").

### Atualizar a partir do Canva
O Canva (`DAHaoUFlB2s`) é a fonte dos textos. Quando algo mudar lá: compare o texto da página da modalidade com o `antiga` / `nova`
dela em `data/conteudo.js`, copie só o que mudou, teste (`#/<id>`) e publique (GUIA-DEV, seção 6). Cada página do Canva corresponde
a uma chave de `data/conteudo.js` (o `id` em `data/modalidades.js`).

### Adicionar uma modalidade
1. Linha nova em `data/modalidades.js` (`id`, `nome`). A posição é automática: a grade (ícones por linha, espaçamentos) fica em `VP.config.grade`, em `data/config.js`.
2. Ícones `assets/icons/home/<id>.png` e `assets/icons/detail/<id>.png` (e, de preferência, as versões `.webp`: veja o GUIA-DEV, seção 3.2).
3. Texto em `data/conteudo.js` com a mesma chave `<id>`.

### Modalidade que só mostra aviso (pop-up)
Use `popup: true` na modalidade (como *Cidade sem ECV* e *Autorizado Detran*). A mensagem está em `VP.config.popupMensagem`.

### Trocar o vídeo
`videoId` em `data/config.js` (o Canva usa o mesmo vídeo em todas as páginas). Para um vídeo por modalidade,
adicione `videoId` em `data/conteudo.js` e leia em `js/views/detail.js` (`videoHtml`).

### Telefones, endereço, e-mail
`js/views/footer.js`.

---

## Como funciona o layout (importante antes de mexer no CSS)

O design foi feito em uma página de **1366 px**. Em telas largas, tudo **escala proporcionalmente**:

- `.stage` é um contêiner (`container-type: inline-size`) com `aspect-ratio: 1366 / var(--h)`.
- Dentro dele, `--u = 100cqw / 1366` equivale a "1 px do design".
- Elementos `.a` são posicionados de forma absoluta pelas variáveis `--x`, `--y`, `--w` (ver `VP.pos(x, y, w)`),
  que usam as medidas do Canva. Textos usam `.t` com `--fs` (tamanho da fonte em unidades do design).
- Os painéis das modalidades usam `.flow` (fluxo normal, altura automática), porque o texto tem tamanho variável.

No **celular (≤ 760 px)** (`css/responsive.css`): o topo azul da home continua em escala, a grade de ícones vira
**3 colunas** (ícones maiores, com espaço entre eles) e as páginas de modalidade e o rodapé viram uma **coluna** legível
(as unidades passam a ser `1px`).

O **topo azul da home** é um `.stage` de altura `--h:483` (em `js/views/home.js`). Ele foi encurtado (era 575) para que mais
ícones apareçam sem rolar a página; ao mudar a altura, mova junto o título e o subtítulo (`pos(0, y, 1366)`) para manter o espaçamento.

Expandir/recolher os painéis é só CSS (`grid-template-rows: 0fr → 1fr` em `.pbox`) — o JS só alterna a classe `open`.

---

## Integrar ao aplicativo da VistoriaPro

### Opção 1 — Incluir como está (mais simples)
Copie `css/`, `data/`, `js/` e `assets/` para o projeto e, na tela do app, coloque o contêiner e os mesmos `<link>`/`<script>`
do `index.html` (menos `js/dev-local.js`). Se os arquivos ficarem em outra pasta/URL:

```html
<script>window.VP = { autoInit: false };</script>   <!-- antes dos scripts, para iniciar manualmente -->
<!-- ... mesmos <script> do index.html ... -->
<script>
  VP.init({ appSelector: '#vistoriapro', assetsPath: '/static/vistoriapro/assets/' });
</script>
```

### Opção 2 — Dentro de um framework (React, Angular, Vue…)
- Use as funções de tela como renderizadores de HTML: `VP.views.home()` e `VP.views.detail(modalidade)` escrevem em `VP.app`.
- Se o app já tem roteador, **não use `js/router.js`**: chame `VP.views.detail(m)` ao entrar na rota da modalidade e
  `VP.features.popup.abrir()` para os avisos. Os links internos usam hash (`#/<id>`, `#/`): ajuste `href` em
  `home.js`, `detail.js` (botão Voltar e logo) se a rota do app for diferente.
- Alternativa mais isolada: exibir em um `<iframe src=".../index.html">`.

### Cuidados
- **Conflito de CSS:** os estilos são globais (`body`, `*`, `a`, `img`, classes curtas como `.a`, `.t`, `.pill`, `.back`).
  Em um app com CSS próprio, prefixe tudo com um escopo (ex.: `.vp { … }`) ou use iframe / Shadow DOM.
- **Fonte:** Montserrat via Google Fonts (`<link>` no `index.html`). Hospede localmente se o app não puder chamar o Google.
- **Vídeo:** usa a IFrame API do YouTube (`https://www.youtube.com/iframe_api`) e a capa vem de `i.ytimg.com`. Ajuste a CSP se houver.
- **Conteúdo dinâmico:** `VP.conteudo` pode ser preenchido por uma API antes do `VP.init()` (mesmo formato do `data/conteudo.js`).
- **Acessibilidade já tratada:** botões reais com `aria-expanded`, pop-up com foco preso e `Esc`, `prefers-reduced-motion`
  (as animações grandes são trocadas por fades curtos).
- **Links externos:** os botões do Treinamento (`data/conteudo.js`) abrem `loja.vistoriapro.com.br/download/` e o PDF
  `assets/passo-a-passo-aplicativo.pdf` (copie o PDF junto com a pasta `assets/`; o PDF atual tem ~9 MB, o que é pesado no celular: se
  puder, comprima e atualize o "9 MB" do `detalhe`).

---

## Acessibilidade e desempenho (já feitos)

- Ícones em WebP (menor no celular), com PNG de reserva; imagens com tamanho declarado e carregamento sob demanda.
- Toques de pelo menos 44 px nos telefones/e-mail do rodapé; fontes do rodapé e dos nomes dos ícones maiores no celular.
- Contraste mínimo (WCAG) nos verdes; anel de foco visível em links e botões; título (`h1`) em cada página e foco levado a ele ao navegar.
- Pré-visualização do link (Open Graph), cor do navegador no celular, favicon e versão (`?v=`) nos arquivos para atualizar o cache.
- Ao mudar o endereço do site, atualize `og:url` e `og:image` no `index.html`.

## Publicação

GitHub Pages a partir da branch `main` (pasta raiz). Cada `git push` republica em ~1–2 min.
**Antes de cada publicação, troque o `?v=` dos arquivos no `index.html`** (comando pronto no GUIA-DEV, seção 6); sem isso, quem já
visitou pode continuar vendo a versão antiga em cache.
