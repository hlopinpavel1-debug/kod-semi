(function () {
  var config = window.APP_CONFIG || {};
  var envPill = document.getElementById("env-pill");
  var emailLink = document.getElementById("email-link");
  var contactLink = document.getElementById("contact-link");
  var formLink = document.getElementById("form-link");
  var formLinkSecondary = document.getElementById("form-link-secondary");
  var siteUrlLabel = document.getElementById("site-url-label");
  var yearLabel = document.getElementById("year-label");

  if (envPill) {
    envPill.textContent = (config.appEnv || "local").toUpperCase();
  }

  if (emailLink && config.contactEmail) {
    emailLink.href = "mailto:" + config.contactEmail;
    emailLink.textContent = config.contactEmail;
  }

  if (siteUrlLabel && config.siteUrl) {
    siteUrlLabel.textContent = config.siteUrl;
  }

  if (contactLink && config.contactEmail) {
    contactLink.href = "mailto:" + config.contactEmail;
  }

  if (formLink && config.formEndpoint) {
    formLink.href = config.formEndpoint;
  }

  if (formLinkSecondary && config.formEndpoint) {
    formLinkSecondary.href = config.formEndpoint;
  }

  if (yearLabel) {
    yearLabel.textContent = String(new Date().getFullYear());
  }
})();
