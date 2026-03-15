import { loadHeaderFooter } from "./utils.mjs";
import checkoutProcess from "./checkoutProcess.mjs";

document.addEventListener("DOMContentLoaded", () => {
  loadHeaderFooter();
  
  // Initialize checkout process
  checkoutProcess.init("so-cart", "#order-summary");
  
  // Listen for zip code input to calculate shipping and tax
  const zipInput = document.querySelector("#zip");
  if (zipInput) {
    zipInput.addEventListener("blur", () => {
      checkoutProcess.calculateOrderTotal();
    });
  }
  
  // Handle form submission
  const checkoutForm = document.querySelector("#checkout-form");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const myForm = document.forms[0];
  const chk_status = myForm.checkValidity();

  myForm.reportValidity();

  if (chk_status) {
    checkoutProcess.checkout(myForm);
  }
});

  }
});