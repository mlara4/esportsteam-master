
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  if (!form || !status) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector(
      'input[type="submit"], button[type="submit"]'
    );

    const originalText = submitButton
      ? (submitButton.value || submitButton.textContent)
      : "";

    if (submitButton) {
      submitButton.disabled = true;

      if ("value" in submitButton) {
        submitButton.value = "Sending...";
      } else {
        submitButton.textContent = "Sending...";
      }
    }

    status.textContent = "Sending your message...";
    status.style.color = "#555";

    try {
      const formData = new FormData(form);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(
          Object.fromEntries(formData.entries())
        )
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send message.");
      }

      status.textContent = result.message;
      status.style.color = "green";

      form.reset();

    } catch (error) {
      console.error("Contact form error:", error);

      status.textContent =
        error.message || "Something went wrong. Please try again.";

      status.style.color = "red";

    } finally {
      if (submitButton) {
        submitButton.disabled = false;

        if ("value" in submitButton) {
          submitButton.value = originalText;
        } else {
          submitButton.textContent = originalText;
        }
      }
    }
  });
});
