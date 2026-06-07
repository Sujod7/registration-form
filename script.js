document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();


  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");


  clearErrors();

  let isValid = true;

  if (name.value.trim() === "") {
    setError(name, "Name is required");
    isValid = false;
  } else {
    setSuccess(name);
  }

 
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email.value.trim() === "") {
    setError(email, "Email is required");
    isValid = false;
  } else if (!emailPattern.test(email.value.trim())) {
    setError(email, "Invalid email format");
    isValid = false;
  } else {
    setSuccess(email);
  }

  
  if (password.value.trim() === "") {
    setError(password, "Password is required");
    isValid = false;
  } else if (password.value.length < 6) {
    setError(password, "Password must be at least 6 characters");
    isValid = false;
  } else {
    setSuccess(password);
  }

  
  if (confirmPassword.value.trim() === "") {
    setError(confirmPassword, "Confirm your password");
    isValid = false;
  } else if (confirmPassword.value !== password.value) {
    setError(confirmPassword, "Passwords do not match");
    isValid = false;
  } else {
    setSuccess(confirmPassword);
  }

 
  if (isValid) {
  const success = document.createElement("div");
  success.className = "alert alert-success mt-3";
  success.innerText = "Registration successful! Redirecting...";

  document.getElementById("registerForm").appendChild(success);

  setTimeout(() => {
    window.location.href = "thankyou.html";
  }, 2000);
}
});



function setError(input, message) {
  const parent = input.parentElement;

  input.classList.add("is-invalid");
  input.classList.remove("is-valid");

  let error = parent.querySelector(".error-message");

  if (!error) {
    error = document.createElement("small");
    error.className = "error-message text-danger";
    parent.appendChild(error);
  }

  error.innerText = message;
}


function setSuccess(input) {
  const parent = input.parentElement;

  input.classList.remove("is-invalid");
  input.classList.add("is-valid");

  let error = parent.querySelector(".error-message");
  if (error) {
    error.remove();
  }
}


function clearErrors() {
  document.querySelectorAll(".form-control").forEach(input => {
    input.classList.remove("is-invalid", "is-valid");
  });

  document.querySelectorAll(".error-message").forEach(el => el.remove());
}

function showSuccessMessage() {
  const form = document.getElementById("registerForm");

  let success = document.createElement("div");
  success.className = "alert alert-success mt-3";
  success.innerText = "Registration successful!";

  form.appendChild(success);

  
  setTimeout(() => {
    success.remove();
  }, 3000);
}