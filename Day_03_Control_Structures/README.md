# Day 03: Control Structures

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Make choices with `if`, `else if` and `else`, including one `if` inside another
- Use `switch` to match one value against a list, and know when to pick it over `if`
- Which values count as truthy and which count as falsy

## Lesson

### if, else if, else

`if` runs the code between its `{ }` only when the condition is true. `else if` checks another case, and `else` catches everything left. JavaScript runs the first block that's true and skips the rest.
```js
const temperature = 15;
if (temperature > 25) {
  console.log("Shorts weather");
} else if (temperature > 10) {
  console.log("Grab a jacket"); // Output: Grab a jacket
} else {
  console.log("Coat and scarf");
}
```

### Nested if

You can put an `if` inside another one when the second question only matters after the first answer.
```js
const hasTicket = true;
const bagChecked = false;
if (hasTicket) {
  // we only care about the bag once we know they have a ticket
  if (bagChecked) {
    console.log("Enjoy the show");
  } else {
    console.log("Bag check first, please"); // Output: Bag check first, please
  }
}
```

### switch

`switch` compares one value against a list of exact matches. Pick it over `if` when you're checking one variable against lots of fixed values, like days or menu choices. Stick with `if` for ranges like `> 10`.
```js
const fruit = "banana";
switch (fruit) {
  case "apple":
    console.log("Apples are in aisle 3");
    break; // break stops here, so the next case doesn't run too
  case "banana":
    console.log("Bananas are in aisle 5"); // Output: Bananas are in aisle 5
    break;
  default: // runs when nothing above matched
    console.log("Sorry, we don't sell that");
}
```

### Truthy and falsy

`if` doesn't need a real `true` or `false`. Six values count as **falsy**: `false`, `0`, `""` (empty text), `null`, `undefined` and `NaN` (short for "not a number"). Everything else is **truthy**.
```js
const userName = ""; // empty text is falsy
if (userName) {
  console.log("Hi " + userName);
} else {
  console.log("Please enter your name"); // Output: Please enter your name
}
```

## Watch out

- **One `=` puts a value in the box instead of checking it.** Use `===` inside an `if`.
  ```js
  let lives = 3;
  if (lives = 0) {
    console.log("Game over");
  }
  console.log(lives); // Output: 0
  ```
- **Forgetting `break`** makes `switch` run straight into the next case.
  ```js
  const light = "red";
  switch (light) {
    case "red":
      console.log("Stop"); // Output: Stop
    case "green":
      console.log("Go");   // Output: Go
  }
  ```
- **Any text with something in it is truthy**, even `"false"` and `"0"`.
  ```js
  const answer = "false"; // text, not the boolean false
  if (answer) {
    console.log("This still runs"); // Output: This still runs
  }
  ```

## Tasks

1. Check if a number is positive, negative or zero, and log the result.
2. Check if a person is old enough to vote (`age >= 18`) and log the result.
3. Find the largest of three numbers using nested `if`/`else`.
4. Use `switch` to turn a number (1 to 7) into a day of the week and log the day name.
5. Use `switch` to give a grade (`A`, `B`, `C`, `D` or `F`) based on a score and log the grade.
6. Use the ternary operator to check if a number is even or odd and log the result.
7. Check if a year is a leap year using several conditions (divisible by 4, but not by 100 unless it's also divisible by 400) and log the result.
8. **Number check script:** check if a number is positive, negative or zero using `if`/`else` and log the result.
9. **Voting script:** check if a person can vote based on their age and log the result.
10. **Day of the week script:** use `switch` to turn a number (1 to 7) into a day name and log it.
11. **Grade script:** use `switch` to give a grade based on a score and log it.
12. **Leap year script:** check if a year is a leap year using several conditions and log the result.

Answers: [solution.js](solution.js)

## Quiz

1. Which of these are falsy: `0`, `"0"`, `""`?
2. What happens if you leave out `break` in a `switch` case?
3. When is `switch` a better pick than `if`?

<details><summary>Answers</summary>

1. `0` and `""`. `"0"` is text with something in it, so it's truthy.
2. It keeps going and runs the next case too.
3. When you're checking one value against lots of exact matches, like the days of the week.

</details>

## Next

[Day 04: Loops](../Day_04_Loops/)
