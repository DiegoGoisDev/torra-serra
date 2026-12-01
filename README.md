# Torra Serra · landing page

Landing page da Torra Serra, café de altitude. Vite sem framework (HTML, CSS e JS puros), GSAP só na entrada do hero.

- **Hero**: a cena do kit Zênite (`arquivos/`), com os três pacotes da marca flutuando entre nuvens em camadas,
  parallax do cursor, entrada animada e a saída em que a câmera desce para dentro da nuvem.
- **Identidade**: a dos mockups (`Mockups de Café.html`): verde da serra, café preto, kraft, mostarda e creme;
  Bricolage Grotesque nos títulos, Inter nos textos, IBM Plex Mono nos rótulos.
- **Estrutura das seções**: inspirada na referência (`Referencias/`): título editorial centrado, cartões, painel de
  destaque e o nome gigante no rodapé.

## Rodar

```bash
npm install
npm run dev       # http://localhost:5190
npm run build     # gera dist/ (sobe em qualquer hospedagem estática, inclusive numa subpasta)
npm run preview
```

## Estrutura

```
index.html              <head> e a ordem das seções (<!-- @secao nome -->)
vite.config.js          plugin que troca cada @secao por src/sections/<nome>.html
public/
  favicon.svg           a serra da marca
  img/sacos.webp        os três pacotes (recorte com fundo transparente)
  img/nuvem-*.webp      as nuvens do kit
src/
  main.js               ordem de inicialização
  styles/
    site.css            folha única (por @import), ligada no <head>
    fonts.css           fontes (Fontsource, licença OFL)
    tokens.css          cores em papéis, tipos, tamanhos, espaçamentos
    base.css            reset, botão, grão de filme
    componentes.css     seção, caixa, rótulo, títulos, linha de dados, pacote em CSS, revelação na rolagem
  sections/             uma seção por arquivo (HTML + CSS com o mesmo nome)
    nav                 barra de links (some ao descer, volta ao subir)
    hero                a cena em camadas
    origem              "Três origens de Minas" e a linha de dados
    cafes               os três cafés, com os pacotes desenhados em CSS
    cardapio            o cardápio do mockup
    levar               copo e tela do app (os botões funcionam, mas não fazem pedido)
    visite              chamada final, informações da loja e rodapé
  motion/               um módulo por comportamento (cada um explica o que faz no cabeçalho)
    revelar.js          [data-revelar]: o elemento sobe e aparece ao entrar na tela
    pedido.js           a tela demonstrativa do app
    (os outros vêm do kit: palco, nuvens, entrada, hud, ilha, letras, nav, grao)
```

## Personalizar

- **Textos, preços e links**: no HTML de cada seção em `src/sections/`. O que ainda falta está marcado com
  `[preço]` ou `[preencher ...]` (classe `.preencher`).
- **Cores**: só em `src/styles/tokens.css` (e a cor da primeira tela no script do `<head>` do `index.html`).
- **Seção nova**: crie `src/sections/<nome>.html` e `<nome>.css`, importe a folha em `site.css` e ponha
  `<!-- @secao nome -->` no `index.html`. Use `.secao`, `.caixa`, `.rotulo`, `.titulo` e `data-revelar`.
- **A imagem do hero**: troque `public/img/sacos.webp` e o `<img class="ilha__img">` em `hero.html` (`src`,
  `width`, `height`, `alt`) e o preload no `index.html`. Para uma ilha nova (uma fazenda de café em miniatura, por
  exemplo), siga `arquivos/receitas/LEIA.md` e passe a imagem pelo `arquivos/fonte/camadas.mjs`.
- O guia completo do motor do hero (regras de movimento, celular, como checar) está no `CLAUDE.md`, escrito para a
  demo original (Zênite).

Movimento reduzido (`prefers-reduced-motion`) é respeitado: sem deriva, parallax, entrada, saída ou revelação.
