// ===== EDIT THESE =====
window.CHECKOUT_CONFIG = {
  // Your PayPal Business account's client ID (PayPal Developer Dashboard → Apps & Credentials → Live).
  paypalClientId: "REPLACE_WITH_YOUR_PAYPAL_CLIENT_ID",

  currency: "EUR",

  // Your business name, as the seller. Shown on the page and sent to PayPal.
  sellerName: "Your Business Name",

  // The product the customer is buying. Shown on the page and sent to PayPal as the item.
  product: {
    name: "Product name goes here",
    price: "29.99", // in the currency above
  },

  // Optional logo shown at the bottom. Leave "" for none.
  logoUrl: "",
  logoAlt: "Your shop",
};
