# CLAUDE.md

Ki.CL-daylight is the Daylight experiment, moved out of the Ki.CL host: the `daylight` remote that Ki.CL places on the site, and the small service that serves it. It has no API. Nothing here knows where it sits: the service answers at its own root (`/client`), and Ki.CL strips its own prefix before forwarding. The rules in `Ki.CL/CLAUDE.md` apply here too. The plan is step 8 in `federation-plan.md` at the root of the workspace; the experiment's own design is in `README.md`.

## Commands

```bash
make start            # first run: copies .env.template, installs, runs the standalone page
make run              # the standalone page on PORT (3700), with this service (`yarn serve`) and the remote's watch build (`yarn build:watch`)
make run.server       # the service on DAYLIGHT_SERVER_PORT (3701)
make test             # node:test through tsx
make words            # this repo's English to the local Ki.CL-i18n at I18N_URL; words.prune a release later
make typecheck        # both workspaces
make lint
```

## Server

- `Server/index.ts` serves the built remote at `/client`, sending the `.br` or `.gz` the build wrote beside each file (`Server/precompressed.ts`). Hashed assets are cached for a year, the rest revalidated. It stays private behind Cloud Run's invoker check, and `cloudbuild.yaml` stops a deploy that grants `allUsers`.

## Client

- `Client/src/client`, exposed as `./client`: `Daylight`, with routes relative to wherever the host places it (`:context?`, and anything else back to the bare path). `client/context` works out that place from the route, and every link to a place builds on it. The back link is what the nearest parent route's `handle.back` returns, the way React Router builds breadcrumbs.
- `Client/src/preview`, exposed as `./preview`: `Preview`, the globe with no places marked, for the pages that list the experiment. With `motion` it turns; without, it holds still on the visitor's place. Ki.CL loads both by these names, and places them where it likes.
- The name and the one-line description are `experiment` and `description` in `daylight.json`. Ki.CL reads both from this namespace for its cards and link previews, so those two keys are part of this unit's public contract, like its exposed modules.
- Words: `Client/src/locales/en-US/daylight.json`, sent to Ki.CL-i18n by the `Words` step before each deploy, and by `make words` to the local service.

## Standalone

`Client/src/standalone` is the page this repo runs on its own, at the root of `Client/index.html`, so `yarn development` and the build both land on it. The same Vite config places the other units the way Ki.CL does (`Client/src/standalone/units.ts`). `/api/client`, `/design` and `/i18n` go to the units at `KICL_API_CLIENT_URL`, `KICL_DESIGN_URL` and `KICL_I18N_URL`, and `/daylight` goes to this repo's own service, so the remote loads from `/daylight/client`. In development `Client/src/standalone/remotes.ts` points every remote registration, the remotes' own included, at those addresses.

The page imports the remote's own source, so it updates as it's edited. `/api` is a slim api inside the dev server (`Client/src/standalone/api.ts`). It composes identity and i18n from `~/.kicl/registry`, so each runs on this machine with `make registry.local` done, and `/api/session` asks identity for an anonymous session when the access token is missing. It runs none of the site api's checks, since nothing outside this machine reaches it. It only runs with an empty `KICL_API_URL`: by default `/api` goes to dev's api, and so do the API's client, the design system, the languages and `/assets`, while the page's code and this unit's own service stay on this machine. Point any of them at this machine while you work on it. Dev's api wants a Turnstile pass for a new session, so only then does the page get `TURNSTILE_SITE_KEY` and show the check. The page uses the API's client (`api/client`) for the language switcher's queries, as Ki.CL does. `/assets` goes to core, at `KICL_CORE_URL`.
