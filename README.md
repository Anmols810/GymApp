# GymApp

Dark gym management dashboard built with React and Vite. It talks to an existing Spring Boot API. This folder does not change the backend.

## Run it

```bash
cd gym-frontend
npm install
npm run dev
```

Open http://localhost:5173.

The API base URL is read from `.env`:

```
VITE_API_BASE_URL=http://astgym.ap-southeast-2.elasticbeanstalk.com/
```

Change that value if your backend runs somewhere else. Components never hardcode the URL.

`npm run dev` proxies `/subs` through Vite to that URL, so the browser does not need a CORS header during local development. A production build calls `VITE_API_BASE_URL` directly, and the API must then allow the frontend origin.

## Endpoints this app calls

| Method | Endpoint | Used for |
| --- | --- | --- |
| GET | `/subs` | All subscribers, and `?sort=id\|name\|email\|plan` |
| GET | `/subs/{id}` | One subscriber |
| GET | `/subs/search?keyword=` | Search |
| POST | `/subs` | Create a subscriber (no id in the body) |
| PUT | `/subs` | Update a subscriber (id included) |
| DELETE | `/subs/{id}` | Delete. The response body is ignored. |

The browser will block these calls unless the API allows the Vite origin (`http://localhost:5173`). A `@CrossOrigin` annotation on the subscriber controller is enough.

## Screens

- **Dashboard** loads `GET /subs`, then counts members, counts distinct plans, lists the five highest IDs, and builds the plan bars in the browser.
- **Members** lists, searches (400ms debounce), sorts, views, edits, and deletes subscribers.
- **Add Member** validates the form, then sends `POST /subs` and opens the member list after a successful save.

Clearing the search box loads the full list again.
