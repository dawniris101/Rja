/*
  DEMO-ONLY GATE.
  GitHub Pages serves this JavaScript to every visitor. Credentials embedded here
  are public and can be inspected; do not use this for confidential information.
  Replace with a real authentication service before using this as a private portal.
*/
const DEMO_USERNAME = "Biong Cherry";
const DEMO_PASSWORD = "Evelyn1901";

const loginPanel = document.getElementById("login-panel");
const companyPanel = document.getElementById("company-panel");
const form = document.getElementById("login-form");
const error = document.getElementById("login-error");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
    error.textContent = "";
    loginPanel.hidden = true;
    companyPanel.hidden = false;
  } else {
    error.textContent = "The username or password is incorrect.";
  }
});

document.getElementById("logout").addEventListener("click", () => {
  companyPanel.hidden = true;
  loginPanel.hidden = false;
  form.reset();
});
