# Native Plant App

Native Plant App is a web application for exploring and maintaining a catalog of native plants. Visitors can search for plants and narrow the directory by growing conditions and bloom season. Members can sign in to add, edit, and remove catalog entries.

## Problem

Choosing native plants can mean piecing together information from many different sources. It can be difficult to find plants suited to a particular garden's sunlight and soil, or to plan around when plants bloom.

Native Plant App brings key plant information together in one searchable directory. It helps people explore options by common or scientific name, growing conditions, height, and bloom season.

## Target Users

- **Home gardeners** looking for native plants that fit their garden conditions.
- **Landscapers and native-plant enthusiasts** comparing plant characteristics and bloom seasons.
- **Educators and community groups** introducing people to native species.
- **Catalog members** maintaining the plant information in the application.

## Features

- Browse a plant directory with common name, scientific name, description, sunlight, soil, height, and bloom season.
- Search the catalog and filter by sunlight, soil type, and bloom season.
- Sort plants alphabetically and save favorites in the current browser.
- Create a member account, sign in, and sign out.
- Use the member workspace to create, edit, and delete plant records.
- Access the member workspace only after signing in; the API also checks the token for catalog changes.

## Technology

- **React** builds the interactive client interface, reusable plant cards, directory, and member workspace.
- **Node.js** runs the JavaScript server.
- **Express** provides the JSON API for plant records and account registration and login.
- **MongoDB** stores plant and member records. Mongoose defines the data models and communicates with the database.
- **JavaScript** is used across the client and server, keeping the application logic in one language.
- **HTML and CSS** provide the page structure, responsive layouts, forms, and visual design.
- **Git and GitHub** provide version control and a place to host and share the project source.

## Architecture

```mermaid
flowchart LR
    UI["React client<br/>Pages, search, filters, member forms"]
    API["Express API on Node.js<br/>Plant routes, account routes,<br/>JWT authentication"]
    DB[("MongoDB<br/>Plant and member collections")]

    UI -->|"HTTP / JSON requests (/api)"| API
    API -->|"Mongoose models and queries"| DB
```

The React app requests plant data from the Express API. Express validates requests and uses Mongoose to read or update MongoDB. Browsing plant records is public; creating, changing, or deleting a record requires a valid bearer token.

## Demonstration

For a live demonstration, start the application and walk through a real user flow rather than relying on screenshots:

1. Open the client at `http://localhost:5173/` and introduce the home page.
2. Select **Directory**. Search for a plant by name, apply a sunlight or bloom-season filter, and change the name sort order.
3. Save a plant as a favorite, then use the favorites filter to show the saved result.
4. Open **Sign in**, create a member account, and sign in.
5. In the **Member** workspace, add a sample plant and show it appearing in the directory. Edit the new entry, then delete it to demonstrate the full management workflow.
6. Refresh the directory to show that plant records are stored in the database, while favorites remain in that browser.
7. Optionally show `http://localhost:3000/api/health` to demonstrate the API and database connection status.

### Run the application locally

Requirements: Node.js, npm, and a running MongoDB instance.

From the `FinalProject` directory:

```sh
npm install
cp .env.example .env
```

Set a private, long random value for `JWT_SECRET` in `.env`. Keep `.env` local and do not commit it. The example configuration uses a local MongoDB database at `mongodb://127.0.0.1:27017/PlantDatabase`.

Optionally populate the database with sample plants:

```sh
npm run db:seed
```

**Warning:** Seeding permanently deletes all member accounts in the configured database. It upserts the sample plants and leaves other plant records unchanged.

Start the client and server together:

```sh
npm run dev
```

The Vite client is available at `http://localhost:5173/` and the API at `http://localhost:3000/`. To run either part separately, use `npm run dev:client` or `npm run dev:server`. Build the production client with `npm run build:client`.

## Technical Challenges

Loading environment variables consistently from the project root was a major technical challenge. The development scripts start the server from the `server` directory, while the project's `.env` file is at the `FinalProject` root. Since dotenv normally looks in the process's current working directory, the server could miss the root configuration.

The issue was diagnosed by comparing the server start script's working directory with dotenv's default file location. The server and seed scripts were updated to resolve `../.env` from their own file locations using Node's `import.meta.url` and path utilities. This makes both scripts load the same project-level configuration regardless of the directory from which they are launched.

## Future Improvements

1. **Location-aware recommendations:** Let users enter a ZIP code or garden region and prioritize plants appropriate for that area.
2. **Plant photos:** Add image uploads and image credits to make entries easier to recognize.
3. **Seasonal planning:** Provide a calendar or timeline showing bloom periods across a garden.
4. **Member-managed favorites:** Sync favorites to a member account so they are available across devices.
5. **More detailed member permissions:** Add roles and approval workflows if the catalog grows to include multiple contributors.
