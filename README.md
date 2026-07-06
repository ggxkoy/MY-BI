# MY-BI

MY-BI is a CreatiBI-style creative intelligence workspace implemented as an original React/Vite prototype with a companion API server. It reproduces the observed product capabilities without copying proprietary code, media, logos, or private data.

## Capability Breakdown

- Website positioning: creative asset workflow plus cross-channel advertising intelligence.
- Creation: workspace home, tasks, inbox notifications, project list, project detail tabs, script task table, media board, workflow board, timeline/asset/distribution surfaces.
- Repository: inspiration collection, local uploads, `.cbipack` import/export concept, tagging, star rating, batch AI processing, asset package management.
- Advertising: agent launchpad for data scanning, creative recommendation, campaign matrix generation, risk and policy checks, multi-platform channel state.
- Reporting: attribution signals that connect creative factors to lift, confidence, ROAS, spend, and campaign status.
- Company: team, member, workspace, billing, rules, and review workflow controls.

## Architecture

```
shared/types.ts     Data model shared by client and server (the API contract)
src/                React app (Vite)
  api/              Typed API client + useLoad hook (mock fallback)
  data/mock.ts      Bundled sample data, used when the server is offline
  views/            One component per page
  components/       Shared UI pieces
server/             Express API server
  src/routes/       REST endpoints per domain
  src/store.ts      JSON-file persistence (swap for a real DB later)
  src/seed.ts       Sample/empty seed data
  data/db.json      Local database file (gitignored, created on first run)
```

The web app works in two modes, shown by the pill in the top bar:

- **Live API** — the server is running; all collections are served from `server/data/db.json` and mutations persist.
- **Sample data** — the server is offline; the app renders bundled mock data so the prototype stays reviewable with zero setup.

## Local Development

```bash
npm install                    # web app deps
npm --prefix server install    # server deps

npm run dev:server             # terminal 1: API on http://127.0.0.1:4000
npm run dev                    # terminal 2: app on http://127.0.0.1:5173 (proxies /api)
```

Reset the database:

```bash
npm run seed                   # sample data (same as first boot)
npm run seed -- --empty        # empty collections; interfaces stay live
```

## API Surface

All routes are prefixed with `/api`. Collections match `shared/types.ts`.

| Domain | Endpoints |
| --- | --- |
| Health | `GET /health` |
| Tasks | `GET /tasks?status=&q=&projectId=`, `POST /tasks`, `PATCH /tasks/:id`, `DELETE /tasks/:id` |
| Assets | `GET /assets?tag=&q=&starred=`, `POST /assets`, `PATCH /assets/:id`, `DELETE /assets/:id`, `POST /assets/import` (.cbipack JSON), `GET /assets/export` |
| Inbox | `GET /inbox?type=&unread=`, `POST /inbox/read-all` |
| Agents | `GET /agents`, `POST /agents/launch` (simulated run), `GET /agents/runs` |
| Read-only | `GET /templates`, `GET /metrics`, `GET /channels`, `GET /projects`, `GET /reports/attribution` |
| Company | `GET /company/members`, `POST /company/members`, `GET/PATCH /company/settings` |
| Uploads | `POST /uploads` — returns 501 until file storage is wired up |

## Integration Points (deliberately stubbed)

- **Auth** — pass-through middleware in `server/src/app.ts`; add session/token validation before exposing beyond localhost.
- **File storage** — `POST /api/uploads` returns 501; wire to object storage (S3/OSS/R2) plus thumbnail/transcode pipeline, then populate `Asset.fileUrl`.
- **Ad-platform APIs** — `POST /api/agents/launch` records simulated runs; replace with Meta/TikTok/Google/ByteDance marketing API calls.
- **BI warehouse** — `GET /api/metrics` and `GET /api/reports/attribution` serve stored values; replace handlers with warehouse queries when the data pipeline lands.
- **Database** — `server/src/store.ts` persists to a JSON file; swap for Postgres/SQLite without touching route handlers.

## Verification

```bash
npm run build          # typecheck + build web app
npm run check:server   # typecheck server
```
