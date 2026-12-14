# Day 01: Variables and Data Types

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Print values with `console.log` and store them with `let`, `const` and `var`
- The 7 primitive types, plus objects and arrays
- Check a value's type with `typeof`

## Lesson

### console.log

A program runs from top to bottom, one line at a time. `console.log` prints values: text goes in quotes, and commas put a space between values.
```js
console.log("Hello, world!");         // Output: Hello, world!
console.log("I am", 25, "years old"); // Output: I am 25 years old
```

### Variables: let, const, var

A variable is a labelled box that holds a value. Use `const` by default, `let` when the value will change, and avoid the old `var`.
```js
let score = 10;         // let, because the score will change
score = 15;             // no "let" this time, the box already exists
const birthYear = 2000; // const, because a birth year never changes
var city = "London";    // the old way, you'll mostly see it in older code
console.log(score, birthYear, city); // Output: 15 2000 London
```

### The 7 primitive types

A primitive is one simple value. You'll use the first five every day.
```js
const firstName = "Asha";   // a string, text always goes in quotes
const age = 25;             // a number (decimals like 9.99 count too)
const isStudent = true;     // a boolean, it's only ever true or false
let nickname;               // undefined, we haven't put anything in yet
const middleName = null;    // null means "empty, and we meant it"
const bigNumber = 12345678901234567890n; // the n makes it a bigint, for really huge numbers
const id = Symbol("id");    // a symbol, a one-of-a-kind label you'll rarely need
console.log(firstName, age, isStudent); // Output: Asha 25 true
console.log(nickname, middleName);      // Output: undefined null
console.log(bigNumber, id);             // Output: 12345678901234567890n Symbol(id)
```

### Objects and arrays

An object groups values by name. An array is a list numbered from 0. Days 06 and 07 go deeper.
```js
const person = { name: "Asha", age: 25 };
const colors = ["red", "green", "blue"];
console.log(person.name, colors[0]); // Output: Asha red
console.log(colors);                 // Output: [ 'red', 'green', 'blue' ]
```

### typeof

`typeof` tells you a value's type, as text. Arrays and `null` both say `object`, which is an old JavaScript quirk.
```js
console.log(typeof "hi", typeof 42, typeof true); // Output: string number boolean
console.log(typeof [1, 2], typeof null);          // Output: object object
```

## Watch out

- **Changing a `const`** stops the program with an error. Use `let` if the value needs to change.
  ```js
  const birthYear = 2000;
  birthYear = 2001; // TypeError: Assignment to constant variable.
  ```
- **Arrays start at 0**, so the third item is `[2]`. Index `[3]` gives `undefined`.
  ```js
  const pets = ["cat", "dog", "fish"];
  console.log(pets[3]); // Output: undefined
  ```
- **A number in quotes is a string**, even though it prints the same.
  ```js
  console.log(typeof "42"); // Output: string
  ```

## Tasks

1. Declare a variable using `var`, assign it a number, and log it.
2. Declare a variable using `let`, assign it a string, and log it.
3. Declare a variable using `const`, assign it a boolean, and log it.
4. Create variables of different types (number, string, boolean, object, array) and log each one's type with `typeof`.
5. Declare a variable using `let`, log its first value, reassign it, and log the new value.
6. Try reassigning a `const` variable and read the error.
7. **Value and type:** declare variables of different types and log each one's value and type.
8. **let vs const:** show the difference between `let` and `const` when you reassign them.

Answers: [solution.js](solution.js)

## Quiz

1. What does `typeof "7"` give you?
2. A value will never change. Do you use `let` or `const`?
3. In `const fruits = ["apple", "banana", "cherry"];`, what is `fruits[1]`?

<details><summary>Answers</summary>

1. `"string"`, because the quotes make it text.
2. `const`.
3. `"banana"`, because arrays start counting at 0.

</details>

## Next

[Day 02: Operators](../Day_02_Operators/)
