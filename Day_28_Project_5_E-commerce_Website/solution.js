// Day 28: Project 5 - E-commerce Website
// A little shop: browse, search, fill a cart and check out. The products live right here in
// an array, so no internet is needed, and the cart is saved in localStorage (Day 20).

// Step 2: the products

// Task 3: everything the shop sells
const products = [
  { id: 1, name: "Coffee Mug", price: 8.5, category: "Home", emoji: "☕", description: "Big enough for a proper morning coffee." },
  { id: 2, name: "Little Plant", price: 12, category: "Home", emoji: "🪴", description: "A tiny bit of green for your desk." },
  { id: 3, name: "Vanilla Candle", price: 6.75, category: "Home", emoji: "🕯️", description: "Smells like a bakery. Burns for 20 hours." },
  { id: 4, name: "Blue Cap", price: 15, category: "Clothes", emoji: "🧢", description: "Keeps the sun out of your eyes." },
  { id: 5, name: "Cosy Socks", price: 4.99, category: "Clothes", emoji: "🧦", description: "Warm, soft and a little bit silly." },
  { id: 6, name: "Wool Scarf", price: 19.5, category: "Clothes", emoji: "🧣", description: "Made for cold mornings." },
  { id: 7, name: "Dot Notebook", price: 5.25, category: "Stationery", emoji: "📓", description: "96 dotted pages for plans and doodles." },
  { id: 8, name: "Pencil Set", price: 3.4, category: "Stationery", emoji: "✏️", description: "Six pencils, from soft to hard." },
];

const productGrid = document.getElementById("product-grid");

// Prices always get two decimals: 8.5 shows as "$8.50"
function money(amount) {
  return "$" + amount.toFixed(2);
}

// Task 4: one card per product
function makeProductCard(product) {
  const card = document.createElement("li");
  card.className = "card";

  const picture = document.createElement("div");
  picture.className = "picture";
  picture.textContent = product.emoji;
  const name = document.createElement("h3");
  name.textContent = product.name;
  const description = document.createElement("p");
  description.className = "description";
  description.textContent = product.description;
  const price = document.createElement("p");
  price.className = "price";
  price.textContent = money(product.price);

  // Task 5: Step 4 writes addToCart. The arrow function remembers which product this is.
  const button = document.createElement("button");
  button.textContent = "Add to cart";
  button.addEventListener("click", () => addToCart(product.id));

  card.append(picture, name, description, price, button);
  return card;
}

function showProducts() {
  const visible = products.filter(matchesSearch); // Step 3 writes matchesSearch
  productGrid.textContent = "";

  if (visible.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No products match. Try another search!";
    productGrid.append(empty);
  }
  for (const product of visible) {
    productGrid.append(makeProductCard(product));
  }
}

// Step 3: search and filter

const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("category-select");

function matchesSearch(product) {
  const category = categorySelect.value;
  const words = searchInput.value.trim().toLowerCase(); // so "MUG" finds "Coffee Mug"
  const rightCategory = category === "all" || product.category === category;
  return rightCategory && product.name.toLowerCase().includes(words);
}

// "input" fires on every key, so the grid changes while you type
searchInput.addEventListener("input", showProducts);
categorySelect.addEventListener("change", showProducts);

// Step 4: the cart

const cartList = document.getElementById("cart-list");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const checkoutButton = document.getElementById("checkout-button");

// Each cart item is { id, quantity }. The name and price come from products.
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function findProduct(id) {
  for (const product of products) {
    if (product.id === id) return product;
  }
  return null;
}

function findCartItem(id) {
  for (const item of cart) {
    if (item.id === id) return item;
  }
  return null; // not in the cart yet
}

function addToCart(id) {
  const item = findCartItem(id);
  if (item === null) {
    cart.push({ id, quantity: 1 });
  } else {
    item.quantity += 1; // already there, so just one more
  }
  saveCart();
  showCart();
  console.log(`Added to cart: ${findProduct(id).name}`);
}

// Adds up how many things are in the cart, and what they cost
function cartTotals() {
  let count = 0;
  let total = 0;
  for (const item of cart) {
    count += item.quantity;
    total += findProduct(item.id).price * item.quantity;
  }
  return { count, total };
}

// Task 6: one row per item, with + and − buttons, Remove and a line total
function makeCartRow(item) {
  const product = findProduct(item.id);
  const row = document.createElement("li");
  row.className = "cart-row";

  const name = document.createElement("span");
  name.className = "name";
  name.textContent = `${product.emoji} ${product.name}`;
  const lineTotal = document.createElement("span");
  lineTotal.className = "line-total";
  lineTotal.textContent = money(product.price * item.quantity);

  const quantity = document.createElement("div");
  quantity.className = "quantity";
  const minus = document.createElement("button");
  minus.className = "minus";
  minus.textContent = "−";
  const amount = document.createElement("span");
  amount.className = "amount";
  amount.textContent = item.quantity;
  const plus = document.createElement("button");
  plus.className = "plus";
  plus.textContent = "+";
  quantity.append(minus, amount, plus);

  const remove = document.createElement("button");
  remove.className = "remove";
  remove.textContent = "Remove";

  // Step 5 writes these two
  minus.addEventListener("click", () => changeQuantity(item, -1));
  plus.addEventListener("click", () => changeQuantity(item, 1));
  remove.addEventListener("click", () => removeFromCart(item));

  row.append(name, lineTotal, quantity, remove);
  return row;
}

function showCart() {
  cartList.textContent = "";
  for (const item of cart) {
    cartList.append(makeCartRow(item));
  }
  if (cart.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "Your cart is empty. Go find something nice! 🛒";
    cartList.append(empty);
    checkoutButton.classList.add("hidden"); // nothing to check out
  } else {
    checkoutButton.classList.remove("hidden");
  }

  const { count, total } = cartTotals();
  cartTotal.textContent = money(total);
  cartCount.textContent = count; // the badge in the header
}

// Step 5: change and remove

function changeQuantity(item, change) {
  item.quantity += change;
  if (item.quantity === 0) {
    removeFromCart(item); // − on the last one takes it out
    return;
  }
  saveCart();
  showCart();
}

// Task 8: keep every item except this one
function removeFromCart(item) {
  cart = cart.filter((other) => other !== item);
  saveCart();
  showCart();
  console.log(`Removed from cart: ${findProduct(item.id).name}`);
}

// Step 6: checkout

const checkoutForm = document.getElementById("checkout-form");
const nameInput = document.getElementById("name-input");
const emailInput = document.getElementById("email-input");
const addressInput = document.getElementById("address-input");
const formError = document.getElementById("form-error");
const thankYou = document.getElementById("thank-you");
const thankYouText = document.getElementById("thank-you-text");
const orderLines = document.getElementById("order-lines");

checkoutButton.addEventListener("click", () => {
  checkoutForm.classList.remove("hidden");
  thankYou.classList.add("hidden");
  nameInput.focus();
});

// Task 10: check the form, then pretend to take the order
checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const address = addressInput.value.trim();

  const missing = [];
  if (name === "") missing.push("name");
  if (email === "") missing.push("email");
  if (address === "") missing.push("address");
  if (missing.length > 0) {
    formError.textContent = `Please fill in your ${missing.join(", ")}.`;
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) { // something@something.something (Day 19)
    formError.textContent = "That email doesn't look right.";
    return;
  }

  if (cart.length === 0) {
    formError.textContent = "Your cart is empty, so there's nothing to order yet.";
    return;
  }

  // There's no server or real payment, so "placing" the order is just a thank-you
  const { count, total } = cartTotals();
  const itemsText = count === 1 ? "1 item" : `${count} items`;
  thankYouText.textContent = `${name}, we'll send ${itemsText} (${money(total)}) to ${address}.`;
  orderLines.textContent = "";
  for (const item of cart) {
    const product = findProduct(item.id);
    const line = document.createElement("li");
    line.textContent = `${item.quantity} × ${product.name}: ${money(product.price * item.quantity)}`;
    orderLines.append(line);
  }
  console.log("Order placed:", { name, email, address, cart });

  cart = []; // the order's done, so the cart starts fresh
  saveCart();
  showCart();
  checkoutForm.reset();
  formError.textContent = "";
  checkoutForm.classList.add("hidden");
  thankYou.classList.remove("hidden");
});

document.getElementById("keep-shopping").addEventListener("click", () => {
  thankYou.classList.add("hidden");
});

// Draw the shop and the saved cart, now that everything above exists
showProducts();
showCart();
