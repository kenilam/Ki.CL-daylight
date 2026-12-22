# CLAUDE.md

Ki.CL-daylight is the Daylight experiment, moved out of the Ki.CL host: the `daylight` remote that Ki.CL places on the site, and the small service that serves it. It has no API. Nothing here knows where it sits: the service answers at its own root (`/client`), and Ki.CL strips its own prefix before forwarding. The rules in `Ki.CL/CLAUDE.md` apply here too. The plan is step 8 in `federation-plan.md` at the root of the workspace; the experiment's own design is in `README.md`.

## Commands

```bash
make start            # first run: copies .env.template to .env and stops for you to fill it in; then installs and runs the page
make run              # the page on PORT, with this service (`yarn serve`) and the remote's watch build (`yarn build:watch`)
make run.server       # the service on DAYLIGHT_SERVER_PORT
make test             # node:test through tsx
make words            # this repo's English to Ki.CL-i18n at KICL_I18N_URL; words.prune a release later
make typecheck        # both workspaces
make lint
```

## Environment

Every value that changes between machines or deployments comes from `.env`, and `.env.template` lists the names, each to be filled in or, where it's optional below, left empty. The dev server and the build (`Client/vite.config.ts`), the service (`Server/environment.ts`) and `scripts/words.mjs` each read what they need, and stop at startup with `<NAME> is not set in .env` when one is missing. A build needs only `KICL_HOST_URL`. On Cloud Run the service's values are set on the service.

- `PORT` is the page's port. `DAYLIGHT_SERVER_PORT` is this service's, since the page holds `PORT` locally. Cloud Run sets only `PORT`, and the service takes it there.
- `KICL_IDENTITY_URL` is Ki.CL-identity's root, dev's by default, which the page's api composes and asks for sessions.
- `KICL_API_URL`, `KICL_DESIGN_URL`, `KICL_I18N_URL` and `KICL_NOTIFICATION_URL` are the roots of the units the page places at `/api/client`, `/design`, `/i18n` and `/notification`, the last for the bell, whose service the page's api composes too. `KICL_CORE_URL` is core, for `/assets`. `KICL_DAYLIGHT_URL` is this repo's own service, for `/daylight`. `make words` sends this repo's English to `KICL_I18N_URL` too.
- `KICL_CLIENT_KEY` is the key every service checks first. The page's proxy and its own api send it as `x-client-key` on everything they forward or call, so a browser never sees it. The service checks it too, and the deploy's `Words` step reads it from the secret named in the `_CLIENT_KEY_SECRET` substitution. It is the key of the environment the URLs point at.
- `KICL_HOST_URL` is the host the build reads the types of the api, the design system, i18n and the bell through, at `/api/client/@mf-types.zip`, `/design/client/@mf-types.zip`, `/i18n/client/@mf-types.zip` and `/notification/client/@mf-types.zip`, since the host adds the client key and the build never holds it. Locally it's dev's, `https://dev.ki-cl.com`; the deploy passes the `_HOST_URL` substitution as a build argument, dev's or production's. The image stops when the build made no `@mf-types.zip` of its own, because the federation plugin only logs a failed type build.

## Server

- `Server/index.ts` serves the built remote at `/client`, sending the `.br` or `.gz` the build wrote beside each file (`Server/precompressed.ts`). Hashed assets are cached for a year, the rest revalidated. It checks one thing first: every request must carry `x-client-key` matching `KICL_CLIENT_KEY` (`Server/client-key.ts`). Cloud Run lets anyone reach it, so the key is what keeps it closed.
- The image bundles the server with esbuild (`yarn build:server`, into `Server/dist/index.js`) and starts it with `node` alone. Starting it through `yarn serve` kept two yarn processes, tsx's CLI and esbuild running beside it, about 140 MiB in a 512 MiB container. The server runs from the repo root, in the image and under `yarn serve`, and opens its files by paths from there (`Client/dist`, `.env`), because inside the bundle every module's `import.meta.url` is the bundle's own.

## Client

- `Client/src/client`, exposed as `./client`: `Daylight`, with routes relative to wherever the host places it (`:context?`, and anything else back to the bare path). `client/context` works out that place from the route, and every link to a place builds on it. The back link is what the nearest parent route's `handle.back` returns, the way React Router builds breadcrumbs.
- `Client/src/preview`, exposed as `./preview`: `Preview`, the globe with no places marked, for the pages that list the experiment. With `motion` it turns; without, it holds still on the visitor's place. Ki.CL loads both by these names, and places them where it likes.
- The name and the one-line description are `experiment` and `description` in `daylight.json`. Ki.CL reads both from this namespace for its cards and link previews, so those two keys are part of this unit's public contract, like its exposed modules. `summary` is part of it too: a paragraph Ki.CL writes into the page and its Markdown twin for a reader that can't run the page, so it has no placeholder in it.
- Words: `Client/src/locales/en-US/daylight.json`, sent to Ki.CL-i18n by the `Words` step before each deploy, and by `make words` to the local service.

## The page

`Client` is a Vite app: `index.html` loads `src/index.tsx`, and `src` holds the page beside the remote's own parts, which are all the federation config exposes, so `yarn development` and the build both land on it. `vite.config.ts` places the other units the way Ki.CL does, with Vite's own proxy. `/api/client`, `/design`, `/i18n` and `/notification` go to the units at `KICL_API_URL`, `KICL_DESIGN_URL`, `KICL_I18N_URL` and `KICL_NOTIFICATION_URL`, and `/daylight` goes to this repo's own service, so the remote loads from `/daylight/client`.

The page imports the remote's own source, so it updates as it's edited. `/api` is the page's own api, `api.ts`, a Vite plugin beside the config. It composes identity, i18n and notifications from their `KICL_<NAME>_URL`, dev's or this machine's, through Apollo Federation's `{ _service { sdl } }`. The page always runs it, and it sends `KICL_CLIENT_KEY` to every service it calls.

`/api/session` verifies the access token and asks identity for what the browser's session lacks: its `aud`, a renewal, or a new anonymous session, with no Turnstile check here. Identity writes the cookies, and the page's api passes on `Set-Cookie` from identity alone. Beyond that token, the page's api runs none of Ki.CL-api's checks, since nothing outside this machine reaches it.

`KICL_API_URL` is only where Ki.CL-api's client comes from. That client, the design system, the languages and `/assets` come from wherever `.env` points them, dev's or this machine's, while the page's code and this unit's own service stay on this machine. The page uses Ki.CL-api's client (`api/client`) for the language switcher's queries, as Ki.CL does. `/assets` goes to core, at `KICL_CORE_URL`.

The page's route is guarded by `checkSession` (`src/session`), which asks `/api/session` before the page shows. When the browser still has no session, the page shows a 401 with a Try again button. `Session` around the page repairs the session when the page's api refuses it, and tells the visitor in the bell when their signed-in session ended.
