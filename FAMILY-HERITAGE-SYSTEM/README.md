# FAMILY HERITAGE SYSTEM

Monorepo scaffold for the Family Heritage System (mobile + web + backend).

This repository contains a Flutter frontend (`frontend-app`) and a Node.js backend (`backend-api`), database schemas, deployment manifests and documentation.

## Backend Quick Start

```bash
cd backend-api
npm install
npm run init-db
npm start
```

The API starts on `http://localhost:3000` by default. Configure
`DATABASE_URL`, `JWT_SECRET`, and optional Twilio SMS credentials in
`backend-api/.env`.

## Current API Surface

- `POST /auth/send-otp`
- `POST /auth/verify-otp`
- `GET /user/me`
- `GET /family/members`
- `POST /family/members`
- `GET /family/relationships`
- `POST /family/relationships`
- `GET /family/tree`

See `docs/architecture.md` for the current architecture and data model.
