# Day 05: Functions

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Write functions three ways: declarations, expressions and arrow functions
- Pass values in with parameters (with defaults) and get a result back with `return`
- Pass a function into another function (higher-order functions)

## Lesson

### Function declarations

A function is a recipe with a name: you write the steps once, then run (call) it whenever you need it. The values in the brackets are parameters, and `return` hands a result back.
```js
function addTip(bill) {
  return bill + bill * 0.1; // a 10% tip
}
console.log(addTip(50)); // Output: 55
console.log(addTip(20)); // Output: 22
```

### Function expressions

A function is a value too, so you can store one in a variable. That's called a function expression.
```js
const shout = function (words) {
  return words + "!!!";
};
console.log(shout("I love pizza")); // Output: I love pizza!!!
```

### Arrow functions

Arrow functions are a shorter way to write a function expression. When the body is a single expression, you can drop the `{ }` and the `return`.
```js
const double = (number) => number * 2; // hands back number * 2 automatically
const greet = (name) => {
  return "Hi " + name; // with { } you need return again
};
console.log(double(21), greet("Asha")); // Output: 42 Hi Asha
```

### Default parameters

Give a parameter a default value with `=`. It's used when nobody passes that value in. Day 08 comes back to this.
```js
function orderCoffee(size = "medium") {
  return "One " + size + " coffee";
}
console.log(orderCoffee("large")); // Output: One large coffee
console.log(orderCoffee());        // Output: One medium coffee
```

### Higher-order functions

Because functions are values, you can pass one into another function. A function that takes (or gives back) another function is called a higher-order function.
```js
function twice(action) {
  action(); // run whatever function we were handed
  action();
}
function cheer() {
  console.log("Go team!");
}
twice(cheer); // no () after cheer: we're handing it over, not running it yet
// Output:
// Go team!
// Go team!
```

## Watch out

- **Forgetting `return`** means your function hands back `undefined`, even if it did the maths.
  ```js
  function triple(number) {
    number * 3; // worked out, then thrown away
  }
  console.log(triple(4)); // Output: undefined
  ```
- **Leaving off the `()`** gives you the function itself instead of running it.
  ```js
  function sayHi() {
    return "Hi!";
  }
  console.log(sayHi);   // Output: [Function: sayHi]
  console.log(sayHi()); // Output: Hi!
  ```
- **Function expressions and arrow functions only exist after their line runs.** Declarations work anywhere in the file, but these don't.
  ```js
  wave(); // ReferenceError: Cannot access 'wave' before initialization
  const wave = function () {
    console.log("Bye!");
  };
  ```

## Tasks

1. Write a function that checks if a number is even or odd and logs the result.
2. Write a function that works out the square of a number and returns it.
3. Write a function expression that finds the bigger of two numbers and logs it.
4. Write a function expression that joins two strings together and returns the result.
5. Write an arrow function that adds two numbers and returns the sum.
6. Write an arrow function that checks if a string contains a certain character and returns `true` or `false`.
7. Write a function that takes two parameters and returns their product. Give the second parameter a default value.
8. Write a function that takes a person's name and age and returns a greeting. Give the age a default value.
9. Write a higher-order function that takes a function and a number, and calls the function that many times.
10. Write a higher-order function that takes two functions and a value, runs the first function on the value, then runs the second function on that result.
11. **Even or odd script:** use a function to check if a number is even or odd and log the result.
12. **Square script:** use a function to work out the square of a number and return it.
13. **Joining script:** use a function expression to join two strings and return the result.
14. **Sum script:** use an arrow function to add two numbers and return the sum.
15. **Higher-order script:** write a higher-order function that applies a given function several times.

Answers: [solution.js](solution.js)

## Quiz

1. What does a function give back if it has no `return`?
2. What's the difference between `cheer` and `cheer()`?
3. With `function greet(name = "friend")`, what is `name` when you call `greet()`?

<details><summary>Answers</summary>

1. `undefined`.
2. `cheer` is the function itself, and `cheer()` runs it.
3. `"friend"`, because nothing was passed in, so the default is used.

</details>

## Next

[Day 06: Arrays](../Day_06_Arrays/)
