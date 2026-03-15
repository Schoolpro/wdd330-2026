import { loadHeaderFooter, getParam } from "./utils.mjs";
import { login } from "./auth.mjs";

document.addEventListener("DOMContentLoaded", async () => {
  await loadHeaderFooter();

  // check if there is a redirect parameter in the URL
  const redirect = getParam("redirect") || "/";

  const loginForm = document.querySelector("#login-form");

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;

    const creds = {
      email,
      password,
    };

    login(creds, redirect);
  });
});
