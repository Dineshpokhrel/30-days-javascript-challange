# Day 12: Error Handling

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Throw your own errors, and catch errors with `try`, `catch` and `finally`
- Make your own kinds of error and tell them apart with `instanceof`
- Handle errors from promises, `async` functions and `fetch`

## Lesson

### Throwing errors

An error stops your program and prints a message. You can raise your own with `throw new Error("...")` when something is wrong, like a negative price.
```js
function setPrice(price) {
  if (price < 0) {
    throw new Error("Price can't be negative");
  }
  console.log("Price set to", price);
}
setPrice(5);  // Output: Price set to 5
setPrice(-2); // Error: Price can't be negative
```

### try and catch

Put risky code inside `try`. If anything in there throws, JavaScript jumps straight to `catch` with the error, and the program keeps going.
```js
function setPrice(price) {
  if (price < 0) {
    throw new Error("Price can't be negative");
  }
  return price;
}
try {
  setPrice(-2);
  console.log("This line is skipped"); // we never get here, because setPrice threw
} catch (error) {
  console.log("Caught it:", error.message); // Output: Caught it: Price can't be negative
}
console.log("Still running"); // Output: Still running
```

### finally

`finally` runs at the end whether something went wrong or not. It's the place for clean-up, like locking the shop for the night.
```js
try {
  console.log("Opening the shop");        // Output: Opening the shop
  throw new Error("The till is broken");
} catch (error) {
  console.log("Problem:", error.message); // Output: Problem: The till is broken
} finally {
  console.log("Locking up");              // Output: Locking up
}
```

### Custom errors

You can make your own kind of error by extending `Error`. Classes are Day 14, and these three lines are all you need for now. `instanceof` checks which kind of error you caught, so you can handle each kind differently.
```js
class OutOfStockError extends Error {
  name = "OutOfStockError";
}
try {
  throw new OutOfStockError("No more cookies");
} catch (error) {
  if (error instanceof OutOfStockError) {
    console.log("Restock needed:", error.message); // Output: Restock needed: No more cookies
  } else {
    console.log("Something else went wrong");
  }
}
```

### Errors in promises and fetch

A rejected promise is an error that turns up later. Handle it with `.catch()`, or with `try`/`catch` around `await`. `fetch` rejects when it can't reach the server at all, for example when the website doesn't exist.
```js
// A pretend fetch that always fails, the way a real one does when it can't find the server.
const brokenFetch = (url) => new Promise((resolve, reject) => {
  setTimeout(() => reject(new TypeError("fetch failed")), 100);
});
brokenFetch("https://no-such-shop.example").catch((error) => console.log("With .catch:", error.message));
async function loadMenu() {
  try {
    await brokenFetch("https://no-such-shop.example");
  } catch (error) {
    console.log("With try/catch:", error.message);
  }
}
loadMenu();
// Output:
// With .catch: fetch failed
// With try/catch: fetch failed

// The real thing. Remove the // to try it (it fails on purpose, and needs the internet to fail properly):
// fetch("https://no-such-shop.example").catch((error) => console.log(error.message));
```

## Watch out

- **`try`/`catch` can't catch a promise you don't `await`.** The `try` finishes before the promise fails, so the program crashes.
  ```js
  try {
    Promise.reject(new Error("Too late")); // Error: Too late
  } catch (error) {
    console.log("Never runs");
  }
  ```
- **Throw an `Error`, not a plain string.** A string has no `.message`, so you lose the details.
  ```js
  try {
    throw "Out of milk";
  } catch (error) {
    console.log(error.message); // Output: undefined
  }
  ```
- **`fetch` doesn't reject on a 404.** A missing page is still an answer from the server, so check `response.ok`.
  ```js
  const response = { ok: false, status: 404 }; // what fetch gives back for a page that doesn't exist
  if (!response.ok) {
    console.log("Request failed with status", response.status); // Output: Request failed with status 404
  }
  ```

## Tasks

1. Write a function that throws an error on purpose, then use `try`/`catch` to handle it and log a helpful message.
2. Write a function that divides two numbers and throws an error if the second one is zero. Handle the error with `try`/`catch`.
3. Write a `try`/`catch`/`finally` and log a message in each part to see the order they run in.
4. Create a custom error class that extends `Error`. Throw one from a function and handle it with `try`/`catch`.
5. Write a function that checks user input (for example, that a string isn't empty) and throws a custom error if it fails. Handle it with `try`/`catch`.
6. Create a promise that randomly resolves or rejects. Handle the rejection with `.catch()` and log a message.
7. Use `try`/`catch` in an async function to handle a promise that randomly resolves or rejects, and log the error message.
8. Use `fetch` on an invalid URL and handle the error with `.catch()`, logging a helpful message.
9. Use `fetch` on an invalid URL inside an async function and handle the error with `try`/`catch`.
10. **Basic error handling script:** show error handling with `try`, `catch` and `finally`.
11. **Custom error script:** create and throw custom errors, and handle them with `try`/`catch`.
12. **Promise error script:** handle promise errors with `.catch()` and with `try`/`catch` in async functions.
13. **Fetch error script:** handle the errors you get when you `fetch` from invalid URLs.

Answers: [solution.js](solution.js). The fetch answers use a pretend `fakeFetch`, so they work offline. The real `fetch` is in comments next to them.

## Quiz

1. When does a `finally` block run?
2. What happens when you `throw` and there's no `catch` anywhere?
3. Does `fetch` reject when the server answers with a 404?

<details><summary>Answers</summary>

1. Always: after `try` if nothing went wrong, or after `catch` if something did.
2. The program stops and prints the error.
3. No. It only rejects if it can't reach the server. Check `response.ok` to spot a 404.

</details>

## Next

[Day 13: Modules](../Day_13_Modules/)
