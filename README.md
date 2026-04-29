# PEE Ceará Front-end

Portal institucional do Plano Estadual de Educação do Ceará, construído em Angular, com navegação por rotas, páginas de conteúdo, relatórios, diagnóstico, arquivos, lives, FAQ e área de participação social.

## Visão geral

Este projeto entrega a interface pública do portal do PEE Ceará. A aplicação foi estruturada como SPA, com renderização client-side, conteúdo institucional organizado por seções e deploy estático por Nginx.

O portal destaca:

- página inicial com atalhos para as áreas principais;
- seção "Fique por dentro" com páginas temáticas e metodologia por etapas;
- páginas de relatórios, diagnóstico, lives, FAQ e opinião;
- recursos de acessibilidade com ajuste de fonte, alto contraste e integração com VLibras;
- assets locais para imagens e documentos PDF.

## Stack utilizada

- Angular 21
- TypeScript 5
- SCSS
- Angular Router
- Vitest
- Docker
- Nginx

## Funcionalidades principais

- navegação por rotas sem recarregamento completo da página;
- layout institucional responsivo;
- componentes reutilizáveis para cards, breadcrumbs, hero interno e modal;
- menu mobile com controle de abertura e fechamento fora do clique;
- página de relatórios com abertura de conteúdo em modal;
- persistência de preferências de acessibilidade em `localStorage`;
- carregamento do plugin VLibras para apoio à acessibilidade.

## Rotas do projeto

Rotas principais identificadas na aplicação:

- `/`
- `/fique-por-dentro`
- `/fique-por-dentro/sobre-pee`
- `/fique-por-dentro/estrutura-pee`
- `/fique-por-dentro/diretrizes-pee`
- `/fique-por-dentro/metodologia`
- `/fique-por-dentro/metodologia/etapa-1`
- `/fique-por-dentro/metodologia/etapa-2`
- `/fique-por-dentro/metodologia/etapa-3`
- `/fique-por-dentro/metodologia/etapa-4`
- `/relatorio`
- `/diagnostico`
- `/arquivos`
- `/live`
- `/opiniao`
- `/faq`

## Arquitetura de front-end

O projeto segue uma organização simples e escalável:

- `src/app/components`: componentes reutilizáveis da interface;
- `src/app/pages`: páginas e fluxos por rota;
- `src/app/pages/fiquepordentro`: agrupamento das páginas do núcleo editorial "Fique por dentro";
- `src/assets`: imagens e arquivos estáticos;
- `src/styles`: organização global do SCSS por camadas de layout, componentes, páginas, contraste e responsividade;
- `src/environments`: configurações por ambiente.

A aplicação utiliza componentes standalone do Angular, o que reduz acoplamento de módulos e simplifica a evolução da base.

## Requisitos para rodar localmente

- Node.js compatível com Angular 21
- npm 11 ou compatível com o `package-lock.json`

## Instalação

```bash
npm install
```

## Execução em desenvolvimento

```bash
npm start
```

A aplicação sobe localmente em `http://localhost:4200`.

## Scripts disponíveis

```bash
npm start
npm run build
npm run build:dev
npm run build:staging
npm run build:production
npm run watch
npm test
```


## Build para produção

```bash
npm run build:production
```

Os artefatos são gerados em `dist/pee-site-front/browser`.

## Deploy com Docker

O repositório já inclui `Dockerfile` e configuração Nginx para servir a aplicação como conteúdo estático.

Exemplo de build da imagem:

```bash
docker build -t pee-site-front --build-arg ENV=production .
```

Exemplo de execução:

```bash
docker run --rm -p 8080:8080 pee-site-front
```

Observação importante: o `Dockerfile` expõe a porta `8080`, enquanto o arquivo `nginx/default.conf` está configurado para `listen 80`. Esse alinhamento deve ser revisado antes de publicar a imagem em produção.

## Acessibilidade

O projeto já contempla iniciativas importantes de acessibilidade:

- barra de acessibilidade com controle de tamanho de fonte;
- modo de alto contraste persistido no navegador;
- ponto de ancoragem principal no conteúdo;
- integração com VLibras.

## Estrutura resumida

```text
src/
  app/
    components/
    pages/
  assets/
    arquivos/
    img/
  environments/
  styles/
```

