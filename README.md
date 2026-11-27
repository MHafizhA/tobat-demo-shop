# Tobat Demo Shop

A small sample web shop used to exercise [Tobat](https://tobat-qa.duckdns.org) — test plans, test automation, and later CI/CD.

It ships in releases, and every release comes with a PRD under [`docs/prd/`](docs/prd/), the way a QA team would receive work:

| Release | Scope | PRD |
|---|---|---|
| R1 | Login, product catalog, search | [R1-login-katalog-pencarian.md](docs/prd/R1-login-katalog-pencarian.md) |

## Demo accounts

| Username | Password | Notes |
|---|---|---|
| `qa_user` | `Demo123!` | Active account |
| `locked_user` | `Demo123!` | Locked account |

## Run locally

```bash
npm install
npm run dev
```

The site is static (no backend): products come from `src/data.js` and the session lives in `localStorage`. Pushing to `main` deploys to GitHub Pages.
