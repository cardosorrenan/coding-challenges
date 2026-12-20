<div align="center">

# 🗂️ coding-challenges

### Six years of learning to build, in one repository

21 projects • 2019 → 2024

<br>

![Projects](https://img.shields.io/badge/projects-21-6366F1?style=for-the-badge)
![Span](https://img.shields.io/badge/2019%20→%202024-6%20years-EC4899?style=for-the-badge)

</div>

---

Twenty-one repositories built between 2019 and 2024 — bootcamp projects, course exercises and
technical-interview take-homes — gathered into one place instead of scattered across a profile.

It is an archive, not a product. Nothing here is maintained, and the older code is left exactly
as it was written — the point is the distance between the first folder and the last.

---

<a id="overview"></a>

## 🧭 Overview

| Period | Project | Main stack | What it is |
|:---|:---|:---|:---|
| Mar → Sep 2019 | [`hackerrank`](./hackerrank) | Python | HackerRank algorithm challenges |
| Sep 2019 → Apr 2020 | [`freeCodeCamp`](./freeCodeCamp) | HTML · CSS · JS | freeCodeCamp certification projects |
| Sep → Dec 2019 | [`bittreinos`](./bittreinos) | React Native · Firebase | Personal trainer app *(team project)* |
| Jan → Feb 2020 | [`outgoex`](./outgoex) | Vue · Firebase | Personal expense tracker |
| Feb 2020 | [`rocketbox`](./rocketbox) | Node · React · RN | Dropbox clone *(OmniStack 6)* |
| Mar → May 2020 | [`gamedev`](./gamedev) | Vue · Vuex · Bootstrap | Course activity portal |
| Mar → Apr 2020 | [`beTheHero`](./beTheHero) | Node · React · Expo | Connects NGOs to donors *(OmniStack 11)* |
| Jun → Aug 2020 | [`alura-QuarentenaDados`](./alura-QuarentenaDados) | Python · pandas · Jupyter | Data-analysis notebooks *(Alura #QuarentenaDados)* |
| Aug → Sep 2020 | [`git-lux`](./git-lux) | Vue · Vuex | GitHub API client |
| Feb → Mar 2021 | [`inkmate`](./inkmate) | Nuxt · PWA | Paint quantity calculator |
| Feb → Mar 2021 | [`inkmate_api`](./inkmate_api) | TypeScript · Express | Inkmate's backend |
| Jun 2021 | [`my_contacts`](./my_contacts) | Angular · TypeScript | Contact book app |
| Jun 2021 | [`my-contacts-api`](./my-contacts-api) | Django · DRF | Backend for `my_contacts` *(bundled, no per-commit history)* |
| Jan 2022 | [`logbook`](./logbook) | Django · OAuth2 · Docker | CNAB financial transaction tracker *(bundled, no per-commit history)* |
| Aug → Dec 2022 | [`dashboard-api`](./dashboard-api) | Django · DRF | Dashboard API with OAuth2 and Swagger |
| Sep 2022 | [`carshop-advice`](./carshop-advice) | Flask · SQLAlchemy · JWT | Car dealership advisory API *(bundled, no per-commit history)* |
| Sep 2022 | [`stocks-brm`](./stocks-brm) | Django · DRF | Stock tracker: API plus a Django front *(bundled, no per-commit history)* |
| May 2023 | [`voxus_calcdays`](./voxus_calcdays) | Python · Docker | Business-day calculator, stdlib only *(bundled, no per-commit history)* |
| Nov 2023 | [`nextly`](./nextly) | Python · SQL | Algorithm scripts and SQL queries *(bundled, no per-commit history)* |
| Jan 2024 | [`mb-crypto`](./mb-crypto) | Django · Redis · JWT | Mercado Bitcoin crypto data API *(bundled, no per-commit history)* |
| Aug 2024 | [`agro-verx`](./agro-verx) | Django 5 · Poetry · Postgres | Rural producer and plantation API *(bundled, no per-commit history)* |

> The eight marked *bundled* arrived together inside `challenges-backend`, a repository that had
> already combined them before it got here.

---

<a id="stacks"></a>

## 🖥️ Frontend, backend, or both

What each project actually ships, read from its own folders — not from the main stack column
above, which only names the headline framework.

**Frontend only** — a client with no server code of its own (talking to Firebase, a public API, or nothing at all):
[`freeCodeCamp`](./freeCodeCamp) · [`bittreinos`](./bittreinos) · [`outgoex`](./outgoex) ·
[`gamedev`](./gamedev) · [`git-lux`](./git-lux) · [`inkmate`](./inkmate) · [`my_contacts`](./my_contacts)

**Backend only** — an API or service with no UI in the same repo:
[`inkmate_api`](./inkmate_api) · [`my-contacts-api`](./my-contacts-api) ·
[`dashboard-api`](./dashboard-api) · [`carshop-advice`](./carshop-advice) ·
[`mb-crypto`](./mb-crypto) · [`agro-verx`](./agro-verx)

**Both** — frontend and backend (or two cooperating tiers) in the same repository:
[`rocketbox`](./rocketbox) *(backend/frontend/mobile)* · [`beTheHero`](./beTheHero)
*(backend/frontend/mobile)* · [`logbook`](./logbook) *(Django serving its own server-rendered UI)* ·
[`stocks-brm`](./stocks-brm) *(a Django API plus a separate Django front, one Docker Compose)*

**Scripts & notebooks** — no client/server split at all:
[`hackerrank`](./hackerrank) · [`alura-QuarentenaDados`](./alura-QuarentenaDados) ·
[`voxus_calcdays`](./voxus_calcdays) · [`nextly`](./nextly)

---

<div align="center">

## 📖 The projects, one by one

</div>

### 🌱 2019 · Foundations

> First steps: logic, algorithms and the basics of the web.

#### `hackerrank/` — Mar → Sep 2019

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)

Solutions to HackerRank's technical interview challenges, written in plain Python.

- 6 classic problems: *Sock Merchant*, *Counting Valleys*, *Jumping on the Clouds*, *Repeated String*, *2D Array — DS* and *Left Rotation*.
- No dependencies, no framework — just reasoning about arrays, strings and complexity.
- **Where it all began:** the oldest commit in this repository comes from here.

<br>

#### `freeCodeCamp/` — Sep 2019 → Apr 2020

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

The projects required by the freeCodeCamp certifications — the move from *solving an algorithm* to *building an interface*.

- **Responsive Web Design:** Tribute Page, Survey Form (two versions), Product Landing Page, Technical Documentation Page and Personal Portfolio.
- **JavaScript Algorithms and Data Structures:** the final projects of the JS track.
- Focused on semantic HTML, responsive CSS and layout — all handwritten, no framework.

<br>

#### `bittreinos/` — Sep → Dec 2019

![React Native](https://img.shields.io/badge/React_Native-61DAFB?style=flat-square&logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)

A personal trainer mobile app with separate flows for **students** and **trainers** — the broadest scope of any project on the timeline.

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

A Dropbox clone built during Rocketseat's **OmniStack Week 6** — the first three-tier project.

- `backend/` — Express + MongoDB (Mongoose), file uploads with Multer and real-time events over Socket.io.
- `frontend/` — React with `react-dropzone` and `styled-components`.
- `mobile/` — React Native with Expo, consuming the same API.
- Shipped in a single commit: immersion-week code, built in days.

<br>

#### `gamedev/` — Mar → May 2020

![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![Vuex](https://img.shields.io/badge/Vuex-35495E?style=flat-square&logo=vuedotjs&logoColor=4FC08D)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat-square&logo=axios&logoColor=white)

A portal for a short course's participants to follow along with the program's activities, deployed to GitHub Pages.

- Built with **Vue 2** + Vue Router. **First use of centralized state management** with Vuex, kept across reloads via `vuex-persistedstate`.
- UI on Bootstrap-Vue and Font Awesome; data fetched with Axios.
- The frontend half of a Strapi + MongoDB Atlas backend described in the original README — only the client ever landed in this repository.
- Deployed with `push-dir` straight to `gh-pages`.

<br>

#### `beTheHero/` — Mar → Apr 2020

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Jest](https://img.shields.io/badge/Jest-C21325?style=flat-square&logo=jest&logoColor=white)

A platform connecting NGOs with people willing to contribute financially — Rocketseat's **OmniStack Week 11**.

- `backend/` — Express + Knex + SQLite, with payload validation via `celebrate`.
- `frontend/` — a React SPA where NGOs register their cases.
- `mobile/` — Expo, with e-mail sending straight from the app (`expo-mail-composer`).
- **First automated test suite:** Jest + Supertest covering the API.

<br>

#### `alura-QuarentenaDados/` — Jun → Aug 2020

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Jupyter](https://img.shields.io/badge/Jupyter-F37626?style=flat-square&logo=jupyter&logoColor=white)
![pandas](https://img.shields.io/badge/pandas-150458?style=flat-square&logo=pandas&logoColor=white)
![scikit--learn](https://img.shields.io/badge/scikit--learn-F7931E?style=flat-square&logo=scikitlearn&logoColor=white)

Three data-analysis notebooks solved for Alura's **#QuarentenaDados** event — the one detour into data science in an otherwise all-web collection.

- `MovieLensTasks.ipynb` — ratings, genres and vote-count analysis on the MovieLens dataset.
- `ImdbTasks.ipynb` — budget-vs-gross correlation and outlier-hunting on IMDB data.
- `EnemTasks.ipynb` — the only notebook to reach modeling, fitting a `LinearSVR` on 2018 Enem scores.
- Plotted throughout with `matplotlib` and `seaborn` — the first and only Jupyter notebooks in the repository.

<br>

#### `git-lux/` — Aug → Sep 2020

![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![Vuex](https://img.shields.io/badge/Vuex-35495E?style=flat-square&logo=vuedotjs&logoColor=4FC08D)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat-square&logo=axios&logoColor=white)

A web client that consumes GitHub's public API to search for and display user profiles.

- Autocomplete search (`vue-autosuggest`) and visual feedback with `vue-sweetalert2`.
- Also leans on Vuex for state, same as `gamedev` a few months earlier.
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

A tool that calculates how much paint a room needs, accounting for doors, windows and wall area.

- Built with **Nuxt.js**, Bootstrap-Vue and **PWA** support.
- Reactive logic for toggling walls, doors and windows — developed in feature branches.
- Tested with Jest + `@vue/test-utils`, containerized build with Docker.
- The best-structured project of the period: real `feature/*` → `develop` branches instead of commits straight to `main`.

<br>

#### `inkmate_api/` — Feb → Mar 2021

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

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
