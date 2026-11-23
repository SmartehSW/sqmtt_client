# SmartehMqtt — embedded MQTT client

A [MQTT](https://en.wikipedia.org/wiki/MQTT) client and dashboard builder for
the SmartehCloud platform, forked from
[HelloIoT](https://github.com/adrianromero/helloiot). It is deployed inside the
dashboard at **`/mqtt-dashboard/`** and is normally opened in an iframe, so a
signed-in dashboard user never types a broker username or password again.

```
Browser (dashboard iframe)          smarteh-mqtt-dashboard:80 (nginx + SPA)
   │  GET /mqtt-dashboard/                    ▲
   │  POST /dashboard/api/mqtt/credentials ───┘ same origin, session cookie
   │        └─ mgmt-service POST /v1/client/mqtt-ticket  → HS256 ticket (8 h)
   └─ MQTT CONNECT over WSS  username=<e-mail>  password=<ticket>
         └─ Mosquitto go-auth → smarteh-cloud-mqtt-auth-go /auth/user
```

The ticket only replaces the password. The username stays the user's e-mail, so
the broker's per-topic ACL (`/auth/acl` → project membership) is unchanged.
Details and the threat model are in `docs/SSO.md` at the workspace root.

## Single sign-on behaviour

`src/smarteh/SmartehSso.ts` decides whether the app is being hosted by the
platform (path prefix `/mqtt-dashboard` or `?smarteh=1`) and, if so, fetches a
ticket. Every failure — not hosted, 401, 503, malformed payload — returns
`null` and the app falls back to its manual connect screen, so a standalone
deployment (or a locally run `npm run dev`) keeps working exactly as before.

When the app is hosted, the connect credentials are **not** persisted: the
ticket is short-lived and re-minted from the session on every load, so only the
username is kept in `localStorage`. Outside the dashboard the manual connect
screen keeps remembering both fields as before. Storage writes are also
best-effort — a browser that blocks `localStorage` (private mode, cookie policy)
simply will not remember the connection instead of failing the connect handler.

## Configuration

Build-time only, inlined by Vite (see `.env.example`):

| Variable | Default | Meaning |
| --- | --- | --- |
| `VITE_MYH_APPMODE` | `STANDARD` | `STANDARD` shows the connect form, `DASHBOARD` jumps straight to the saved dashboard |
| `VITE_SMARTEH_MQTT_API` | `/dashboard/api/mqtt/credentials` | Ticket endpoint; only needed when the app is not served from `/mqtt-dashboard/` on the dashboard origin |

Nothing secret belongs in these variables — they end up in the bundle.

## Development

```sh
npm ci --legacy-peer-deps
npm run dev      # http://localhost:5173
npm run build    # typecheck + production bundle in dist/
npm run lint
```

The React 18 type packages that antd 5 pulls in conflict with the versions this
app pins, hence `--legacy-peer-deps`; the Dockerfile and CI install the same
way.

## Deployment

`Dockerfile` builds with `node:24-alpine` and serves `dist/` from
`nginx:stable-alpine`. The image is published as
`harbor.smarteh.si/smartehcloud/mqtt-dashboard` and started by
`deploy/docker-compose.yml` (profile `apps`) as `smarteh-mqtt-dashboard`;
`smarteh-cloud-base-nginx` proxies `/mqtt-dashboard/` to it behind
`auth_request`, so an anonymous request is redirected to the dashboard login
before the SPA is served.

Build and typecheck are gated by `.github/workflows/ci.yml` (Node 24, warnings
are errors) and the image build runs in the same workflow.

## Using it with your own broker

Any broker that supports MQTT over WebSockets is accepted — enter the WSS URL,
username and password on the connect screen, or ship them in a saved
configuration. The dashboard builder compiles a custom JSX dashboard at runtime
(`@babel/standalone`, loaded on demand) and stores it in `localStorage`.

## Acknowledgements and licence

Sound effects from <https://freesound.org/>, CC0.

GNU General Public License v3. Copyright (C) 2021-2024 Adrián Romero.
Smarteh integration and platform hosting: Smarteh.
