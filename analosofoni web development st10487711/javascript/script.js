// ===============================
// SIGN-UP FORM VALIDATION
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signupForm");

  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();
      let isValid = true;

      // Get form values
      let name = document.getElementById("name").value.trim();
      let surname = document.getElementById("surname").value.trim();
      let idNumber = document.getElementById("idNumber").value.trim();
      let email = document.getElementById("email").value.trim();
      let confirmEmail = document.getElementById("confirmEmail").value.trim();
      let password = document.getElementById("password").value.trim();
      let confirmPassword = document.getElementById("confirmPassword").value.trim();
      let terms = document.getElementById("terms").checked;

      // Clear old errors
      const errorSpans = signupForm.querySelectorAll(".error");
      errorSpans.forEach((span) => (span.textContent = ""));

      // NAME VALIDATION
      if (!/^[A-Za-z]+$/.test(name)) {
        showError("name", "Name must contain letters only.");
        isValid = false;
      }

      // SURNAME VALIDATION
      if (!/^[A-Za-z]+$/.test(surname)) {
        showError("surname", "Surname must contain letters only.");
        isValid = false;
      }

      // ID NUMBER VALIDATION
      if (!/^[0-9]{6,13}$/.test(idNumber)) {
        showError("idNumber", "ID number must be between 6–13 digits.");
        isValid = false;
      }

      // EMAIL VALIDATION
      if (email !== confirmEmail) {
        showError("confirmEmail", "Emails do not match.");
        isValid = false;
      }

      // PASSWORD VALIDATION (minimum 6 characters)
      if (password.length < 6) {
        showError("password", "Password must be at least 6 characters.");
        isValid = false;
      }

      if (password !== confirmPassword) {
        showError("confirmPassword", "Passwords do not match.");
        isValid = false;
      }

      // TERMS CHECK
      if (!terms) {
        showError("terms", "You must agree to the terms and privacy policy.");
        isValid = false;
      }

      if (isValid) {
        alert("Sign-Up Successful! Welcome to Hospice Charity Shop.");
        signupForm.reset();
      }
    });
  }

  // Helper function to show errors
  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorSpan = field.nextElementSibling;
    if (errorSpan) errorSpan.textContent = message;
  }

  // ===============================
  // LOGIN FORM VALIDATION
  // ===============================
  const loginForm = document.querySelector(".login-container form");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      let username = loginForm.querySelector("input[name='username']").value.trim();
      let password = loginForm.querySelector("input[name='password']").value.trim();

      // Clear previous error messages
      let loginError = document.querySelector(".login-error");
      if (!loginError) {
        loginError = document.createElement("p");
        loginError.classList.add("login-error");
        loginForm.appendChild(loginError);
      }
      loginError.textContent = "";
      loginError.style.color = "red";

      if (username === "" || password === "") {
        loginError.textContent = "All fields are required.";
        return;
      }

      alert("Login Successful!");
      loginForm.reset();
    });
  }
});
