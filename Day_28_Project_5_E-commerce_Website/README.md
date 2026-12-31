# Day 28: Project 5 - E-commerce Website

Run: Open index.html in your browser (double-click it), and press F12 → Console to see the logs.

## What we're building

A little online shop: browse 8 products, search and filter them, fill a cart, and check out.

```text
┌────────────────────────────────────────────────────────┐
│ Little Shop                                   Cart (3) │
├────────────────────────────────────────────────────────┤
│ [ Search products... ] [All v]   │ Your cart           │
│ ┌────────┐ ┌────────┐ ┌────────┐ │ Coffee Mug   $17.00 │
│ │  mug   │ │ plant  │ │ candle │ │ [−] 2 [+]   Remove  │
│ │ Coffee │ │ Little │ │Vanilla │ │ Cosy Socks    $4.99 │
│ │ Mug    │ │ Plant  │ │ Candle │ │ [−] 1 [+]   Remove  │
│ │ $8.50  │ │ $12.00 │ │ $6.75  │ │ Total:       $21.99 │
│ │ [Add]  │ │ [Add]  │ │ [Add]  │ │ [    Checkout     ] │
│ └────────┘ └────────┘ └────────┘ │                     │
└────────────────────────────────────────────────────────┘
```

The products sit in an array in `solution.js`, so the shop works without the internet. The cart is saved in `localStorage` (Day 20), so it's still full after a reload.

New tools today: `price.toFixed(2)` turns a number into text with exactly two decimals, so `8.5` shows as `"8.50"`. `text.toLowerCase()` gives the text in small letters, so a search can ignore capitals.

## Step 1: the page

Make a folder with `index.html`, `style.css` and `solution.js`. The header has the cart badge, the left side has the shop, and the right side has the cart:

```html
<!-- index.html -->
    <a href="#cart" class="cart-link">🛒 Cart <span id="cart-count" class="badge">0</span></a>
<!-- ... -->
      <ul id="product-grid" class="grid"></ul>
<!-- ... -->
    <aside id="cart" class="cart">
      <h2>Your cart</h2>
      <ul id="cart-list" class="cart-list"></ul>
      <p class="cart-total">Total: <strong id="cart-total">$0.00</strong></p>
      <button id="checkout-button" class="hidden">Checkout</button>
```

Under the cart there's a hidden checkout form and a hidden thank-you box (Step 6). In the CSS, `.layout` is a grid with the shop on the left and a 320px cart on the right, and the products use `repeat(auto-fill, ...)` from Day 25. Full code in [index.html](index.html) and [style.css](style.css). **You should now see** an orange header and an empty cart.

## Step 2: the products

Every product is an object in one array. `money()` turns a price into text like `"$8.50"`, and each card's button remembers its own product:

```js
// solution.js
const products = [
  { id: 1, name: "Coffee Mug", price: 8.5, category: "Home", emoji: "☕", description: "Big enough for a proper morning coffee." },
// ...
];
// ...
function money(amount) {
  return "$" + amount.toFixed(2);
}
// ...
  // Task 5: Step 4 writes addToCart. The arrow function remembers which product this is.
  const button = document.createElement("button");
  button.textContent = "Add to cart";
  button.addEventListener("click", () => addToCart(product.id));
```

`showProducts()` makes a card for each product that passes `matchesSearch` (Step 3). The page works once all six steps are in. Full code in [solution.js](solution.js). **You should now see** 8 product cards, each with a picture, a description and a price.

## Step 3: search and filter

A product shows if it's in the chosen category and its name includes the search words:

```js
// solution.js
function matchesSearch(product) {
  const category = categorySelect.value;
  const words = searchInput.value.trim().toLowerCase(); // so "MUG" finds "Coffee Mug"
  const rightCategory = category === "all" || product.category === category;
  return rightCategory && product.name.toLowerCase().includes(words);
}

// "input" fires on every key, so the grid changes while you type
searchInput.addEventListener("input", showProducts);
categorySelect.addEventListener("change", showProducts);
```

An empty search is `""`, and every name includes `""`, so all products show. Full code in [solution.js](solution.js). **You should now see** only the clothes when you pick Clothes, and only the mug when you type "mug".

## Step 4: the cart

The cart is a list saved in `localStorage`, and each item is just `{ id, quantity }`. Adding a product that's already there raises its quantity:

```js
// solution.js
function addToCart(id) {
  const item = findCartItem(id);
  if (item === null) {
    cart.push({ id, quantity: 1 });
  } else {
    item.quantity += 1; // already there, so just one more
  }
  saveCart();
  showCart();
// ...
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
```

`findCartItem(id)` loops through the cart and gives back the item with that id, or `null`. `showCart()` makes a row per item, with its line total. It also shows a friendly message when the cart is empty, and sets the total and the badge from `cartTotals()`. Full code in [solution.js](solution.js). **You should now see** the cart fill up and the badge count up as you click "Add to cart".

## Step 5: change and remove

Each cart row's − and + buttons call `changeQuantity(item, -1)` and `changeQuantity(item, 1)`, and Remove calls `removeFromCart(item)`. Taking away the last one removes the item:

```js
// solution.js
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
// ...
}
```

Full code in [solution.js](solution.js). **You should now see** the line total, the total and the badge change with every click.

## Step 6: checkout

The form needs a name, an email and an address. A real shop would also take payment details and send them to a payment company through its own server. We have no server, so our checkout just pretends:

```js
// solution.js
  const missing = [];
  if (name === "") missing.push("name");
  if (email === "") missing.push("email");
  if (address === "") missing.push("address");
  if (missing.length > 0) {
    formError.textContent = `Please fill in your ${missing.join(", ")}.`;
    return;
  }
// ...
  cart = []; // the order's done, so the cart starts fresh
  saveCart();
  showCart();
```

The email also has to look like `something@something.something`, checked with a regex (Day 19). If everything's fine, `cartTotals()` fills in the thank-you message. Full code in [solution.js](solution.js). **You should now see** "Thank you for your order!" with each item and its price, and an empty cart.

## Tasks (and the step that builds each one)

1. Set up a project folder with the basic HTML for the shop. *(Step 1)*
2. Add a CSS file with a product grid and a shopping cart section. *(Step 1)*
3. Make an array of products with a name, price, description and picture (we use an emoji). *(Step 2)*
4. Build the product list from the data and show it on the page, with styled cards. *(Steps 1 and 2)*
5. Give each card an "Add to cart" button, and write the function that adds the product. *(Steps 2 and 4)*
6. Show the cart with each product's name, price and quantity, updated after every add. *(Step 4)*
7. Let the user raise and lower the quantity of each item. *(Step 5)*
8. Give each cart item a "Remove" button. *(Step 5)*
9. Make a styled checkout form for the shopper's details. We skip payment details, because there's no real payment. *(Steps 1 and 6)*
10. Handle the form like a pretend checkout, and show a confirmation with the order details. *(Step 6)*
11. **Product listing script:** build and show the products from an array. *(Step 2)*
12. **Shopping cart script:** add products to the cart and update the cart. *(Step 4)*
13. **Cart management script:** change quantities and remove items. *(Step 5)*
14. **Checkout process script:** collect the shopper's details and show a confirmation. *(Step 6)*

Answers: [index.html](index.html), [style.css](style.css) and [solution.js](solution.js).

## Ideas to try next

- Add a "Sort by price" menu, using `sort` with a compare function (Day 18).
- Add a discount code box: "SAVE10" takes 10% off the total.
- Give each product a `stock` number, and stop + when there are no more left.

## Quiz

1. Why does the cart save only `id` and `quantity`, and not the name and price too?
2. What would the total show without `toFixed(2)`, if it came to `0.1 + 0.2`?
3. Why does − on the last one remove the item instead of leaving it at 0?

<details><summary>Answers</summary>

1. The name and price are already in `products`, so saving them again would just be a copy. If a price changes, the cart uses the new one.
2. `$0.30000000000000004`, because computers can't store most decimals exactly. `toFixed(2)` rounds it to `"0.30"`.
3. A row saying "0 × Coffee Mug" would be odd, and checkout would list it. Removing it keeps the cart clean.

</details>

## Next

[Day 29: Project 6: Social Media Dashboard](../Day_29_Project_6_Social_Media_Dashboard/)
