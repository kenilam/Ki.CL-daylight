# CLAUDE.md

Ki.CL-daylight is the Daylight experiment, moved out of the Ki.CL host: the `daylight` remote that Ki.CL places on the site, and the small service that serves it. It has no API. Nothing here knows where it sits: the service answers at its own root (`/client`), and Ki.CL strips its own prefix before forwarding. The rules in `Ki.CL/CLAUDE.md` apply here too. The plan is step 8 in `federation-plan.md` at the root of the workspace; the experiment's own design is in `README.md`.

## Commands

```bash
make start            # first run: copies .env.template, installs, runs the standalone page
make run              # the standalone page on PORT (3700)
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
- `Client/src/standalone`: the page this repo serves on its own, at the site's root, with its own session gate and Apollo client for the language switcher, set up with Ki.CL-i18n's backend.
- Words: `Client/src/locales/en-US/daylight.json`, sent to Ki.CL-i18n by the `Words` step before each deploy, and by `make words` to the local service.
