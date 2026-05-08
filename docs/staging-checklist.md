# Staging checklist for `kod-semi.ru`

## Current verified state

- `kod-semi.ru` resolves to `178.20.208.107`
- `www.kod-semi.ru` resolves to `178.20.208.107`
- `test.kod-semi.ru` should resolve to `178.20.208.107` after DNS propagation
- `https://kod-semi.ru` responds with HTTP `200`
- the live site appears to be a WordPress installation behind `nginx`

## Safe rollout strategy

1. Do not replace `kod-semi.ru` first.
2. Use `test.kod-semi.ru` as the public test stand address.
3. Deploy this project to the same server in a separate directory such as `/opt/kod-semi/staging`.
4. Expose the staging container only on `127.0.0.1:8081`.
5. Add a host `nginx` rule for `test.kod-semi.ru` that proxies to `127.0.0.1:8081`.
6. Issue an SSL certificate for `test.kod-semi.ru`.
7. Validate content and integrations on staging.
8. Only after approval, switch `kod-semi.ru` from the current WordPress site to the new production container on `127.0.0.1:8080`.

## Suggested server paths

- production: `/opt/kod-semi/production`
- staging: `/opt/kod-semi/staging`

## Suggested GitHub secrets

- `STAGING_SSH_HOST=178.20.208.107`
- `STAGING_SSH_PORT=22`
- `STAGING_SSH_USER=<your-user>`
- `STAGING_APP_PATH=/opt/kod-semi/staging`
- `STAGING_ENV_FILE=<contents of .env.staging>`
- `PRODUCTION_SSH_HOST=178.20.208.107`
- `PRODUCTION_SSH_PORT=22`
- `PRODUCTION_SSH_USER=<your-user>`
- `PRODUCTION_APP_PATH=/opt/kod-semi/production`
- `PRODUCTION_ENV_FILE=<contents of .env.production>`
