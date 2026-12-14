# Day 02: Operators

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Do maths with `+ - * / %` and change variables with `+=` and `-=`
- Compare values with `> < >= <= ===` and combine them with `&& || !`
- Pick between two values with the ternary operator `? :`

## Lesson

### Arithmetic operators

`+ - * /` work like the maths you know, and `%` gives what's left over after dividing. `+` also joins strings together.
```js
const cookies = 7;
const kids = 2;
console.log(cookies + kids, cookies - kids); // Output: 9 5
console.log(cookies * kids, cookies / kids); // Output: 14 3.5
// 2 kids sharing 7 cookies get 3 each, with 1 left over
console.log(cookies % kids); // Output: 1
console.log("Hi " + "Asha"); // Output: Hi Asha
```

### Assignment operators

`=` puts a value in a box. `+=` and `-=` are shortcuts for changing the value that's already there.
```js
let score = 10;
score += 5;         // short for score = score + 5
console.log(score); // Output: 15
score -= 3;
console.log(score); // Output: 12
```

### Comparison operators

A comparison asks a yes-or-no question, so the answer is always `true` or `false`. Use `===` for "is equal" and `!==` for "is not equal".
```js
const age = 16;
console.log(age > 18, age < 18);     // Output: false true
console.log(age >= 16, age <= 15);   // Output: true false
console.log(age === 16, age !== 16); // Output: true false
```

### Logical operators

`&&` (and) is true only when both sides are true. `||` (or) is true when at least one side is. `!` (not) flips true and false.
```js
const hasTicket = true;
const isAdult = false;
console.log(hasTicket && isAdult); // Output: false
console.log(hasTicket || isAdult); // Output: true
console.log(!isAdult);             // Output: true
```

### Ternary operator

`condition ? a : b` gives `a` when the condition is true and `b` when it's false. It's handy for small choices. Day 03 covers `if` for bigger ones.
```js
const temperature = -3;
const weather = temperature >= 0 ? "above freezing" : "below freezing";
console.log(weather); // Output: below freezing
```

## Watch out

- **`+` joins instead of adding** when either side is a string.
  ```js
  console.log("5" + 5, 5 + 5); // Output: 55 10
  ```
- **`==` ignores the type**, so a string can equal a number. Stick to `===`.
  ```js
  console.log("7" == 7, "7" === 7); // Output: true false
  ```
- **Decimals aren't always exact**, because computers store them in binary.
  ```js
  console.log(0.1 + 0.2); // Output: 0.30000000000000004
  ```

## Tasks

1. Add two numbers and log the result.
2. Subtract two numbers and log the result.
3. Multiply two numbers and log the result.
4. Divide two numbers and log the result.
5. Find the remainder when one number is divided by another and log it.
6. Use `+=` to add a number to a variable and log the result.
7. Use `-=` to subtract a number from a variable and log the result.
8. Compare two numbers using `>` and `<` and log the results.
9. Compare two numbers using `>=` and `<=` and log the results.
10. Compare two values using `==` and `===` and log the results.
11. Use `&&` to combine two conditions and log the result.
12. Use `||` to combine two conditions and log the result.
13. Use `!` to flip a condition and log the result.
14. Use the ternary operator to check if a number is positive or negative and log the result.
15. **Arithmetic script:** do addition, subtraction, multiplication, division and remainder on two numbers and log every result.
16. **Comparison and logic script:** compare two numbers with different comparison operators, combine the conditions with logical operators, and log the results.
17. **Ternary script:** use the ternary operator to decide if a number is positive or negative and log the result.

Answers: [solution.js](solution.js)

## Quiz

1. What is `10 % 3`?
2. What does `"2" + 2` give you?
3. What is `true && false`?

<details><summary>Answers</summary>

1. `1`, because 3 goes into 10 three times with 1 left over.
2. `"22"`, because `+` joins when one side is a string.
3. `false`, because `&&` needs both sides to be true.

</details>

## Next

[Day 03: Control Structures](../Day_03_Control_Structures/)
