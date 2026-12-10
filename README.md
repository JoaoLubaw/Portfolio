# Portfólio — João Lubawaski

Site pessoal estático (HTML, CSS e JavaScript puros, sem etapa de build), bilíngue (PT/EN).

## Estrutura

```
index.html                 estrutura da página (sem estilos nem lógica inline)
robots.txt, sitemap.xml    orientações para buscadores (domínio: joaolubawaski.com.br)
assets/images/             foto (WebP 1x/2x), ícones e og-image.jpg (prévia de links)
  shapes/                  formas SVG: manchas, pincelada, bordas, cantos
assets/cv/                 currículos em PDF (PT e EN)

css/
  main.css                 ponto de entrada: importa tudo na ordem certa
  base/                    tokens (cores, fontes), reset, tipografia, layout, animações
  components/              peças reutilizáveis (botões, chips)
  sections/                um arquivo por seção da página

js/
  main.js                  ponto de entrada: estado, renderização e eventos
  i18n/                    textos da interface: pt-BR.js e en.js
  data/                    conteúdo estruturado (projetos, experiência...)
  core/                    utilitários de DOM, i18n e restauração de rolagem
  sections/                templates que transformam os dados em HTML
  components/              comportamentos: cabeçalho, carrossel, arraste, revelação ao rolar
```

## Onde editar o conteúdo

| Quero mudar...                         | Arquivo                     |
| -------------------------------------- | --------------------------- |
| Textos fixos (hero, sobre, contato...) | `js/i18n/pt-BR.js` e `js/i18n/en.js` |
| Projetos                               | `js/data/projects.js`       |
| Experiência e formação                 | `js/data/experience.js`     |
| Tecnologias                            | `js/data/tech.js`           |
| Poemas da seção "Escritos" (só em PT)  | `js/data/poems.js`          |
| Cores e fontes                         | `css/base/variables.css`    |
| Formas (manchas, pincelada, bordas)    | `assets/images/shapes/*.svg` |

### Textos e traduções

Os textos ficam **só** em `js/i18n/`. O `index.html` não tem texto traduzível,
apenas a chave de cada um, para não existirem duas cópias que se desencontram:

```html
<h2 data-i18n="about.title"></h2>                         <!-- conteúdo -->
<button data-i18n-label="a11y.prev">←</button>             <!-- aria-label -->
<a data-i18n="hero.cv" data-i18n-href="hero.cvFile"></a>   <!-- endereço do link -->
```

A chave precisa existir em `pt-BR.js` e em `en.js`. Se faltar em um idioma, o
site usa o português e avisa no console do navegador.

Projetos, experiência e tecnologias guardam `pt` e `en` lado a lado no próprio
item, para não esquecer de traduzir ao adicionar um novo. Os poemas ficam só em
português, nas duas versões; o texto da seção em inglês avisa isso.

Enquanto o JavaScript não aplica os textos, a página fica invisível (por uma
fração de segundo em conexões lentas), para ninguém ver o menu vazio. Veja o
começo de `css/base/animations.css`.

## Formas SVG

Os arquivos de `assets/images/shapes/` são usados como **máscara CSS**
(`mask: url(...)`): o SVG define só o formato e a cor vem do CSS
(`background: var(--...)`). Por isso a cor do arquivo não importa.

- Para trocar uma forma, substitua o arquivo mantendo o nome.
- Formas que esticam (logo, pincelada, bordas, cartões) precisam de
  `preserveAspectRatio="none"` na tag `<svg>`.
- Tudo o que sair do `viewBox` é cortado: deixe uma folga se a forma tiver
  contorno grosso.

## SEO e prévia de links

O `<head>` tem título, descrição, `canonical` e as tags Open Graph, que geram a
prévia com foto ao colar o link no LinkedIn ou WhatsApp. Ao mudar o domínio,
atualize os endereços no `<head>`, em `robots.txt` e em `sitemap.xml`. A imagem
`assets/images/og-image.jpg` (1200×630) é uma captura do hero: refaça-a se ele
mudar.

## Formatação

O projeto tem `.editorconfig` e `.prettierrc.json` (2 espaços, aspas simples,
linhas de até 100 caracteres). Com a extensão Prettier no editor, basta salvar o
arquivo. Comentários de código ficam em inglês.

## Observação sobre o CSS

A ordem dos `@import` em `css/main.css` reproduz a cascata original. Se criar
um arquivo novo, adicione-o na posição correspondente à sua seção.
