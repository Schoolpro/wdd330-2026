import { loadHeaderFooter } from "./utils.mjs";
import { checkLogin } from "./auth.mjs";
import CurrentOrders from "./currentOrders.mjs";

document.addEventListener("DOMContentLoaded", async () => {
  await loadHeaderFooter();

  const token = checkLogin();

  if (token) {
    const orders = new CurrentOrders(token);
    orders.init("#orders");
  }
});
