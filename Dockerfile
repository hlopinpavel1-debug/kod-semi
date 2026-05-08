FROM nginx:1.27-alpine

COPY site/ /usr/share/nginx/html/
COPY docker/default.conf.template /etc/nginx/templates/default.conf.template
COPY docker/entrypoint.sh /entrypoint.sh

RUN chmod +x /entrypoint.sh

ENV PORT=80
ENV APP_ENV=production
ENV SITE_URL=https://family-portal.example
ENV API_BASE_URL=https://api.family-portal.example
ENV CONTACT_EMAIL=care@family-portal.example
ENV FORM_ENDPOINT=https://forms.family-portal.example/request

ENTRYPOINT ["/entrypoint.sh"]

