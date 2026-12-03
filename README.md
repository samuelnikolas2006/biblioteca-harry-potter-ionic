# Biblioteca de Livros de Harry Potter — Ionic + Angular

Aplicativo mobile desenvolvido para a **Lista de Exercícios 2 — Revisão da Segunda Avaliação de MOBILE**.

A aplicação consome a [PotterAPI](https://potterapi-fedeperin.vercel.app/) e apresenta os livros da saga Harry Potter em uma lista. Ao tocar em um livro, um card Ionic exibe título, ano de publicação e capa.

<p>
  <img src="docs/lista.png" width="260" alt="Lista de livros com título e ano">
  <img src="docs/detalhes.png" width="260" alt="Card com detalhes do livro selecionado">
  <img src="docs/inicial.png" width="260" alt="Tela inicial antes da busca">
</p>

## Demonstração online

A versão web pode ser testada em: **https://samuelnikolas2006.github.io/biblioteca-harry-potter-ionic/**

## Funcionalidades

- Botão com o texto exato **“Buscar Livros”** — a consulta à API só acontece quando ele é tocado;
- listagem dos livros com **apenas título e ano** (o ano é extraído do campo `releaseDate`);
- ao tocar em um item, um **card de detalhes** mostra título, ano e capa do livro;
- o card é atualizado ao selecionar outro livro e não aparece antes de uma seleção;
- indicador de carregamento durante a requisição;
- mensagem amigável de erro (com botão **Tentar novamente**).

## Capturas de tela

| Estado inicial | Lista carregada | Detalhes do livro |
| --- | --- | --- |
| ![Inicial](docs/inicial.png) | ![Lista](docs/lista.png) | ![Detalhes](docs/detalhes.png) |

As imagens estão na pasta [`docs/`](docs) e foram geradas a partir da aplicação em execução (viewport 390 × 844).

## Tecnologias

- **Ionic 9** (`ion-button`, `ion-list`, `ion-item`, `ion-card`, `ion-img`, `ion-spinner`, `ion-content`…)
- **Angular 22** com **NgModules** — nenhum componente standalone
- **TypeScript**, **SCSS**, **RxJS** (`Observable` + `subscribe()`)
- **HttpClient** com `provideHttpClient()` registrado no `AppModule`
- **PotterAPI** — `GET https://potterapi-fedeperin.vercel.app/en/books`

## Estrutura do projeto

```text
src/app/
├── models/
│   └── livro.ts                # LivroApi (resposta) e Livro (com o ano calculado)
├── services/
│   ├── livros.service.ts       # busca os livros e extrai o ano de releaseDate
│   └── livros.service.spec.ts
├── home/                       # Tela principal (listagem + card de detalhes)
│   ├── home.page.ts|html|scss
│   ├── home.module.ts
│   └── home-routing.module.ts
├── app.module.ts               # IonicModule.forRoot() + provideHttpClient()
└── app-routing.module.ts
```

## Como executar

Pré-requisitos: **Node.js 22+** e **npm**.

```bash
npm install
npm start          # abre em http://localhost:4200
```

Outros comandos:

```bash
npm run build      # build de produção em www/
npm test           # testes unitários (Vitest)
```

Para abrir em um dispositivo móvel, basta adicionar o Capacitor ao projeto (`npx cap add android` ou `npx cap add ios`) apontando para a pasta `www`.

## Regras de negócio implementadas

| Requisito | Onde está |
| --- | --- |
| Consulta somente ao clicar em “Buscar Livros” | `HomePage.buscarLivros()` chamado por `(click)` |
| `GET .../en/books` | `LivrosService.buscarLivros()` |
| Listar título e ano | `home.page.html` (`*ngFor` sobre `livros`) |
| Extrair o ano de `releaseDate` | `LivrosService.extrairAno()` (`new Date(...).getFullYear()`, com fallback por regex) |
| Card de detalhes ao tocar no item | `(click)="selecionarLivro(livro)"` + `*ngIf="livroSelecionado"` |
| Card só aparece após a seleção | `livroSelecionado` começa como `null` |
| Atualizar o card ao trocar de livro | `selecionarLivro()` substitui o livro selecionado |
| Estado de carregamento | `carregando` + `ion-spinner` |
| Tratamento de erro | `catchError` no serviço + card de erro na página |
| `*ngFor`, `*ngIf`, interpolação e eventos `(click)` | `home.page.html` |

## Dados da API

A PotterAPI retorna, entre outros, os campos:

```json
{
  "number": 1,
  "title": "Harry Potter and the Sorcerer's Stone",
  "releaseDate": "Jun 26, 1997",
  "cover": "https://.../cover.jpg",
  "description": "...",
  "pages": 223
}
```

O serviço converte `releaseDate` em `ano` (`"Jun 26, 1997"` → `1997`). A listagem mostra somente `title` e `ano`; o card mostra `title`, `ano` e `cover`.

## Testes

O projeto possui 7 testes unitários cobrindo a extração do ano, o mapeamento da resposta da API, a mensagem de erro e o estado inicial da página:

```bash
npm test
# Test Files  3 passed (3)
#      Tests  7 passed (7)
```

## Autor

Desenvolvido por [@samuelnikolas2006](https://github.com/samuelnikolas2006) para a disciplina de MOBILE.
