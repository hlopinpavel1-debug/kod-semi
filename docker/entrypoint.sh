#!/bin/sh
set -eu

cat > /usr/share/nginx/html/config.js <<EOF
window.APP_CONFIG = {
  appEnv: "${APP_ENV:-production}",
  siteUrl: "${SITE_URL:-https://family-portal.example}",
  apiBaseUrl: "${API_BASE_URL:-https://api.family-portal.example}",
  contactEmail: "${CONTACT_EMAIL:-care@family-portal.example}",
  formEndpoint: "${FORM_ENDPOINT:-https://forms.family-portal.example/request}"
};
EOF

exec nginx -g 'daemon off;'

