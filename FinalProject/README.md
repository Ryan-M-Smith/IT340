# Final Project: Native Plant App

This MERN application provides authenticated plant administration backed by the local `PlantDatabase` MongoDB database. It supports browsing, searching, creating, updating, and deleting plant records.

The catalog supports combined sunlight, soil, and bloom-season filters, plus browser-persisted favorites and a favorites-only view.

## Setup

Install dependencies from this directory:

```sh
npm install
```

Copy `server/.env.example` to `server/.env` and set `JWT_SECRET`. Start MongoDB, then run the server and client in separate terminals:

```sh
npm run dev:server
npm run dev:client
```

To seed the database, run `npm run db:seed`. To build the client, run `npm run build:client`.
