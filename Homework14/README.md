# Homework 14

## Native Plant Database

This MERN application provides authenticated plant administration backed by the local `PlantDatabase` MongoDB database. It supports browsing, searching, creating, updating, and deleting plant records.

The catalog adds combined filters for sunlight, soil, and bloom season, plus browser-persisted favorites and a favorites-only view.

### Run locally

1. Copy `server/.env.example` to `server/.env` and set `JWT_SECRET` and `MONGO_URI`.
2. Install dependencies with `npm ci` in both the `client` and `server` directories.
3. Start MongoDB and run `npm run db:seed` from `server`.
4. Run `npm run dev` from `server` and `npm run dev` from `client` in separate terminals.

The client uses Vite and proxies `/api` requests to the server on port 3000.
