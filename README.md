# coding-challenges

Repositório consolidado dos meus desafios de código, projetos de estudo e
pequenos protótipos — antes espalhados em 12 repositórios separados. Cada
projeto vive em sua própria subpasta, **com o histórico de commits original
preservado** (via `git subtree`), então `git log -- <pasta>/` continua
mostrando quem, quando e por quê de cada mudança.

> Repositório privado. Consolidação feita em 2026-09-01 a partir de 12
> repositórios individuais; nenhum deles foi apagado.

## Linha do tempo

| Período | Projeto | Stack | Commits | O que é |
|---|---|---|---|---|
| 2019-03 → 2019-09 | [`hackerrank/`](./hackerrank) | Python | 6 | Soluções para desafios do hackerrank.com |
| 2019-09 → 2020-04 | [`freeCodeCamp/`](./freeCodeCamp) | HTML | 10 | Soluções para os projetos web do freecodecamp.org |
| 2019-09 → 2019-12 | [`bittreinos/`](./bittreinos) | JavaScript | 44 | App de treinos (sem descrição original) |
| 2020-01 → 2020-02 | [`outgoex/`](./outgoex) | Vue | 11 | App Vue + Firebase para registrar e acompanhar gastos |
| 2020-02 | [`rocketbox/`](./rocketbox) | JavaScript | 1 | Clone do Dropbox |
| 2020-03 → 2020-04 | [`beTheHero/`](./beTheHero) | JavaScript | 7 | Conecta pessoas a ONGs para contribuições financeiras |
| 2020-08 → 2020-09 | [`git-lux/`](./git-lux) | Vue | 5 | Exemplo básico consumindo a API do GitHub |
| 2021-02 → 2021-03 | [`inkmate/`](./inkmate) | Vue | 30 | Calculadora de tinta necessária para pintar um cômodo |
| 2021-02 → 2021-03 | [`inkmate_api/`](./inkmate_api) | TypeScript | 9 | Backend do Inkmate |
| 2021-06 | [`my_contacts/`](./my_contacts) | TypeScript | 15 | App simples para salvar contatos |
| 2022-08 → 2022-12 | [`dashboard-api/`](./dashboard-api) | Python | 25 | API de dashboard (sem descrição original) |
| 2025-05 | [`challenges-backend/`](./challenges-backend) | Python | 6 | Desafios de backend em Python — APIs, bancos de dados, lógica core |

**169 commits originais** preservados across os 12 projetos (+ 12 commits de
merge da consolidação).

## Estrutura

Cada subpasta é o conteúdo integral do repositório original na branch
padrão dele no momento da consolidação:

```
coding-challenges/
├── hackerrank/          (master)
├── freeCodeCamp/        (master)
├── bittreinos/          (master)
├── outgoex/             (master)
├── rocketbox/           (master)
├── beTheHero/           (master)
├── git-lux/             (master)
├── inkmate/             (master)
├── inkmate_api/         (main)
├── my_contacts/         (master)
├── dashboard-api/       (develop)
└── challenges-backend/  (main)
```

## Origem

Os 12 repositórios originais permanecem intactos em
[github.com/cardosorrenan](https://github.com/cardosorrenan) — nada foi
deletado ou arquivado. Esta consolidação faz parte da organização geral do
perfil, controlada em [`fix-github`](https://github.com/cardosorrenan/fix-github).
