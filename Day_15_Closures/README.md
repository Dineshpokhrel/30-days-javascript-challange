# Day 15: Closures

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- How a function can see the variables around it (scope)
- What a closure is: a function that remembers where it was made
- Use closures for private data, ID makers, loops and caching results

## Lesson

### Scope

A variable made inside a function only exists inside that function. A function inside another function can see the outer one's variables, but not the other way round.
```js
function makeTea() {
  const water = "hot water";

  function addLeaves() {
    return water + " + tea leaves"; // inner can see outer's water
  }

  return addLeaves();
}

console.log(makeTea()); // Output: hot water + tea leaves
// console.log(water);  // ReferenceError: water is not defined
```

### A closure

When a function returns an inner function, the inner one keeps the outer variables, even after the outer function has finished. That remembered bundle is called a closure.
```js
function makeGreeter(name) {
  return () => `Hello, ${name}!`; // remembers name
}

const greetAsha = makeGreeter("Asha");
const greetRavi = makeGreeter("Ravi");
console.log(greetAsha()); // Output: Hello, Asha!
console.log(greetRavi()); // Output: Hello, Ravi!
```

### Private data

Variables inside the outer function can't be reached from outside. Only the functions you hand back can use them, which keeps the data safe. Each call to the outer function makes a fresh copy.
```js
function makeCounter() {
  let count = 0; // nobody outside can touch this directly

  return {
    increment: () => count++,
    getCount: () => count,
  };
}

const clicks = makeCounter();
clicks.increment();
clicks.increment();
console.log(clicks.getCount()); // Output: 2
console.log(clicks.count);      // Output: undefined

const visits = makeCounter();   // a brand new count, starting at 0
console.log(visits.getCount()); // Output: 0
```

### Closures in loops

With `let`, every round of a loop gets its own copy of the loop variable. So each function made in the loop remembers its own number.
```js
const sayNumber = [];
for (let i = 0; i < 3; i++) {
  sayNumber.push(() => console.log(i));
}

sayNumber[0](); // Output: 0
sayNumber[2](); // Output: 2
```

### Remembering answers (memoization)

A closure can hold a cache object full of answers you've already worked out. Ask again and you get the saved answer, without doing the work twice.
```js
function makeSlowSquare() {
  const cache = {};

  return (n) => {
    if (cache[n] !== undefined) return cache[n];
    console.log(`Working out ${n} squared...`);
    cache[n] = n * n;
    return cache[n];
  };
}

const square = makeSlowSquare();
console.log(square(4));
// Output:
// Working out 4 squared...
// 16
console.log(square(4)); // Output: 16
```

## Watch out

- **`var` in a loop is shared by every round**, so all the functions see its final value. Use `let`.
  ```js
  const sayNumber = [];
  for (var i = 0; i < 3; i++) {
    sayNumber.push(() => console.log(i));
  }
  sayNumber[0](); // Output: 3
  sayNumber[1](); // Output: 3
  ```
- **Calling the outer function again starts over.** Make the counter once and keep it in a variable.
  ```js
  function makeCounter() {
    let count = 0;
    return () => {
      count++;
      return count;
    };
  }

  // Wrong: makeCounter() builds a new counter every time, so it never gets past 1
  console.log(makeCounter()()); // Output: 1
  console.log(makeCounter()()); // Output: 1

  // Right: build it once, then keep calling it
  const next = makeCounter();
  next();
  console.log(next()); // Output: 2
  ```

## Tasks

1. Write a function that returns another function, where the inner function uses a variable from the outer function's scope. Call the inner function and log the result.
2. Create a closure that keeps a private counter. Write functions to increment it and to get its current value.
3. Write a function that makes unique IDs. Use a closure to remember the last ID and increase it on each call.
4. Create a closure that captures a user's name and returns a function that greets the user by name.
5. Write a loop that creates an array of functions. Each function should log its index when called. Use a closure so each function logs the correct index.
6. Use closures to create a simple module for managing a collection of items, with methods to add, remove and list items.
7. Write a function that memoizes the results of another function. Use a closure to store the results of earlier calculations.
8. Create a memoized version of a function that calculates the factorial of a number.
9. **Basic closure script:** show a function that returns another function, where the inner one uses the outer function's variable.
10. **Counter closure script:** use a closure to keep a private counter with increment and get functions.
11. **Unique ID generator script:** make unique IDs, with a closure remembering the last ID.
12. **Loop closure script:** show closures in a loop, so each function logs the correct index.
13. **Memoization script:** memoize a function's results and show it working with a factorial calculation.

Answers: [solution.js](solution.js)

## Quiz

1. After `makeGreeter("Asha")` has finished running, how does `greetAsha` still know the name?
2. Why can't anyone change `count` in `makeCounter` without calling `increment`?
3. What does the `var` loop in Watch out print if you change `var` to `let`?

<details><summary>Answers</summary>

1. It's a closure. The inner function keeps the variables from where it was made, so `name` stays alive for it.
2. `count` lives inside `makeCounter`, so code outside can't see it. Only the functions returned from there can.
3. `0` then `1`, because each round of a `let` loop gets its own `i`.

</details>

## Next

[Day 16: Recursion](../Day_16_Recursion/)
