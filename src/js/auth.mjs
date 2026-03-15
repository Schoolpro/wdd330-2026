import { jwtDecode } from "jwt-decode";
import { loginRequest } from "./externalServices.mjs";
import { alertMessage, getLocalStorage, setLocalStorage } from "./utils.mjs";

const tokenKey = "so-token";

export async function login(creds, redirect = "/") {
  try {
    const token = await loginRequest(creds);
    console.log("LOGIN RESPONSE:", token);

    setLocalStorage(tokenKey, token.accessToken);

    window.location = redirect;
  } catch (err) {
    let message = "Login failed.";

    if (err.message) {
      if (typeof err.message === "string") {
        message = err.message;
      } else {
        message = Object.values(err.message)[0];
      }
    }

    alertMessage(message);
  }
}



export function isTokenValid(token) {
  if (token) {
    const decoded = jwtDecode(token);
    const currentDate = new Date();

    if (decoded.exp * 1000 < currentDate.getTime()) {
      console.log("Token expired.");
      return false;
    } else {
      console.log("Valid token");
      return true;
    }
  } else {
    return false;
  }
}

export function checkLogin() {
  const token = getLocalStorage(tokenKey);
  const valid = isTokenValid(token);

  if (!valid) {
    localStorage.removeItem(tokenKey);
    const location = window.location;
    window.location = `/login/index.html?redirect=${location.pathname}`;
  } else {
    return token;
  }
}
