(() => {
  const copyButton = document.querySelector("[data-copy-email]");
  const copyFeedback = document.querySelector("#copy-email-feedback");
  const emailAddress = "niranjanrajs1211@gmail.com";
  let feedbackTimeout;

  if (copyButton && copyFeedback) {
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(emailAddress);
        copyFeedback.textContent = "Copied";
        copyFeedback.classList.remove("is-error");
        window.clearTimeout(feedbackTimeout);
        feedbackTimeout = window.setTimeout(() => {
          copyFeedback.textContent = "";
        }, 1800);
      } catch (error) {
        console.error("Could not copy the contact email.", error);
        copyFeedback.textContent = "Copy failed";
        copyFeedback.classList.add("is-error");
      }
    });
  }

  const form = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#contact-form-status");

  if (!form || !formStatus) return;

  const fields = [
    {
      input: form.elements.namedItem("name"),
      message: "Please enter your name.",
      validate: (input) => input.value.trim().length > 0
    },
    {
      input: form.elements.namedItem("email"),
      message: "Please enter a valid email address.",
      validate: (input) => input.value.trim().length > 0 && input.validity.valid
    },
    {
      input: form.elements.namedItem("message"),
      message: "Please enter a message.",
      validate: (input) => input.value.trim().length > 0
    }
  ];

  const setFieldError = (field, message) => {
    const errorElement = document.getElementById(field.input.getAttribute("aria-describedby"));
    errorElement.textContent = message;
    field.input.setAttribute("aria-invalid", String(Boolean(message)));
  };

  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.validate(field.input)) setFieldError(field, "");
      formStatus.textContent = "";
      formStatus.classList.remove("is-success", "is-error");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    formStatus.classList.remove("is-success", "is-error");

    let firstInvalidField;
    fields.forEach((field) => {
      const isValid = field.validate(field.input);
      setFieldError(field, isValid ? "" : field.message);
      if (!isValid && !firstInvalidField) firstInvalidField = field.input;
    });

    if (firstInvalidField) {
      firstInvalidField.focus();
      formStatus.textContent = "Please correct the highlighted fields.";
      formStatus.classList.add("is-error");
      return;
    }

    const action = form.getAttribute("action").trim();
    if (action.toLowerCase().startsWith("mailto:")) {
      const name = form.elements.namedItem("name").value.trim();
      const email = form.elements.namedItem("email").value.trim();
      const message = form.elements.namedItem("message").value.trim();
      const subject = `Portfolio message from ${name}`;
      const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
      const recipient = action.slice("mailto:".length);
      const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      formStatus.textContent = "Opening your email app with the message ready to send.";
      formStatus.classList.add("is-success");
      window.location.href = mailto;
      return;
    }

    formStatus.textContent = "Submitting your message...";
    HTMLFormElement.prototype.submit.call(form);
  });
})();
