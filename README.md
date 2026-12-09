# SURHUM AGRO

Nuxt application for the SURHUM AGRO public catalogue, customer accounts, and admin workspace.

## Run locally

1. Copy `.env.example` to `.env`.
2. Set `NUXT_MONGODB_URI` to the complete MongoDB Atlas connection URI, including the database user's username, password, and cluster host. URL encode special characters in the username or password.
3. Set `NUXT_MONGODB_DB` to the database name, normally `SURHUM-AGRO`.
4. Install dependencies and start Nuxt:

```sh
npm install
npm run dev
```

## Deploy on Vercel

The local `.env` file is intentionally ignored by Git. Vercel cannot read it from this repository, so add the server variables in **Vercel → Project → Settings → Environment Variables**:

| Variable | Value |
| --- | --- |
| `NUXT_MONGODB_URI` | The full Atlas connection URI, with valid credentials and cluster hostname |
| `NUXT_MONGODB_DB` | `SURHUM-AGRO` |

Set them for **Production** and for **Preview** if preview deployments should use MongoDB. Do not wrap dashboard values in quotes. `NUXT_MONGODB_USERNAME` and `NUXT_MONGODB_PASSWORD` by themselves are not used by the app; the username and password must be part of `NUXT_MONGODB_URI`.

After saving the variables, redeploy. Vercel applies environment variable changes to new deployments, not to deployments that are already live. Then open `/api/health`; a working database returns HTTP 200. If it reports a MongoDB network or authentication error, verify the Atlas database user credentials and Atlas Network Access for the Vercel deployment.

The home page is prerendered as a static asset to avoid a serverless function cold start on the first visit. API routes such as login, registration, and the product catalogue still run as server functions.

## Administrator account

Administrator creation and password reset are one-off local commands. Configure `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` locally, then run `npm run admin:create` or `npm run admin:reset-password`. These values are not needed by Vercel for normal admin sign-in; the admin role and password hash are stored in MongoDB.
