document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("feedbackForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop normal submit first

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const error = document.getElementById("error");

    if (name.value.trim().length < 3) {
      error.textContent = "Name must be at least 3 characters.";
      return;
    }
    if (!email.value.match(/^[^ ]+@[^ ]+\.[a-z]{2,3}$/)) {
      error.textContent = "Enter a valid email.";
      return;
    }
    if (message.value.trim().length < 3) {
      error.textContent = "Message must be at least 3 characters.";
      return;
    }

    error.textContent = "";

    if (confirm("Are you sure you want to submit feedback?")) {
      form.submit(); // now really submit
    }
  });
});
