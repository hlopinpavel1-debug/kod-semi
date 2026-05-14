(function () {
  var config = window.APP_CONFIG || {};
  var host = window.location.hostname || "localhost";
  var isLocalHost = host === "localhost" || host === "127.0.0.1";
  var inferredEnv = isLocalHost
    ? "local"
    : host.indexOf("test.") === 0
      ? "staging"
      : "production";
  var inferredSiteUrl = isLocalHost
    ? "http://localhost:8081"
    : window.location.origin;
  var inferredApiBaseUrl = isLocalHost
    ? "http://localhost:4000"
    : "https://api-" + host;
  var mergedConfig = {
    appEnv: config.appEnv || inferredEnv,
    siteUrl: config.siteUrl || inferredSiteUrl,
    apiBaseUrl: config.apiBaseUrl || inferredApiBaseUrl,
    contactEmail: config.contactEmail || "care@kod-semi.ru",
    formEndpoint: config.formEndpoint || "#contact"
  };
  var envPill = document.getElementById("env-pill");
  var emailLink = document.getElementById("email-link");
  var contactLink = document.getElementById("contact-link");
  var formLink = document.getElementById("form-link");
  var formLinkSecondary = document.getElementById("form-link-secondary");
  var siteUrlLabel = document.getElementById("site-url-label");
  var yearLabel = document.getElementById("year-label");
  var sliderPrevButtons = document.querySelectorAll("[data-slider-prev]");
  var sliderNextButtons = document.querySelectorAll("[data-slider-next]");

  if (envPill) {
    envPill.textContent = mergedConfig.appEnv.toUpperCase();
  }

  if (emailLink && mergedConfig.contactEmail) {
    emailLink.href = "mailto:" + mergedConfig.contactEmail;
    emailLink.textContent = mergedConfig.contactEmail;
  }

  if (siteUrlLabel && mergedConfig.siteUrl) {
    siteUrlLabel.textContent = mergedConfig.siteUrl;
  }

  if (contactLink && mergedConfig.contactEmail) {
    contactLink.href = "mailto:" + mergedConfig.contactEmail;
  }

  if (formLink && mergedConfig.formEndpoint) {
    formLink.href = mergedConfig.formEndpoint;
  }

  if (formLinkSecondary && mergedConfig.formEndpoint) {
    formLinkSecondary.href = mergedConfig.formEndpoint;
  }

  if (yearLabel) {
    yearLabel.textContent = String(new Date().getFullYear());
  }

  function scrollSlider(name, direction) {
    var slider = document.querySelector('[data-slider="' + name + '"]');
    if (!slider) {
      return;
    }

    var offset = Math.max(slider.clientWidth * 0.82, 280) * direction;
    slider.scrollBy({ left: offset, behavior: "smooth" });
  }

  sliderPrevButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      scrollSlider(button.getAttribute("data-slider-prev"), -1);
    });
  });

  sliderNextButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      scrollSlider(button.getAttribute("data-slider-next"), 1);
    });
  });
})();
