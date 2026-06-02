# Architecture

High-level architecture notes for the Family Heritage System. The platform is
organized as a mobile/web client, a Node.js API, and a relational store for
family records.

- Frontend: Flutter (mobile + web)
- Backend: Node.js + Express
- Primary DB: PostgreSQL + optional Neo4j for relationship graphs
- Media storage: cloud storage (S3 / Firebase Storage)

## Backend API

The Express backend exposes JSON endpoints and uses JWT bearer tokens for
protected routes.

- `POST /auth/send-otp`: creates a short-lived OTP and sends it by SMS when
  Twilio credentials are configured.
- `POST /auth/verify-otp`: verifies the OTP, creates the user record when
  needed, and returns a JWT.
- `GET /user/me`: returns the authenticated token payload.
- `GET /family/members`: lists the signed-in user's family members.
- `POST /family/members`: creates a family member profile.
- `GET /family/relationships`: lists member-to-member relationship edges.
- `POST /family/relationships`: creates a relationship edge.
- `GET /family/tree`: returns members and relationships together for tree
  rendering.

## Data Model

PostgreSQL is the source of truth for user-owned family data.

- `users`: account identity keyed by phone number.
- `family_members`: personal profiles such as names, life dates, places,
  biography text, and optional photo URL.
- `family_relationships`: typed links between two family members, such as
  `parent`, `child`, `spouse`, `sibling`, or `guardian`.

Neo4j can be added later for advanced graph queries, but the current API keeps
the first implementation portable by storing relationship edges in PostgreSQL.

## Runtime Flow

1. A user signs in with phone OTP.
2. The API returns a JWT containing the user id and phone.
3. Protected family routes use the JWT owner id to scope reads and writes.
4. Flutter screens call the family routes to render dashboard, tree, gallery,
   map, and messaging experiences.
