const FORMSPREE_ENDPOINT =
  "https://formspree.io/f/mgaylwwz";
const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-form-status");
const contactNotice = document.querySelector("#contact-notice");

if (!(contactForm instanceof HTMLFormElement)) {
  throw new Error("Contact form was not found.");
}

if (
  !(contactStatus instanceof HTMLElement) ||
  !(contactNotice instanceof HTMLElement)
) {
  throw new Error("Contact form status message was not found.");
}

const submitButton = contactForm.querySelector('button[type="submit"]');

if (!(submitButton instanceof HTMLButtonElement)) {
  throw new Error("Contact form submit button was not found.");
}

const endpointConfigured =
  FORMSPREE_ENDPOINT.startsWith("https://formspree.io/f/") &&
  !FORMSPREE_ENDPOINT.includes("REPLACE_WITH_FORM_ID");

if (endpointConfigured) {
  contactNotice.hidden = true;
}

let validationAttempted = false;
let isSubmitting = false;
const originalButtonText = submitButton.textContent;

function setStatus(message, state) {
  contactStatus.textContent = message;
  contactStatus.dataset.state = state;
}

function validateField(field) {
  field.setCustomValidity("");

  if (
    (field.name === "name" || field.name === "subject") &&
    field.value.length > 0 &&
    field.value.trim().length === 0
  ) {
    field.setCustomValidity("Please enter a value that is not just spaces.");
  } else if (
    field.name === "message" &&
    field.value.trim().length < 10
  ) {
    field.setCustomValidity("Please enter at least 10 non-space characters.");
  }
}

contactForm.addEventListener(
  "invalid",
  (event) => {
    validationAttempted = true;
    const field = event.target;
    if (
      field instanceof HTMLInputElement ||
      field instanceof HTMLTextAreaElement
    ) {
      validateField(field);
      field.setAttribute("aria-invalid", "true");
    }
  },
  true,
);

contactForm.addEventListener("input", (event) => {
  const field = event.target;
  if (
    !(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)
  ) {
    return;
  }

  validateField(field);

  if (field.validity.valid) {
    field.removeAttribute("aria-invalid");
  } else if (validationAttempted) {
    field.setAttribute("aria-invalid", "true");
  }
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (isSubmitting) {
    return;
  }

  for (const field of contactForm.querySelectorAll("input, textarea")) {
    validateField(field);
  }

  if (!contactForm.checkValidity()) {
    validationAttempted = true;
    contactForm.reportValidity();
    return;
  }

  if (!endpointConfigured) {
    setStatus(
      "Not sent: Formspree is not configured yet. Your message has not been sent.",
      "error",
    );
    return;
  }

  isSubmitting = true;
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  setStatus("Sending your message...", "loading");

  const formData = new FormData(contactForm);
  for (const fieldName of ["name", "email", "subject", "message"]) {
    const value = formData.get(fieldName);
    if (typeof value === "string") {
      formData.set(fieldName, value.trim());
    }
  }

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      setStatus(
        "We couldn't send your message. Please try again later.",
        "error",
      );
      return;
    }

    setStatus("Your message was sent successfully. Thank you!", "success");
    contactForm.reset();
    validationAttempted = false;
    for (const field of contactForm.querySelectorAll("input, textarea")) {
      field.removeAttribute("aria-invalid");
      field.setCustomValidity("");
    }
  } catch {
    setStatus(
      "We couldn't send your message due to a connection error. Please try again.",
      "error",
    );
  } finally {
    isSubmitting = false;
    submitButton.disabled = false;
    submitButton.textContent = originalButtonText;
  }
});
