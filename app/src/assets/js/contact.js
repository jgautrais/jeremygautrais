// Contact form: POST the fields as JSON to /api/contact (contact-api service).
// The destination address lives in that service, never in the site.

const form = document.querySelector(".form");

if (form) {
  const status = form.querySelector(".form__status");
  const button = form.querySelector("button[type='submit']");

  const setStatus = (text, isError = false) => {
    status.textContent = text;
    status.classList.toggle("form__status--error", isError);
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));

    button.disabled = true;
    setStatus("Sending…");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });
      if (response.status === 422) {
        setStatus("Please check your name, email and message (5 characters minimum).", true);
        return;
      }
      if (response.status === 429) {
        setStatus("Too many messages. Please try again later.", true);
        return;
      }
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("Thanks! Your message is sent.");
    } catch {
      setStatus("Something went wrong. Please try again later or reach me on LinkedIn.", true);
    } finally {
      button.disabled = false;
    }
  });
}
