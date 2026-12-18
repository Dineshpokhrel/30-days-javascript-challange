// Day 11: Promises and Async/Await - solutions
// Run: node solution.js
//
// Every task is a function that returns a promise. The runner at the bottom runs them
// one at a time. If they all started at once, their timers would overlap and the logs
// would come out jumbled together.

// A tiny helper we use a lot: a promise that finishes after `ms` milliseconds.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// A pretend server and fetch, so these answers work without the internet.
// It has the same shape as the real fetch: it gives back a response, and response.json() is a promise.
const fakeServer = {
  "https://example.com/api/pizzas/1": { id: 1, name: "Margherita", price: 9 },
  "https://example.com/api/pizzas": [
    { id: 1, name: "Margherita", price: 9 },
    { id: 2, name: "Pepperoni", price: 11 },
    { id: 3, name: "Veggie", price: 10 },
  ],
};
function fakeFetch(url) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ json: () => Promise.resolve(fakeServer[url]) });
    }, 150); // a real server takes a moment to answer too
  });
}

// Task 1: Create a promise that resolves with a message after a short delay, and log the message.
function task1() {
  const welcome = new Promise((resolve) => {
    setTimeout(() => resolve("Welcome to Pizza Palace!"), 200);
  });
  return welcome.then((message) => console.log(message)); // Output: Welcome to Pizza Palace!
}

// Task 2: Create a promise that rejects with an error after a short delay, and handle it with .catch().
function task2() {
  const ovenCheck = new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error("The oven isn't hot yet")), 200);
  });
  return ovenCheck.catch((error) => console.log("Problem:", error.message)); // Output: Problem: The oven isn't hot yet
}

// Task 3: Chain promises that pretend to fetch data from a server, so their messages log in order.
function task3() {
  return wait(100)
    .then(() => {
      console.log("Connecting to the server..."); // Output: Connecting to the server...
      return wait(100);
    })
    .then(() => {
      console.log("Downloading the menu...");     // Output: Downloading the menu...
      return wait(100);
    })
    .then(() => console.log("Menu saved!"));     // Output: Menu saved!
}

// Task 4: Write an async function that waits for a promise and then logs its value.
async function task4() {
  const message = await new Promise((resolve) => {
    setTimeout(() => resolve("Your table is ready"), 200);
  });
  console.log(message); // Output: Your table is ready
}

// Task 5: Write an async function that handles a rejected promise with try/catch.
async function task5() {
  try {
    await new Promise((resolve, reject) => {
      setTimeout(() => reject(new Error("We ran out of dough")), 200);
    });
    console.log("This line is skipped, because the await above failed");
  } catch (error) {
    console.log("Sorry:", error.message); // Output: Sorry: We ran out of dough
  }
}

// Task 6: Use fetch to get data from an API and log it, using promises.
function task6() {
  return fakeFetch("https://example.com/api/pizzas/1")
    .then((response) => response.json()) // json() is a promise too, so it gets its own .then
    .then((pizza) => console.log("Fetched with .then:", pizza)) // Output: Fetched with .then: { id: 1, name: 'Margherita', price: 9 }
    .catch((error) => console.log("Fetch failed:", error.message));
  // The real thing (needs the internet):
  // return fetch("https://jsonplaceholder.typicode.com/todos/1")
  //   .then((response) => response.json())
  //   .then((todo) => console.log("Fetched with .then:", todo));
}

// Task 7: Use fetch to get data from an API and log it, using async/await.
async function task7() {
  try {
    const response = await fakeFetch("https://example.com/api/pizzas/1");
    const pizza = await response.json();
    console.log("Fetched with await:", pizza.name, "for", pizza.price); // Output: Fetched with await: Margherita for 9
  } catch (error) {
    console.log("Fetch failed:", error.message);
  }
}

// Task 8: Use Promise.all to wait for several promises and log all their values.
async function task8() {
  const makeDough = wait(300).then(() => "dough");
  const makeSauce = wait(100).then(() => "sauce");
  const grateCheese = wait(200).then(() => "cheese");
  // All three run at the same time, so this takes about 300 ms, not 600.
  const ingredients = await Promise.all([makeDough, makeSauce, grateCheese]);
  console.log("Ready to build:", ingredients); // Output: Ready to build: [ 'dough', 'sauce', 'cheese' ]
}

// Task 9: Use Promise.race to log the value of whichever promise finishes first.
async function task9() {
  const asha = wait(250).then(() => "Asha");
  const ravi = wait(120).then(() => "Ravi");
  const meera = wait(180).then(() => "Meera");
  const fastest = await Promise.race([asha, ravi, meera]);
  console.log("First driver back:", fastest); // Output: First driver back: Ravi
}

// Task 10: Create and handle promises that resolve and promises that reject.
function checkStock(ingredient) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (ingredient === "truffles") {
        reject(new Error(`No ${ingredient} left`));
      } else {
        resolve(`We have ${ingredient}`);
      }
    }, 100);
  });
}
function task10() {
  return checkStock("mushrooms")
    .then((message) => console.log(message)) // Output: We have mushrooms
    .then(() => checkStock("truffles"))
    .then((message) => console.log(message)) // skipped: the promise above rejected
    .catch((error) => console.log("Oops:", error.message)); // Output: Oops: No truffles left
}

// Task 11: Chain several promises and log messages in a set order.
// This time each step hands its result to the next one.
function task11() {
  return wait(100)
    .then(() => 42) // our order number
    .then((orderNumber) => {
      console.log(`Order #${orderNumber} sent to the kitchen`); // Output: Order #42 sent to the kitchen
      return wait(100).then(() => orderNumber);
    })
    .then((orderNumber) => {
      console.log(`Order #${orderNumber} is in the oven`); // Output: Order #42 is in the oven
      return wait(100).then(() => orderNumber);
    })
    .then((orderNumber) => console.log(`Order #${orderNumber} delivered!`)); // Output: Order #42 delivered!
}

// Task 12: Use async/await to handle promises, with try/catch for errors.
async function placeOrder(ingredient) {
  try {
    const message = await checkStock(ingredient);
    console.log(`${message}, order placed`);
  } catch (error) {
    console.log(`Can't order: ${error.message}`);
  }
}
async function task12() {
  await placeOrder("olives");   // Output: We have olives, order placed
  await placeOrder("truffles"); // Output: Can't order: No truffles left
}

// Task 13: Fetch data from an API using both promises and async/await, and log it.
function countPizzasWithThen() {
  return fakeFetch("https://example.com/api/pizzas")
    .then((response) => response.json())
    .then((pizzas) => console.log("On the menu:", pizzas.length, "pizzas")); // Output: On the menu: 3 pizzas
}
async function listPizzasWithAwait() {
  const response = await fakeFetch("https://example.com/api/pizzas");
  const pizzas = await response.json();
  const names = pizzas.map((pizza) => pizza.name);
  console.log("Their names:", names.join(", ")); // Output: Their names: Margherita, Pepperoni, Veggie
}
async function task13() {
  await countPizzasWithThen();
  await listPizzasWithAwait();
}

// Task 14: Use Promise.all and Promise.race on several promises and log the results.
async function task14() {
  const tables = [wait(200).then(() => "table 1"), wait(80).then(() => "table 2"), wait(150).then(() => "table 3")];
  const firstFree = await Promise.race(tables);
  console.log("First free:", firstFree); // Output: First free: table 2
  const allFree = await Promise.all(tables);
  console.log("All free:", allFree); // Output: All free: [ 'table 1', 'table 2', 'table 3' ]
}

// Run the tasks one at a time, waiting for each to finish before starting the next.
async function runAllTasks() {
  const tasks = [task1, task2, task3, task4, task5, task6, task7, task8, task9, task10, task11, task12, task13, task14];
  for (let index = 0; index < tasks.length; index++) {
    console.log(`--- Task ${index + 1} ---`);
    await tasks[index]();
  }
}
runAllTasks();
