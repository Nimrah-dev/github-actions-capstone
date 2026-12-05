# GitHub Actions Capstone

A small Express app used to practice GitHub Actions: reusable workflows, a pull request pipeline, a main branch pipeline that builds and pushes a Docker image, and a scheduled health check.

## Endpoints

| Endpoint | Response |
|---|---|
| `GET /` | A status page |
| `GET /health` | `{ "status": "ok" }` |
| `GET /api/info` | Name, version, commit, Node version and uptime |

## Run locallyyy

```bash
npm install
npm test
npm start
```
