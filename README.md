<div align="center">

# 🗂️ coding-challenges

### Six years of learning to build, in one repository

19 projects • 169 original commits • 2019 → 2024<br>
merged with `git subtree`, never squashed — **every original commit survives**

<br>

![Projects](https://img.shields.io/badge/projects-19-6366F1?style=for-the-badge)
![Commits](https://img.shields.io/badge/commits-169-8B5CF6?style=for-the-badge)
![Span](https://img.shields.io/badge/2019%20→%202024-6%20years-EC4899?style=for-the-badge)
![History](https://img.shields.io/badge/history-preserved-10B981?style=for-the-badge)

</div>

---

Nineteen repositories built between 2019 and 2024 — bootcamp projects, course exercises and
technical-interview take-homes — gathered into one place instead of scattered across a profile.
Nothing was squashed or re-authored: each project keeps its own commits, dates and contributors,
so the timeline below is the real one rather than a retelling.

It is an archive, not a product. Nothing here is maintained, and the older code is left exactly
as it was written — the point is the distance between the first folder and the last.

**Where to start:** [the journey](#journey) for the shape of it · [the overview
table](#overview) to jump straight into a project · or keep scrolling for one card each.

---

<a id="journey"></a>

## 🗓️ The journey

```mermaid
gantt
    title From the first algorithm to production backends
    dateFormat YYYY-MM-DD
    axisFormat %b/%y

    section 2019 · Foundations
    hackerrank            :done, 2019-03-20, 2019-09-18
    freeCodeCamp          :done, 2019-09-01, 2020-04-07
    bittreinos            :done, 2019-09-30, 2019-12-13

    section 2020 · Full-stack JS
    outgoex               :done, 2020-01-24, 2020-02-29
    rocketbox             :done, 2020-02-01, 1d
    beTheHero             :done, 2020-03-25, 2020-04-09
    git-lux               :done, 2020-08-31, 2020-09-03

    section 2021 · Frameworks & TypeScript
    inkmate               :done, 2021-02-26, 2021-03-01
    inkmate_api           :done, 2021-02-28, 2021-03-01
    my_contacts           :done, 2021-06-03, 2021-06-06
    my-contacts-api       :done, 2021-06-07, 14d

    section 2022 · Python backends
    logbook               :done, 2022-01-10, 21d
    dashboard-api         :done, 2022-08-12, 2022-12-26
    carshop-advice        :done, 2022-09-05, 21d
    stocks-brm            :done, 2022-09-26, 21d

    section 2023 → 2024 · Interview challenges
    voxus_calcdays        :done, 2023-05-08, 14d
    nextly                :done, 2023-11-06, 14d
    mb-crypto             :done, 2024-01-15, 21d
    agro-verx             :done, 2024-08-05, 21d
```

<div align="center">

`Algorithms` → `HTML/CSS` → `React Native` → `Vue` → `Node` → `Nuxt` → `TypeScript` → `Angular` → `Django` → `Flask` → `DRF`

</div>

---

<a id="overview"></a>

## 🧭 Overview

| Period | Project | Main stack | Commits | What it is |
|:---|:---|:---|---:|:---|
| Mar → Sep 2019 | [`hackerrank`](./hackerrank) | Python | 6 | HackerRank algorithm challenges |
| Sep 2019 → Apr 2020 | [`freeCodeCamp`](./freeCodeCamp) | HTML · CSS · JS | 10 | freeCodeCamp certification projects |
| Sep → Dec 2019 | [`bittreinos`](./bittreinos) | React Native · Firebase | 44 | Personal trainer app *(team project)* |
| Jan → Feb 2020 | [`outgoex`](./outgoex) | Vue · Firebase | 11 | Personal expense tracker |
| Feb 2020 | [`rocketbox`](./rocketbox) | Node · React · RN | 1 | Dropbox clone *(OmniStack 6)* |
| Mar → Apr 2020 | [`beTheHero`](./beTheHero) | Node · React · Expo | 7 | Connects NGOs to donors *(OmniStack 11)* |
| Aug → Sep 2020 | [`git-lux`](./git-lux) | Vue · Vuex | 5 | GitHub API client |
| Feb → Mar 2021 | [`inkmate`](./inkmate) | Nuxt · PWA | 30 | Paint quantity calculator |
| Feb → Mar 2021 | [`inkmate_api`](./inkmate_api) | TypeScript · Express | 9 | Inkmate's backend |
| Jun 2021 | [`my_contacts`](./my_contacts) | Angular · TypeScript | 15 | Contact book app |
| Jun 2021 | [`my-contacts-api`](./my-contacts-api) | Django · DRF | † | Backend for `my_contacts` |
| Jan 2022 | [`logbook`](./logbook) | Django · OAuth2 · Docker | † | CNAB financial transaction tracker |
| Aug → Dec 2022 | [`dashboard-api`](./dashboard-api) | Django · DRF | 25 | Dashboard API with OAuth2 and Swagger |
| Sep 2022 | [`carshop-advice`](./carshop-advice) | Flask · SQLAlchemy · JWT | † | Car dealership advisory API |
| Sep 2022 | [`stocks-brm`](./stocks-brm) | Django · DRF | † | Stock tracker: API plus a Django front |
| May 2023 | [`voxus_calcdays`](./voxus_calcdays) | Python · Docker | † | Business-day calculator, stdlib only |
| Nov 2023 | [`nextly`](./nextly) | Python · SQL | † | Algorithm scripts and SQL queries |
| Jan 2024 | [`mb-crypto`](./mb-crypto) | Django · Redis · JWT | † | Mercado Bitcoin crypto data API |
| Aug 2024 | [`agro-verx`](./agro-verx) | Django 5 · Poetry · Postgres | † | Rural producer and plantation API |

> † These eight arrived together, as a single 6-commit import of the `challenges-backend`
> repository that had collected them. Git therefore has no per-project commit count for them —
> the dates above come from the code and its licences, not from the history.

---

<div align="center">

## 📖 The projects, one by one

</div>

### 🌱 2019 · Foundations

> First steps: logic, algorithms and the basics of the web.

#### `hackerrank/` — Mar → Sep 2019

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Commits](https://img.shields.io/badge/6_commits-64748B?style=flat-square)

Solutions to HackerRank's technical interview challenges, written in plain Python.

- 6 classic problems: *Sock Merchant*, *Counting Valleys*, *Jumping on the Clouds*, *Repeated String*, *2D Array — DS* and *Left Rotation*.
- No dependencies, no framework — just reasoning about arrays, strings and complexity.
- **Where it all began:** the oldest commit in this repository comes from here.

<br>

#### `freeCodeCamp/` — Sep 2019 → Apr 2020

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Commits](https://img.shields.io/badge/10_commits-64748B?style=flat-square)

The projects required by the freeCodeCamp certifications — the move from *solving an algorithm* to *building an interface*.

- **Responsive Web Design:** Tribute Page, Survey Form (two versions), Product Landing Page, Technical Documentation Page and Personal Portfolio.
- **JavaScript Algorithms and Data Structures:** the final projects of the JS track.
- Focused on semantic HTML, responsive CSS and layout — all handwritten, no framework.

<br>

#### `bittreinos/` — Sep → Dec 2019

![React Native](https://img.shields.io/badge/React_Native-61DAFB?style=flat-square&logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![Commits](https://img.shields.io/badge/44_commits-16A34A?style=flat-square)

A personal trainer mobile app with separate flows for **students** and **trainers** — the busiest project on the whole timeline.

- **Student:** workout tables, progress tracking, an exercise video library and a stopwatch.
- **Trainer:** full CRUD for students, workouts and exercises.
- Built-in chat (`react-native-gifted-chat`) and progress charts (`victory-native`).
- **First team project:** three people contributing, with real pull requests and merge conflicts to resolve.

---

### 🚀 2020 · Full-stack JavaScript

> The year of leaving the frontend behind and shipping whole applications — API, web and mobile.

#### `outgoex/` — Jan → Feb 2020

![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![Sass](https://img.shields.io/badge/Sass-CC6699?style=flat-square&logo=sass&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
![Commits](https://img.shields.io/badge/11_commits-64748B?style=flat-square)

An app for logging and tracking personal expenses, with data persisted in Firebase.

- First contact with **Vue** and the Vue CLI + Vue Router ecosystem.
- Entry grouping and formatting with `lodash.groupby` and `moment`.
- UI built with Bootstrap, Sass and `animate.css` transitions.

<br>

#### `rocketbox/` — Feb 2020

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=flat-square&logo=socketdotio&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Commits](https://img.shields.io/badge/1_commit-64748B?style=flat-square)

A Dropbox clone built during Rocketseat's **OmniStack Week 6** — the first three-tier project.

- `backend/` — Express + MongoDB (Mongoose), file uploads with Multer and real-time events over Socket.io.
- `frontend/` — React with `react-dropzone` and `styled-components`.
- `mobile/` — React Native with Expo, consuming the same API.
- Shipped in a single commit: immersion-week code, built in days.

<br>

#### `beTheHero/` — Mar → Apr 2020

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Jest](https://img.shields.io/badge/Jest-C21325?style=flat-square&logo=jest&logoColor=white)
![Commits](https://img.shields.io/badge/7_commits-64748B?style=flat-square)

A platform connecting NGOs with people willing to contribute financially — Rocketseat's **OmniStack Week 11**.

- `backend/` — Express + Knex + SQLite, with payload validation via `celebrate`.
- `frontend/` — a React SPA where NGOs register their cases.
- `mobile/` — Expo, with e-mail sending straight from the app (`expo-mail-composer`).
- **First automated test suite:** Jest + Supertest covering the API.

<br>

#### `git-lux/` — Aug → Sep 2020

![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![Vuex](https://img.shields.io/badge/Vuex-35495E?style=flat-square&logo=vuedotjs&logoColor=4FC08D)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat-square&logo=axios&logoColor=white)
![Commits](https://img.shields.io/badge/5_commits-64748B?style=flat-square)

A web client that consumes GitHub's public API to search for and display user profiles.

- Autocomplete search (`vue-autosuggest`) and visual feedback with `vue-sweetalert2`.
- **First use of centralized state management** with Vuex.
- Airbnb code style enforced through ESLint.

---

### 🧩 2021 · Frameworks & TypeScript

> More mature tooling: SSR, static typing and enterprise-grade frontend.

#### `inkmate/` — Feb → Mar 2021

![Nuxt](https://img.shields.io/badge/Nuxt-00DC82?style=flat-square&logo=nuxtdotjs&logoColor=white)
![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=flat-square&logo=pwa&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?style=flat-square&logo=jest&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Commits](https://img.shields.io/badge/30_commits-16A34A?style=flat-square)

A tool that calculates how much paint a room needs, accounting for doors, windows and wall area.

- Built with **Nuxt.js**, Bootstrap-Vue and **PWA** support.
- Reactive logic for toggling walls, doors and windows — developed in feature branches.
- Tested with Jest + `@vue/test-utils`, containerized build with Docker.
- The best-structured project of the period: 30 commits organized in a `feature/*` → `develop` flow.

<br>

#### `inkmate_api/` — Feb → Mar 2021

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Commits](https://img.shields.io/badge/9_commits-64748B?style=flat-square)

Inkmate's backend, split into its own service to receive the calculation and return the result.

- **First project written entirely in TypeScript** — typing, `tsconfig` and `ts-node-dev` replacing nodemon.
- A minimal Express API with CORS, packaged in Docker.
- Marks the deliberate separation between client and service.

<br>

#### `my_contacts/` — Jun 2021

![Angular](https://img.shields.io/badge/Angular-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-B7178C?style=flat-square&logo=reactivex&logoColor=white)
![Karma](https://img.shields.io/badge/Karma-429F87?style=flat-square)
![Commits](https://img.shields.io/badge/15_commits-64748B?style=flat-square)

A contact book with create, list and edit flows — the move into the third major frontend framework.

- Full **Angular**: modules, routing, reactive forms and RxJS.
- UI with `@ng-bootstrap` and Bootstrap Icons.
- Unit tests with Karma + Jasmine, e2e with Protractor.
- After Vue and React, this completes the trio of the industry's main frameworks.

<br>

#### `my-contacts-api/` — Jun 2021

![Django](https://img.shields.io/badge/Django-092E20?style=flat-square&logo=django&logoColor=white)
![DRF](https://img.shields.io/badge/DRF-A30000?style=flat-square&logo=django&logoColor=white)

The backend behind `my_contacts/` — the two sat in different repositories for four years and are now neighbours.

- Django REST Framework exposing the contact CRUD the Angular client consumes.
- `django-cors-headers` configured so the separately hosted frontend can reach it.
- The first time the same feature was built on both sides of the wire.

---

### 🐍 2022 · Python backends

> The turn towards the backend: Django, Flask, real authentication and containers.

#### `logbook/` — Jan 2022

![Django](https://img.shields.io/badge/Django-092E20?style=flat-square&logo=django&logoColor=white)
![OAuth2](https://img.shields.io/badge/OAuth2-EB5424?style=flat-square&logo=auth0&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

Uploads CNAB bank files, parses the transactions and tracks them on a web dashboard.

- Django with `django-oauth-toolkit` for OAuth2 and `cryptography` on the credential path.
- File upload and fixed-width CNAB parsing, with the results aggregated per store.
- Server-rendered interface using `django-bootstrap-icons`.
- Ships with its own Docker Compose stack.

<br>

#### `dashboard-api/` — Aug → Dec 2022

![Django](https://img.shields.io/badge/Django-092E20?style=flat-square&logo=django&logoColor=white)
![DRF](https://img.shields.io/badge/DRF-A30000?style=flat-square&logo=django&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=flat-square&logo=swagger&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Pytest](https://img.shields.io/badge/pytest-0A9EDC?style=flat-square&logo=pytest&logoColor=white)
![Commits](https://img.shields.io/badge/25_commits-16A34A?style=flat-square)

An API that aggregates payment and merchant data from an external service and exposes it ready for a dashboard.

- **Django 4.1 + Django REST Framework**, with an isolated HTTP client layer and a JSON *mock* for offline development.
- Layered authentication: `django-rest-knox` + `django-oauth-toolkit` (OAuth2).
- Automatic API documentation with `drf-yasg` (Swagger).
- Whole environment in Docker Compose, with a pytest suite.
- Developed in a `feature/*` → `develop` flow with pull requests — the most professional process in the collection.

<br>

#### `carshop-advice/` — Sep 2022

![Flask](https://img.shields.io/badge/Flask-000000?style=flat-square&logo=flask&logoColor=white)
![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-D71F00?style=flat-square&logo=sqlalchemy&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=flat-square&logo=swagger&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

The one Flask service in the collection — everywhere else the answer was Django.

- `Flask-RESTful` and `Flask-SQLAlchemy`, with `alembic` migrations.
- `Flask-JWT-Extended` for auth and `flask-marshmallow` for serialisation.
- Interactive documentation through `flasgger`.
- Has a `tests/` suite and a pytest config of its own.

<br>

#### `stocks-brm/` — Sep 2022

![Django](https://img.shields.io/badge/Django-092E20?style=flat-square&logo=django&logoColor=white)
![DRF](https://img.shields.io/badge/DRF-A30000?style=flat-square&logo=django&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=flat-square&logo=swagger&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

A stock tracker split into two deployables, the only two-tier project among the challenges.

- `stocks_brm-api/` — Django REST Framework with `drf-yasg` documentation.
- `stocks_brm-front/` — a separate Django app that consumes that API over `requests`.
- Both tiers orchestrated from one Docker Compose file, driven by a `Makefile`.

<br>

---

### 🎯 2023 → 2024 · Interview challenges

> Take-home problems, each one a small complete system built against someone else's brief.

#### `voxus_calcdays/` — May 2023

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

Counts business days between two dates — and does it with nothing but the standard library.

- No dependency file at all: pure Python, organised into a `classes/` package.
- Dockerfile and `Makefile` so the exercise runs the same way on any machine.
- Carries its own `test.py` rather than leaving the logic unchecked.

<br>

#### `nextly/` — Nov 2023

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-4479A1?style=flat-square&logo=postgresql&logoColor=white)

Four separate problems in one brief: algorithms, data generation and SQL.

- `q1_palindrome.py`, `q2_phone_book_finder.py` with its own generator, `q4_paint.py`.
- `q3_querying_supplies.sql` — the only raw SQL deliverable in the repository.
- Uses `Faker` to synthesise the phone-book dataset instead of shipping fixtures.

<br>

#### `mb-crypto/` — Jan 2024

![Django](https://img.shields.io/badge/Django-092E20?style=flat-square&logo=django&logoColor=white)
![DRF](https://img.shields.io/badge/DRF-A30000?style=flat-square&logo=django&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

Cryptocurrency and trading data from Mercado Bitcoin, wrapped in an API of its own.

- `djangorestframework-simplejwt` for authentication, `django-redis` for caching.
- A `currency_api/` client layer kept separate from the Django app itself.
- The most thoroughly tested challenge here: `factory-boy`, `Faker` and `coverage`.
- Falls back to mocked data when the upstream service is unavailable.

<br>

#### `agro-verx/` — Aug 2024

![Python](https://img.shields.io/badge/Python%203.12-3776AB?style=flat-square&logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django%205-092E20?style=flat-square&logo=django&logoColor=white)
![Poetry](https://img.shields.io/badge/Poetry-60A5FA?style=flat-square&logo=poetry&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

The most recent and most modern codebase in the repository: rural producers, farms and plantations.

- **Django 5.0 on Python 3.12**, dependencies managed with Poetry rather than a `requirements.txt`.
- PostgreSQL via `psycopg2`, served through `gunicorn`, documented with `drf-yasg`.
- `pytest-django` suite with `faker`-generated data.
- Configuration through `python-decouple`, with a committed `.env.example`.


---

## 🧬 How the history was preserved

Each project was merged in with `git subtree`, without squashing: **all 169 original commits are still here**, with their authors, dates and messages intact. Moving a folder afterwards does not disturb them — `git log --follow` crosses the rename.

```bash
# browse a project's full original history
git log "$(git log --grep='^Merge inkmate ' --format=%H -1)^2"

# the eight ex-challenges share one import
git log "$(git log --grep='^Merge challenges-backend ' --format=%H -1)^2"

# see only the consolidation merges
git log --merges --oneline
```

> ℹ️ Plain `git log -- inkmate/` shows only the merge commit — path filtering does not cross the subtree merge. Use the command above to reach the original history.

<details>
<summary><b>Repository structure</b></summary>

<br>

| Folder | Source branch |
|:---|:---|
| `hackerrank/` | `master` |
| `freeCodeCamp/` | `master` |
| `bittreinos/` | `master` |
| `outgoex/` | `master` |
| `rocketbox/` | `master` |
| `beTheHero/` | `master` |
| `git-lux/` | `master` |
| `inkmate/` | `master` |
| `inkmate_api/` | `main` |
| `my_contacts/` | `master` |
| `dashboard-api/` | `develop` |
| `agro-verx/` `carshop-advice/` `logbook/` `mb-crypto/`<br>`my-contacts-api/` `nextly/` `stocks-brm/` `voxus_calcdays/` | `main`, via `challenges-backend` |

Each folder holds the full contents of the original repository, on its default branch at consolidation time.

Every project reads its configuration from the environment; the `.env.example` files show the
shape expected. No credentials are committed, in the current tree or anywhere in the history.

The last eight are the exception: they reached this repository inside `challenges-backend`, a
collection that had already gathered them. That wrapper folder was dissolved afterwards so every
project sits at the same level — which is also what put `my_contacts/` and `my-contacts-api/`
back next to each other.

</details>

---

<div align="center">

Consolidated on **September 1, 2026**, flattened and retired on **October 2, 2026**

The twelve source repositories were deleted once their history had been verified to live on here — this repository is now the only copy.

Profile organization managed in [`repo-archivist`](https://github.com/cardosorrenan/repo-archivist)

</div>
