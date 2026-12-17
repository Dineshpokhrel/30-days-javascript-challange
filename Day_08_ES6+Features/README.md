# Day 08: ES6+ Features

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Build strings with template literals, and unpack arrays and objects with destructuring
- Spread arrays out and gather values together with `...`
- Write objects faster with shorthand keys, shorthand methods and computed keys

## Lesson

### Template literals

Wrap text in backticks (`` ` ``) instead of quotes, and you can drop values straight in with `${...}`. They can also run over several lines.
```js
const name = "Asha";
const age = 25;
console.log(`${name} is ${age} years old`);      // Output: Asha is 25 years old
console.log(`Next year she'll be ${age + 1}`);  // Output: Next year she'll be 26
const poem = `Roses are red,
Violets are blue`;
console.log(poem);
// Output:
// Roses are red,
// Violets are blue
```

### Destructuring

Destructuring unpacks values from an array or an object into separate variables in one line. Arrays unpack by position, and objects unpack by key name.
```js
const podium = ["Asha", "Ravi", "Meera"];
const [winner, runnerUp] = podium; // first item, second item
console.log(winner, runnerUp);     // Output: Asha Ravi

const book = { title: "Matilda", author: "Roald Dahl", year: 1988 };
const { title, author } = book;    // the names must match the keys
console.log(title, "by", author);  // Output: Matilda by Roald Dahl
```

### Spread and rest

`...` spreads an array out into separate items, which is handy for copying and joining arrays. In a function's parameters, the same `...` does the opposite and gathers everything passed in into one array. That's called rest.
```js
const fruit = ["apple", "pear"];
const basket = [...fruit, "bread"];
console.log(basket); // Output: [ 'apple', 'pear', 'bread' ]

function addAll(...numbers) { // numbers is an array of whatever was passed in
  return numbers.reduce((total, number) => total + number, 0);
}
console.log(addAll(1, 2, 3, 4)); // Output: 10
```

### Default parameters

You met these on Day 05. A default kicks in when an argument is left out, and it can use the parameters that come before it.
```js
function rectangle(width, height = width) { // no height? then it's a square
  return `${width} x ${height}`;
}
console.log(rectangle(4, 2), "and", rectangle(3)); // Output: 4 x 2 and 3 x 3
```

### Enhanced object literals

Three shortcuts for writing objects. If a variable has the same name as the key, write it once. Write methods without `: function`. Put a key in `[ ]` to work it out from a variable.
```js
const name = "Biscuit";
const extraKey = "snack";
const dog = {
  name,                   // same as name: name
  [extraKey]: "sausages", // the key comes from the variable, so it's snack
  speak() {               // same as speak: function () { ... }
    return `${this.name} says woof!`;
  },
};
console.log(dog); // Output: { name: 'Biscuit', snack: 'sausages', speak: [Function: speak] }
console.log(dog.speak()); // Output: Biscuit says woof!
```

## Watch out

- **`${...}` only works inside backticks.** In normal quotes, it's just text.
  ```js
  const name = "Ravi";
  console.log("Hi ${name}", `Hi ${name}`); // Output: Hi ${name} Hi Ravi
  ```
- **A misspelled name in object destructuring** gives you `undefined`, not an error.
  ```js
  const { titel } = { title: "Wonder" };
  console.log(titel); // Output: undefined
  ```
- **Defaults only replace a missing value or `undefined`**, not `null`.
  ```js
  function greet(name = "friend") {
    return `Hi ${name}`;
  }
  console.log(greet(), "/", greet(null)); // Output: Hi friend / Hi null
  ```

## Tasks

1. Use a template literal to build a string with a person's name and age in it, and log it.
2. Create a multi-line string with a template literal and log it.
3. Use array destructuring to get the first and second items from an array of numbers, and log them.
4. Use object destructuring to get the title and author from a book object, and log them.
5. Use the spread operator to make a new array with all the items of an existing array plus some more, and log it.
6. Use the rest operator in a function that takes any number of arguments, adds them up, and returns the total.
7. Write a function that returns the product of two parameters, where the second one defaults to 1. Log the result with and without the second argument.
8. Use enhanced object literals to create an object with properties and methods, and log it.
9. Create an object with computed property names based on variables, and log it.
10. **Template literals script:** log strings with variables dropped in, and a multi-line string.
11. **Destructuring script:** use array and object destructuring to pull out values and log them.
12. **Spread and rest script:** use spread to join arrays, and rest to handle any number of function arguments.
13. **Default parameters script:** write a function with default parameters and log what it returns with different arguments.
14. **Enhanced object literals script:** create and log an object with methods and computed property names.

Answers: [solution.js](solution.js)

## Quiz

1. What does `` `2 + 2 = ${2 + 2}` `` give you?
2. After `const { age } = { name: "Ravi", age: 30 };`, what is `age`?
3. What's the difference between spread and rest?

<details><summary>Answers</summary>

1. `"2 + 2 = 4"`. The code inside `${ }` runs first.
2. `30`.
3. Spread takes an array apart into separate items. Rest (in a function's parameters) gathers separate items into an array.

</details>

## Next

[Day 09: DOM Manipulation](../Day_09_DOM_Manipulation/)
