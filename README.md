# Task App

A small task manager (UI and API) used to practice a Playwright and GitHub Actions CI pipeline.

## Requirements

Node.js 22 or newer (`.nvmrc` selects 24).

## Run locally

```sh
npm ci
npm start
```

Open http://127.0.0.1:3000. Set `PORT` to use another port. Tasks are kept in memory and reset on restart.

## API

| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| GET | `/api/tasks` | | 200, list of tasks | |
| POST | `/api/tasks` | `{"title": "Buy milk"}` | 201, new task | 400 if blank or over 100 characters |
| PATCH | `/api/tasks/:id` | `{"done": true}` | 200, updated task | 404 unknown id, 400 invalid `done` |

## Tests

Not added yet.
