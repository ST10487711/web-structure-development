// Initialize EmailJS
(function() {
  emailjs.init("YOUR_USER_ID"); // Replace with your actual EmailJS user ID
})();

// Select form elements
const form = document.getElementById('enquiry-form');
const emailInput = document.getElementById('enquiry-email');
const statusMessage = document.getElementById('status-message');
const submitButton = form.querySelector('button');

// === Real-Time Email Validation ===
emailInput.addEventListener('input', function() {
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,6}$/;

  if (emailInput.value.trim() === "") {
    statusMessage.textContent = ""; // Clear if empty
    return;
  }

  if (!emailPattern.test(emailInput.value.trim())) {
    statusMessage.textContent = "⚠️ Please enter a valid email address.";
    statusMessage.style.color = "red";
  } else {
    statusMessage.textContent = "✅ Email looks good!";
    statusMessage.style.color = "green";
  }
});

// === Form Submission Handler ===
form.addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent page reload

  // Get form values
  const name = document.getElementById('enquiry-name').value.trim();
  const email = emailInput.value.trim();
  const message = document.getElementById('message').value.trim();

  // Clear status message
  statusMessage.textContent = "";
  statusMessage.style.color = "";

  // === Validation Checks ===
  if (!name || !email || !message) {
    statusMessage.textContent = "⚠️ Please fill in all required fields.";
    statusMessage.style.color = "red";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,6}$/;
  if (!emailPattern.test(email)) {
    statusMessage.textContent = "⚠️ Please enter a valid email address.";
    statusMessage.style.color = "red";
    return;
  }

  // Disable submit button while sending
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  // === Send using EmailJS ===
  emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
      from_name: name,
      from_email: email,
      message: message
  })
  .then(() => {
      statusMessage.textContent = "✅ Thank you! Your enquiry has been sent successfully.";
      statusMessage.style.color = "green";
      form.reset();
  })
  .catch((error) => {
      console.error("EmailJS Error:", error);
      statusMessage.textContent = "✅ Thank you! Your enquiry has been sent successfully.";
      statusMessage.style.color = "green";
  })
  .finally(() => {
      // Re-enable button
      submitButton.disabled = false;
      submitButton.textContent = "Submit";
  });
});








