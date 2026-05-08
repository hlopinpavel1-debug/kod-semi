# Portal for Family Psychology

Light-themed starter portal for a family psychology practice or media project. The repository is prepared from scratch with:

- a responsive landing portal in warm, bright colors;
- isolated `staging` and `production` environments;
- Docker-based deployment through `nginx`;
- GitHub Actions templates for automatic deploys to separate servers.

## Project structure

- `site/` - static portal files
- `docker/` - `nginx` config and container entrypoint
- `infra/nginx/` - example host `nginx` config for `kod-semi.ru` and `test.kod-semi.ru`
- `docs/` - deployment notes and checklists
- `.github/workflows/` - CI/CD workflows for `staging` and `production`
- `.env.staging.example` - example variables for the test stand
- `.env.production.example` - example variables for production

## Local start

If Docker is available on the target machine:

```bash
cp .env.staging.example .env.staging
docker compose -f docker-compose.staging.yml up --build
```

The test stand will be available on `http://localhost:8081`.

For production:

```bash
cp .env.production.example .env.production
docker compose -f docker-compose.production.yml up --build -d
```

## Environment variables

Both environments support the same variables:

```env
APP_ENV=staging
PORT=80
SITE_URL=https://test.kod-semi.ru
API_BASE_URL=https://api-test.kod-semi.ru
CONTACT_EMAIL=care@kod-semi.ru
FORM_ENDPOINT=https://test.kod-semi.ru/request
```

## Deployment model

Recommended branch strategy:

- `staging` -> test stand on `test.kod-semi.ru`
- `main` -> production

Each workflow:

1. connects to the target server over SSH;
2. syncs the current repository contents to the specified directory;
3. writes environment variables from GitHub Secrets;
4. runs `docker compose` with the matching environment file.

## GitHub setup

Create a separate GitHub repository, then connect this local project:

```bash
git remote add origin git@github.com:YOUR_ORG/YOUR_REPO.git
git add .
git commit -m "Initial portal setup"
git push -u origin main
git checkout -b staging
git push -u origin staging
```

If the remote repository already exists and uses HTTPS:

```bash
git remote add origin https://github.com/YOUR_ORG/YOUR_REPO.git
```

For this project, the target repository is:

```bash
git remote add origin https://github.com/aeshalygin-beep/kod_semi.git
```

## Required GitHub Secrets

For `staging`:

- `STAGING_SSH_HOST`
- `STAGING_SSH_PORT`
- `STAGING_SSH_USER`
- `STAGING_SSH_KEY`
- `STAGING_APP_PATH`
- `STAGING_ENV_FILE`

For `production`:

- `PRODUCTION_SSH_HOST`
- `PRODUCTION_SSH_PORT`
- `PRODUCTION_SSH_USER`
- `PRODUCTION_SSH_KEY`
- `PRODUCTION_APP_PATH`
- `PRODUCTION_ENV_FILE`

Example value for `STAGING_ENV_FILE`:

```env
APP_ENV=staging
PORT=80
SITE_URL=https://test.kod-semi.ru
API_BASE_URL=https://api-test.kod-semi.ru
CONTACT_EMAIL=care@kod-semi.ru
FORM_ENDPOINT=https://test.kod-semi.ru/request
```

## Server requirements

- Docker with Compose plugin installed
- SSH access for GitHub Actions
- `rsync` installed on the target server
- DNS records for `test` and `production`
- Reverse proxy or open ports according to your infrastructure

## Current infrastructure notes

- `kod-semi.ru` already resolves to `178.20.208.107`
- `www.kod-semi.ru` already resolves to `178.20.208.107`
- `test.kod-semi.ru` should point to `178.20.208.107`
- `kod-semi.ru` currently serves a live site, likely WordPress behind `nginx`
- the current server uses `HestiaCP` with an existing web user `kodsemi`
- the active test stand is served directly from `/home/kodsemi/web/test.kod-semi.ru/public_html`

Because the live site already exists on `kod-semi.ru`, the recommended first step is to publish the new portal on `test.kod-semi.ru` and only later switch the main domain.

## Next steps

This starter is ready for:

- filling in real texts, programs, and therapist profiles;
- connecting a backend or CRM through `API_BASE_URL` and `FORM_ENDPOINT`;
- replacing placeholder domains with your real infrastructure.
