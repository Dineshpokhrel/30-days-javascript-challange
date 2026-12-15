# Day 04: Loops

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Repeat code with `for`, `while` and `do...while` loops
- Put one loop inside another
- Skip a round with `continue` or stop early with `break`

## Lesson

### for loop

A `for` loop repeats code a set number of times. Its three parts say where to start, when to keep going, and what to change after each round. `lap++` is short for `lap += 1`.
```js
for (let lap = 1; lap <= 3; lap++) {
  console.log("Lap", lap);
}
// Output:
// Lap 1
// Lap 2
// Lap 3
```

### while loop

A `while` loop keeps going as long as its condition is true. It's handy when you don't know how many rounds you'll need.
```js
let savings = 0;
let weeks = 0;
while (savings < 50) { // we don't know how many weeks this will take
  savings += 15;
  weeks++;
}
console.log("Saved", savings, "in", weeks, "weeks"); // Output: Saved 60 in 4 weeks
```

### do...while loop

`do...while` checks its condition at the end, so the code always runs at least once, even when the condition is false from the start.
```js
const ticketsLeft = 0;
do {
  console.log("Checking for tickets..."); // Output: Checking for tickets...
} while (ticketsLeft > 0);
```

### Nested loops

You can put a loop inside another loop. The inner loop runs all the way through for every round of the outer one.
```js
for (let row = 1; row <= 2; row++) {
  for (let seat = 1; seat <= 2; seat++) {
    console.log("Row", row, "seat", seat);
  }
}
// Output:
// Row 1 seat 1
// Row 1 seat 2
// Row 2 seat 1
// Row 2 seat 2
```

### break and continue

`continue` skips the rest of this round and moves on to the next one. `break` stops the whole loop.
```js
for (let floor = 1; floor <= 10; floor++) {
  if (floor === 4) {
    continue; // lots of buildings skip floor 4
  }
  if (floor === 6) {
    break; // the lift only goes up to 5
  }
  console.log("Floor", floor);
}
// Output:
// Floor 1
// Floor 2
// Floor 3
// Floor 5
```

## Watch out

- **`<` and `<=` are easy to mix up.** `< 3` stops before 3, so this prints two numbers, not three.
  ```js
  for (let count = 1; count < 3; count++) {
    console.log(count);
  }
  // Output:
  // 1
  // 2
  ```
- **A loop that never changes its counter never ends.** If your terminal gets stuck, press **Ctrl + C** to stop it.
  ```js
  let count = 1;
  while (count <= 1) {
    console.log(count); // Output: 1
    count++; // without this line, count stays 1 forever
  }
  ```
- **A `const` counter breaks after the first round**, because `count++` tries to change it. Use `let`.
  ```js
  for (const count = 1; count <= 3; count++) { // TypeError: Assignment to constant variable.
    console.log(count); // Output: 1
  }
  ```

## Tasks

1. Print the numbers from 1 to 10 using a `for` loop.
2. Print the multiplication table of 5 using a `for` loop.
3. Add up the numbers from 1 to 10 using a `while` loop.
4. Print the numbers from 10 down to 1 using a `while` loop.
5. Print the numbers from 1 to 5 using a `do...while` loop.
6. Work out the factorial of a number using a `do...while` loop (the factorial of 5 is 5 × 4 × 3 × 2 × 1).
7. Print a triangle of stars using nested `for` loops, from `*` on the first row to `* * * * *` on the fifth.
8. Print the numbers from 1 to 10, but skip 5 using `continue`.
9. Print the numbers from 1 to 10, but stop the loop when you reach 7 using `break`.
10. **Number printing script:** print the numbers from 1 to 10 with a `for` loop, then again with a `while` loop.
11. **Multiplication table script:** print the multiplication table of 5 using a `for` loop.
12. **Pattern script:** print a pattern of stars using nested loops.
13. **Sum script:** add up the numbers from 1 to 10 using a `while` loop.
14. **Factorial script:** work out the factorial of a number using a `do...while` loop.

Answers: [solution.js](solution.js)

## Quiz

1. How many times does `for (let i = 0; i < 3; i++)` run?
2. What's the difference between `while` and `do...while`?
3. What does `continue` do?

<details><summary>Answers</summary>

1. 3 times, with `i` as 0, 1 and 2.
2. `do...while` always runs at least once, because it checks the condition at the end.
3. It skips the rest of the current round and jumps to the next one.

</details>

## Next

[Day 05: Functions](../Day_05_Functions/)
