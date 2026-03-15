import { getOrders } from "./externalServices.mjs";

export default class CurrentOrders {
  constructor(token) {
    this.token = token;
  }

  async init(selector) {
    try {
      console.log("selector received:", selector);
      console.log("token received:", this.token);

      const orders = await getOrders(this.token);
      console.log("orders received:", orders);

      const parent = document.querySelector(`${selector} tbody`);
      console.log("tbody found:", parent);

      // sort orders by date (newest first)
const sortedOrders = orders.sort(
  (a, b) => new Date(b.orderDate) - new Date(a.orderDate)
);

// get the most recent order
const lastOrder = sortedOrders[0];

// render only that order
parent.innerHTML = this.orderTemplate(lastOrder);

    } catch (err) {
      console.log("CURRENT ORDERS ERROR:", err);
    }
  }

 orderTemplate(order) {
  return `<tr>
    <td>${order.id || ""}</td>
    <td>${order.orderDate ? new Date(order.orderDate).toLocaleDateString("en-US") : ""}</td>
    <td>${order.items ? order.items.length : 0}</td>
    <td>${order.orderTotal || ""}</td>
  </tr>`;
}

}
