# backend/ — not implemented

The source application has no backend. It is a static HTML/CSS/JS app with
no server, no REST/GraphQL API routes, no authentication, no middleware, and
no database access anywhere in the code (verified: zero `fetch()`/
`XMLHttpRequest`/database-client calls in the original file).

Nothing was migrated here because there is nothing to migrate. This folder
(and its `routes/`, `auth/`, `config/`, `middleware/`, `database/`
subfolders) is reserved structure for future work — e.g. if design sessions,
user accounts, or server-side report storage are added later.
