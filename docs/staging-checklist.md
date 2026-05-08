# Staging checklist for `kod-semi.ru`

## Current verified state

- `kod-semi.ru` resolves to `178.20.208.107`
- `www.kod-semi.ru` resolves to `178.20.208.107`
- `test.kod-semi.ru` should resolve to `178.20.208.107` after DNS propagation
- `https://kod-semi.ru` responds with HTTP `200`
- the live site appears to be a WordPress installation behind `nginx`
- the server is running `HestiaCP`
- the test stand directory is `/home/kodsemi/web/test.kod-semi.ru/public_html`

## Safe rollout strategy

1. Do not replace `kod-semi.ru` first.
2. Use `test.kod-semi.ru` as the public test stand address.
3. Publish the static portal into `/home/kodsemi/web/test.kod-semi.ru/public_html`.
4. Validate content and integrations on the live test stand.
5. Only after approval, replace the production document root for `kod-semi.ru` or create a separate production rollout plan.

## Suggested server paths

- production: `/home/kodsemi/web/kod-semi.ru/public_html`
- staging: `/home/kodsemi/web/test.kod-semi.ru/public_html`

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
