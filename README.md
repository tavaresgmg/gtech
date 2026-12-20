# GTech

Sites, aplicativos e sistemas sob medida, desenvolvidos por [Guilherme Tavares](https://github.com/tavaresgmg) em Goiânia.

[Visitar o site](https://gtechgo.com/) · [Ver projetos](https://gtechgo.com/#projetos) · [Execução local](#execução-local) · [Palestras e encontros](https://gtechgo.com/sobre/#momentos)

[![Página inicial da GTech com a ilustração do lobo-guará](docs/images/overview.webp)](https://gtechgo.com/)

## O que experimentar

- **Cardápios interativos.** Monte um pedido, escolha os adicionais e confira o total nos [exemplos de hamburgueria e pizzaria](https://gtechgo.com/#exemplos).
- **Aplicativo do DevFest Cerrado.** Veja as [telas e os resultados do evento](https://gtechgo.com/#devfest). O [código do app](https://github.com/tavaresgmg/devfest-cerrado-2026) fica em um repositório próprio.
- **Galeria de eventos.** Abra uma foto e navegue por toque, botões ou teclado. O mesmo componente exibe as telas do aplicativo.

## Execução local

Use Node.js 22 e npm. Na raiz do projeto, execute os comandos abaixo.

```sh
npm ci
npm run dev
```

Para testar a versão estática, execute `npm run build` e depois `npm run preview`. A saída fica em `dist/`.

## Guia do código

| Arquivo | Responsabilidade |
| --- | --- |
| [src/pages](src/pages) | Páginas, rotas de serviços e mapa do site |
| [src/business.ts](src/business.ts) | Dados da empresa, serviços e contato |
| [src/components/Header.astro](src/components/Header.astro) | Menu móvel e retorno do cabeçalho ao rolar para cima |
| [src/components/Moments.astro](src/components/Moments.astro) | Ordem, legendas e imagens responsivas dos eventos |
| [src/components/GalleryDialog.astro](src/components/GalleryDialog.astro) | Visualização ampliada e navegação das fotos e telas |
| [src/metrics.ts](src/metrics.ts) | Preferências de privacidade e métricas no domínio de produção |

O site usa Astro e TypeScript. O Cloudflare Pages publica os arquivos estáticos. As métricas do Google Analytics e do PostHog dependem da escolha do visitante.
