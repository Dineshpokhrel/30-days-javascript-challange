// Page checks for Day 28. The products live in solution.js, so nothing needs faking:
// the checks just click, type and pick like a shopper would.

const { fire, logsSince } = require("./helpers");

const cards = (document) => [...document.querySelectorAll("#product-grid .card")];
const cardNames = (document) => cards(document).map((card) => card.querySelector("h3").textContent).join(", ");
const cardFor = (document, name) => cards(document).filter((card) => card.querySelector("h3").textContent === name)[0];
const rows = (document) => [...document.querySelectorAll("#cart-list .cart-row")];
const rowFor = (document, name) => rows(document).filter((row) => row.querySelector(".name").textContent.endsWith(name))[0];
const text = (document, id) => document.getElementById(id).textContent;
const isHidden = (document, id) => document.getElementById(id).classList.contains("hidden");
const saved = (window) => JSON.parse(window.localStorage.getItem("cart"));

function addToCart(document, name) {
  cardFor(document, name).querySelector("button").click();
}

function search(document, words) {
  const input = document.getElementById("search-input");
  input.value = words;
  fire(document.defaultView, input, "input");
}

function pickCategory(document, category) {
  const select = document.getElementById("category-select");
  select.value = category;
  fire(document.defaultView, select, "change");
}

function checkout(document, name, email, address) {
  document.getElementById("name-input").value = name;
  document.getElementById("email-input").value = email;
  document.getElementById("address-input").value = address;
  return fire(document.defaultView, document.getElementById("checkout-form"), "submit");
}

const allEight = "Coffee Mug, Little Plant, Vanilla Candle, Blue Cap, Cosy Socks, Wool Scarf, Dot Notebook, Pencil Set";

const checks = [
  ["Task 4: the grid shows all 8 products, each with a picture, name, description and price", (document) => {
    const mug = cardFor(document, "Coffee Mug");
    return cardNames(document) === allEight &&
      mug.querySelector(".picture").textContent === "☕" &&
      mug.querySelector(".description").textContent === "Big enough for a proper morning coffee." &&
      cards(document).every((card) => card.querySelector("button").textContent === "Add to cart");
  }],

  ["Prices always show 2 decimals", (document) =>
    cards(document).map((card) => card.querySelector(".price").textContent).join(" ") ===
      "$8.50 $12.00 $6.75 $15.00 $4.99 $19.50 $5.25 $3.40"],

  ["The empty cart says so, with a $0.00 total, a 0 badge and no Checkout button", (document) =>
    rows(document).length === 0 && text(document, "cart-list") === "Your cart is empty. Go find something nice! 🛒" &&
    text(document, "cart-total") === "$0.00" && text(document, "cart-count") === "0" &&
    isHidden(document, "checkout-button") && isHidden(document, "checkout-form") && isHidden(document, "thank-you")],

  ["The category filter shows only that category, and All brings everything back", (document) => {
    pickCategory(document, "Clothes");
    const clothes = cardNames(document) === "Blue Cap, Cosy Socks, Wool Scarf";
    pickCategory(document, "Stationery");
    const stationery = cardNames(document) === "Dot Notebook, Pencil Set";
    pickCategory(document, "all");
    return clothes && stationery && cardNames(document) === allEight;
  }],

  ["Search ignores capitals and spaces, and works together with the filter", (document) => {
    search(document, "  MUG ");
    const mug = cardNames(document) === "Coffee Mug";
    search(document, "c");
    pickCategory(document, "Home");
    const homeWithC = cardNames(document) === "Coffee Mug, Vanilla Candle";
    pickCategory(document, "all");
    search(document, "");
    return mug && homeWithC && cardNames(document) === allEight;
  }],

  ["A search with no matches says so", (document) => {
    search(document, "zebra");
    const none = cards(document).length === 0 && text(document, "product-grid") === "No products match. Try another search!";
    search(document, "");
    return none && cards(document).length === 8;
  }],

  ["Task 5: Add to cart puts the product in the cart, saves it and updates the badge", (document, window, lines) => {
    const start = lines.length;
    addToCart(document, "Coffee Mug");
    const row = rowFor(document, "Coffee Mug");
    return rows(document).length === 1 && row.querySelector(".name").textContent === "☕ Coffee Mug" &&
      row.querySelector(".amount").textContent === "1" && row.querySelector(".line-total").textContent === "$8.50" &&
      text(document, "cart-total") === "$8.50" && text(document, "cart-count") === "1" &&
      JSON.stringify(saved(window)) === '[{"id":1,"quantity":1}]' &&
      !isHidden(document, "checkout-button") && document.querySelector("#cart-list .empty") === null &&
      logsSince(lines, start).includes("Added to cart: Coffee Mug");
  }],

  ["Task 6: adding the same product again raises its quantity instead of adding a row", (document, window) => {
    addToCart(document, "Coffee Mug");
    const row = rowFor(document, "Coffee Mug");
    return rows(document).length === 1 && row.querySelector(".amount").textContent === "2" &&
      row.querySelector(".line-total").textContent === "$17.00" && text(document, "cart-count") === "2" &&
      saved(window)[0].quantity === 2;
  }],

  ["Line totals and the cart total add up, even with awkward prices", (document) => {
    pickCategory(document, "Clothes"); // adding works from a filtered grid too
    addToCart(document, "Cosy Socks");
    addToCart(document, "Cosy Socks");
    addToCart(document, "Cosy Socks");
    pickCategory(document, "all");
    return rows(document).length === 2 &&
      rowFor(document, "Cosy Socks").querySelector(".line-total").textContent === "$14.97" &&
      text(document, "cart-total") === "$31.97" && text(document, "cart-count") === "5";
  }],

  ["Task 7: + and − change the quantity, the line total, the total and the badge", (document, window) => {
    rowFor(document, "Cosy Socks").querySelector(".plus").click();
    const more = rowFor(document, "Cosy Socks").querySelector(".amount").textContent === "4" &&
      rowFor(document, "Cosy Socks").querySelector(".line-total").textContent === "$19.96" &&
      text(document, "cart-total") === "$36.96" && text(document, "cart-count") === "6" && saved(window)[1].quantity === 4;
    rowFor(document, "Cosy Socks").querySelector(".minus").click();
    return more && rowFor(document, "Cosy Socks").querySelector(".amount").textContent === "3" &&
      text(document, "cart-total") === "$31.97" && text(document, "cart-count") === "5" && saved(window)[1].quantity === 3;
  }],

  ["− on the last one takes the item out of the cart", (document, window, lines) => {
    addToCart(document, "Pencil Set");
    const start = lines.length;
    rowFor(document, "Pencil Set").querySelector(".minus").click();
    return rows(document).length === 2 && rowFor(document, "Pencil Set") === undefined &&
      saved(window).length === 2 && text(document, "cart-total") === "$31.97" &&
      logsSince(lines, start).includes("Removed from cart: Pencil Set");
  }],

  ["Task 8: Remove takes an item out, whatever its quantity", (document, window) => {
    addToCart(document, "Wool Scarf");
    rowFor(document, "Wool Scarf").querySelector(".plus").click();
    const twoScarves = text(document, "cart-total") === "$70.97";
    rowFor(document, "Wool Scarf").querySelector(".remove").click();
    return twoScarves && rows(document).length === 2 && rowFor(document, "Wool Scarf") === undefined &&
      saved(window).length === 2 && text(document, "cart-total") === "$31.97" && text(document, "cart-count") === "5";
  }],

  ["After a reload the cart is still there, and its buttons still work", (document, window, lines, reload) => {
    const page = reload(window, { newTab: true });
    const restored = rows(page.document).map((row) => row.querySelector(".name").textContent).join(", ") === "☕ Coffee Mug, 🧦 Cosy Socks" &&
      rowFor(page.document, "Coffee Mug").querySelector(".amount").textContent === "2" &&
      text(page.document, "cart-total") === "$31.97" && text(page.document, "cart-count") === "5" &&
      !isHidden(page.document, "checkout-button");
    rowFor(page.document, "Coffee Mug").querySelector(".plus").click();
    return restored && text(page.document, "cart-total") === "$40.47" && saved(page.window)[0].quantity === 3;
  }],

  ["Removing everything shows the empty cart again", (document, window, lines, reload) => {
    const page = reload(window).document;
    rowFor(page, "Coffee Mug").querySelector(".remove").click();
    rowFor(page, "Cosy Socks").querySelector(".remove").click();
    return rows(page).length === 0 && text(page, "cart-list") === "Your cart is empty. Go find something nice! 🛒" &&
      text(page, "cart-total") === "$0.00" && text(page, "cart-count") === "0" && isHidden(page, "checkout-button");
  }],

  ["Task 9: Checkout opens the form", (document) => {
    document.getElementById("checkout-button").click();
    return !isHidden(document, "checkout-form") && isHidden(document, "thank-you");
  }],

  ["Empty fields and a bad email are refused, and the cart stays as it was", (document, window) => {
    const notStopped = checkout(document, "", "  ", "");
    const allMissing = text(document, "form-error") === "Please fill in your name, email, address.";
    checkout(document, "Asha", "", "  ");
    const twoMissing = text(document, "form-error") === "Please fill in your email, address.";
    checkout(document, "Asha", "asha.example.com", "12 Lake Road, Pune");
    return notStopped === false && allMissing && twoMissing &&
      text(document, "form-error") === "That email doesn't look right." &&
      isHidden(document, "thank-you") && rows(document).length === 2 && saved(window).length === 2;
  }],

  ["Task 10: a good order shows a thank-you with the details, then empties the cart", (document, window, lines) => {
    const start = lines.length;
    checkout(document, " Asha ", "asha@example.com", "12 Lake Road, Pune");
    const orderLines = [...document.querySelectorAll("#order-lines li")].map((line) => line.textContent).join(" | ");
    return !isHidden(document, "thank-you") && isHidden(document, "checkout-form") &&
      text(document, "thank-you-text") === "Asha, we'll send 5 items ($31.97) to 12 Lake Road, Pune." &&
      orderLines === "2 × Coffee Mug: $17.00 | 3 × Cosy Socks: $14.97" &&
      rows(document).length === 0 && text(document, "cart-total") === "$0.00" && text(document, "cart-count") === "0" &&
      JSON.stringify(saved(window)) === "[]" && isHidden(document, "checkout-button") &&
      text(document, "form-error") === "" && document.getElementById("name-input").value === "" &&
      logsSince(lines, start).some((line) => line.startsWith("Order placed:"));
  }],

  ["After ordering, a reload still shows an empty cart", (document, window, lines, reload) =>
    text(reload(window).document, "cart-count") === "0"],

  ["Keep shopping hides the thank-you", (document) => {
    document.getElementById("keep-shopping").click();
    return isHidden(document, "thank-you");
  }],

  ["One item is \"1 item\", not \"1 items\"", (document) => {
    addToCart(document, "Blue Cap");
    document.getElementById("checkout-button").click();
    checkout(document, "Ravi", "ravi@example.com", "4 Hill Street");
    return text(document, "thank-you-text") === "Ravi, we'll send 1 item ($15.00) to 4 Hill Street.";
  }],

  ["Emptying the cart while the form is open stops the order", (document) => {
    document.getElementById("keep-shopping").click();
    addToCart(document, "Coffee Mug");
    document.getElementById("checkout-button").click();
    rowFor(document, "Coffee Mug").querySelector(".remove").click();
    checkout(document, "Meera", "meera@example.com", "7 Park Lane");
    return text(document, "form-error") === "Your cart is empty, so there's nothing to order yet." &&
      isHidden(document, "thank-you");
  }],
];

module.exports = checks;
