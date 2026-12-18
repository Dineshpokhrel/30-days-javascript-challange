# Day 11: Promises and Async/Await

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Why JavaScript doesn't wait for slow things, and how `setTimeout` shows it
- Create promises, then handle them with `.then`/`.catch` or with `async`/`await`
- Fetch data, and wait for several promises at once with `Promise.all` and `Promise.race`

## Lesson

### Waiting with setTimeout

Some things take time, like a pizza in the oven. `setTimeout(fn, ms)` runs a function later, after that many milliseconds. JavaScript doesn't stand around waiting: it carries straight on with the next line.
```js
console.log("Order a pizza");
setTimeout(() => {
  console.log("Pizza's here!"); // runs 300 ms later
}, 300);
console.log("Watch TV while we wait");
// Output:
// Order a pizza
// Watch TV while we wait
// Pizza's here!
```

### Promises

A promise is like the receipt for your order: it stands for a value you'll get later. Inside it, call `resolve` when things work out or `reject` when they don't. Then `.then` handles the good news and `.catch` handles the bad.
```js
function orderPizza(topping) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (topping === "pineapple") {
        reject(new Error("Sorry, we're out of pineapple")); // Day 12 covers errors properly
      } else {
        resolve(`Your ${topping} pizza is ready`);
      }
    }, 200);
  });
}
orderPizza("cheese").then((message) => console.log(message));
orderPizza("pineapple").catch((error) => console.log(error.message));
// Output:
// Your cheese pizza is ready
// Sorry, we're out of pineapple
```

### Chaining promises

If a `.then` returns another promise, the next `.then` waits for it. That lines up steps in order without nesting them inside each other.
```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
wait(100)
  .then(() => {
    console.log("Pizza baked");
    return wait(100); // the next .then waits for this one
  })
  .then(() => console.log("Pizza delivered"));
// Output:
// Pizza baked
// Pizza delivered
```

### async and await

Inside an `async` function, `await` pauses until a promise is done, so the code reads top to bottom. Wrap it in `try`/`catch` to handle a rejected promise (more on that on Day 12).
```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const burnPizza = () => new Promise((resolve, reject) => {
  setTimeout(() => reject(new Error("Burnt!")), 100);
});
async function makePizzas() {
  await wait(100); // pauses this function only, the rest of the program keeps going
  console.log("First pizza done");
  try {
    await burnPizza();
  } catch (error) {
    console.log("Second pizza:", error.message);
  }
}
makePizzas();
// Output:
// First pizza done
// Second pizza: Burnt!
```

### Fetching data

`fetch(url)` asks a server for data and gives back a promise. So the course works offline, we use a pretend `fakeFetch` that's shaped like the real one. `response.json()` turns the answer into a normal object, and it's a promise too.
```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const margherita = { name: "Margherita", price: 9 };
// Waits a moment, then answers like a server would. It ignores the url and always sends the margherita.
const fakeFetch = (url) => wait(200).then(() => ({ json: () => Promise.resolve(margherita) }));
async function showPizza() {
  const response = await fakeFetch("https://example.com/pizzas/1");
  const pizza = await response.json();
  console.log(`${pizza.name} costs ${pizza.price}`);
}
showPizza();
// Output:
// Margherita costs 9

// The real fetch works the same way. Remove the // to try it (it needs the internet):
// fetch("https://jsonplaceholder.typicode.com/todos/1")
//   .then((response) => response.json())
//   .then((todo) => console.log(todo.title));
```

### Promise.all and Promise.race

`Promise.all` waits for every promise and gives you all the results, in the order you listed them. `Promise.race` gives you whichever one finishes first.
```js
const cook = (dish, ms) => new Promise((resolve) => setTimeout(() => resolve(dish), ms));
Promise.all([cook("pizza", 300), cook("salad", 100)]).then((dishes) => console.log("All ready:", dishes));
Promise.race([cook("pizza", 300), cook("salad", 100)]).then((first) => console.log("First out:", first));
// Output:
// First out: salad
// All ready: [ 'pizza', 'salad' ]
```

## Watch out

- **Forgetting `await`** gives you the promise itself, not the value inside it.
  ```js
  async function getPrice() {
    return 9;
  }
  console.log(getPrice()); // Output: Promise { 9 }
  ```
- **A rejected promise with no `.catch`** crashes the program. Always handle the bad news.
  ```js
  const orderPineapple = () => new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error("Out of pineapple")), 100);
  });
  orderPineapple().then((pizza) => console.log(pizza)); // Error: Out of pineapple
  ```

## Tasks

1. Create a promise that resolves with a message after a short delay, and log the message.
2. Create a promise that rejects with an error after a short delay, and handle it with `.catch()`.
3. Chain promises that pretend to fetch data from a server, so their messages log in a set order.
4. Write an async function that waits for a promise and then logs its value.
5. Write an async function that handles a rejected promise with `try`/`catch` and logs the error message.
6. Use `fetch` to get data from an API and log it, using promises.
7. Use `fetch` to get data from an API and log it, using `async`/`await`.
8. Use `Promise.all` to wait for several promises and log all their values.
9. Use `Promise.race` to log the value of whichever promise finishes first.
10. **Promise creation script:** create and handle promises that resolve and promises that reject.
11. **Promise chaining script:** chain several promises and log messages in a set order.
12. **Async/await script:** use `async`/`await` to handle promises, with `try`/`catch` for errors.
13. **API fetch script:** fetch data from an API using both promises and `async`/`await`, and log it.
14. **Concurrent promises script:** use `Promise.all` and `Promise.race` on several promises and log the results.

Answers: [solution.js](solution.js). They use short delays so the file runs fast, and `fakeFetch` for the fetch tasks (with the real `fetch` commented out next to it).

## Quiz

1. In what order does this print? `console.log("A"); setTimeout(() => console.log("B"), 0); console.log("C");`
2. What's the difference between `Promise.all` and `Promise.race`?
3. Where can you use `await`?

<details><summary>Answers</summary>

1. A, C, B. Even with a delay of 0, the timer's function runs after the code that's already going.
2. `Promise.all` waits for all of them and gives you every result. `Promise.race` gives you the first one to finish.
3. Inside an `async` function. (Modern Node and browser modules also allow it at the top level of a file.)

</details>

## Next

[Day 12: Error Handling](../Day_12_Error_Handling/)
