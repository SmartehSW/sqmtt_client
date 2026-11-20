# Local development certificate

The dashboard never needs HTTPS itself — in the cluster it sits behind the
edge nginx, which terminates TLS. This directory exists only for the optional
`server.https` block in `vite.config.ts`, which is commented out by default.

Keys are **not** committed (see `.gitignore`). Generate a throwaway pair when
you want to test `npm run dev` over HTTPS:

```sh
mkdir -p cert
openssl req -x509 -newkey rsa:2048 -nodes -keyout cert/server.key \
  -out cert/server.crt -days 365 -subj "/CN=localhost"
```

Then point the Vite block at the two files:

```ts
https: {
  key: fs.readFileSync("./cert/server.key"),
  cert: fs.readFileSync("./cert/server.crt"),
},
```

Anything in this directory is a local artefact: never copy it into an image or
a deployment.
