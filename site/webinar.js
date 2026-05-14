const webinarForm = document.querySelector("#webinar-form");

if (webinarForm) {
  const submitButton = webinarForm.querySelector(".webinar-submit");
  const requiredFields = Array.from(webinarForm.querySelectorAll("input[required]"));
  const emailField = webinarForm.querySelector('input[name="email"]');
  const phoneField = webinarForm.querySelector('input[name="phone"]');

  const isEmailValid = (value) => {
    const trimmed = value.trim();
    const parts = trimmed.split("@");

    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      return false;
    }

    const domainParts = parts[1].split(".");

    if (domainParts.length < 2) {
      return false;
    }

    return domainParts.every((part) => part.trim().length > 0);
  };

  const isPhoneValid = (value) => {
    const digits = value.replace(/\D/g, "");

    if (digits.length !== 11) {
      return false;
    }

    if (digits[0] !== "7" && digits[0] !== "8") {
      return false;
    }

    const operatorCode = digits.slice(1, 4);
    const subscriberNumber = digits.slice(4);

    if (operatorCode.length !== 3 || subscriberNumber.length !== 7) {
      return false;
    }

    if (/^0+$/.test(operatorCode) || /^0+$/.test(subscriberNumber)) {
      return false;
    }

    return true;
  };

  const updateSubmitState = () => {
    const allFilled = requiredFields.every((field) => {
      if (field.type === "checkbox") {
        return field.checked;
      }

      if (field === emailField) {
        return isEmailValid(field.value);
      }

      if (field === phoneField) {
        return isPhoneValid(field.value);
      }

      return field.value.trim() !== "";
    });

    submitButton.disabled = !allFilled;
  };

  webinarForm.addEventListener("input", updateSubmitState);
  webinarForm.addEventListener("change", updateSubmitState);
  webinarForm.addEventListener("submit", (event) => {
    if (submitButton.disabled) {
      event.preventDefault();
      return;
    }

    event.preventDefault();

    const formData = new FormData(webinarForm);
    const name = (formData.get("name") || "").toString().trim();
    const email = (formData.get("email") || "").toString().trim();
    const phone = (formData.get("phone") || "").toString().trim();
    const preferredSocial = (formData.get("preferred_social") || "Не указано").toString().trim();

    const subject = encodeURIComponent("Запись на вебинар");
    const body = encodeURIComponent(
      [
        `Имя: ${name}`,
        `Email: ${email}`,
        `Телефон: ${phone}`,
        `Предпочтительная социальная сеть: ${preferredSocial}`,
        "Согласие на обработку персональных данных: Да",
      ].join("\n")
    );

    window.location.href = `mailto:khlopinamv@gmail.com?subject=${subject}&body=${body}`;
  });

  updateSubmitState();
}
