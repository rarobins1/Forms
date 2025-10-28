    // JavaScript code for form validation
// JavaScript code for form validation

// Retrieve the input field element and form
const form = document.getElementById("myForm");
const inputField = document.getElementById("inputField");

// Create a message element to display feedback
const message = document.createElement("p");
form.appendChild(message);

// Add an event listener to handle the form submission
form.addEventListener("submit", function(event) {
  // Prevent form from submitting
  event.preventDefault();

  // Retrieve the input field value
  const inputValue = inputField.value.trim();

  // Regular expression pattern for alphanumeric input
  const pattern = /^[a-zA-Z0-9]+$/;

  // Check if the input value matches the pattern
  if (pattern.test(inputValue)) {
    // Valid input: display confirmation and submit the form
    message.textContent = "Your input is valid and the form has been submitted.";
    message.style.color = "green";
    inputField.value = "";
  } else {
    // Invalid input: display error message
    message.textContent = "Error: Please enter only letters and numbers (no spaces or special characters).";
    message.style.color = "red";
  }
});
