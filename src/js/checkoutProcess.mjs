import { checkout as checkoutService } from "./externalServices.mjs";
import { getLocalStorage, setLocalStorage, alertMessage } from "./utils.mjs";


// takes a form element and returns an object where the key is the "name" of the form input.
function formDataToJSON(formElement) {
  const formData = new FormData(formElement);
  const convertedJSON = {};

  formData.forEach((value, key) => {
    convertedJSON[key] = value;
  });

  return convertedJSON;
}

// takes the items currently stored in the cart (localstorage) and returns them in a simplified form.
function packageItems(items) {
  return items.map((item) => ({
    id: item.Id,
    name: item.Name,
    price: item.FinalPrice,
    quantity: item.quantity || 1,
  }));
}

const checkoutProcess = {
  key: "",
  outputSelector: "",
  list: [],
  itemTotal: 0,
  shipping: 0,
  tax: 0,
  orderTotal: 0,

  init: function (key, outputSelector) {
    this.key = key;
    this.outputSelector = outputSelector;
    this.list = getLocalStorage(key) || [];
    this.calculateItemSummary();
  },

  calculateItemSummary: function () {
    this.itemTotal = this.list.reduce((total, item) => {
      const price = item.FinalPrice || 0;
      const qty = item.quantity || 1;
      return total + price * qty;
    }, 0);

    const cartTotalElement = document.querySelector("#cart-total");
    if (cartTotalElement) {
      cartTotalElement.textContent = `$${this.itemTotal.toFixed(2)}`;
    }
  },

  calculateOrderTotal: function () {
    // Shipping: $10 for first item + $2 for each additional item
    const itemCount = this.list.reduce((sum, item) => sum + (item.quantity || 1), 0);
    this.shipping = itemCount > 0 ? 10 + (itemCount - 1) * 2 : 0;

    // Tax: 6% of item total
    this.tax = this.itemTotal * 0.06;

    // Order total
    this.orderTotal = this.itemTotal + this.shipping + this.tax;

    this.displayOrderTotals();
  },

  displayOrderTotals: function () {
    const shippingElement = document.querySelector("#shipping-estimate");
    if (shippingElement) {
      shippingElement.textContent = `$${this.shipping.toFixed(2)}`;
    }

    const taxElement = document.querySelector("#tax-estimate");
    if (taxElement) {
      taxElement.textContent = `$${this.tax.toFixed(2)}`;
    }

    const orderTotalElement = document.querySelector("#order-total");
    if (orderTotalElement) {
      orderTotalElement.textContent = `$${this.orderTotal.toFixed(2)}`;
    }
  },

 async checkout(form) {
  const formData = formDataToJSON(form);

  const orderData = {
    orderDate: new Date().toISOString(),
    fname: formData.fname,
    lname: formData.lname,
    street: formData.street,
    city: formData.city,
    state: formData.state,
    zip: formData.zip,
    cardNumber: formData.cardNumber,
    expiration: formData.expiration,
    code: formData.code,
    items: packageItems(this.list),
    orderTotal: this.orderTotal.toFixed(2),
    shipping: this.shipping,
    tax: this.tax.toFixed(2),
  };

  console.log("Order data:", orderData);

  try {
    const response = await checkoutService(orderData);
    console.log("Order response:", response);

    // clear cart
    setLocalStorage(this.key, []);

    // go to success page
    window.location.href = "/checkout/success.html";

    return response;
  } catch (error) {
  console.log("FULL ERROR OBJECT:", error);
  console.log("ERROR.MESSAGE:", error.message);

  let message = "There was a problem processing your order.";

  if (error.message) {
    if (typeof error.message === "string") {
      message = error.message;
    } else if (typeof error.message === "object") {
      message = Object.values(error.message)[0];
    }
  }

  alertMessage(message);
}


},
};

export default checkoutProcess;