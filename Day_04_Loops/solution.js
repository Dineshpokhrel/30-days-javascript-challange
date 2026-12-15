// Day 04: Loops - solutions
// Run: node solution.js

console.log("--- Task 1 ---");
// Task 1: Print the numbers from 1 to 10 using a for loop.
for (let number = 1; number <= 10; number++) {
  console.log(number);
}
// Output:
// 1
// 2
// 3
// 4
// 5
// 6
// 7
// 8
// 9
// 10

console.log("--- Task 2 ---");
// Task 2: Print the multiplication table of 5 using a for loop.
for (let times = 1; times <= 10; times++) {
  console.log("5 x", times, "=", 5 * times);
}
// Output:
// 5 x 1 = 5
// 5 x 2 = 10
// 5 x 3 = 15
// 5 x 4 = 20
// 5 x 5 = 25
// 5 x 6 = 30
// 5 x 7 = 35
// 5 x 8 = 40
// 5 x 9 = 45
// 5 x 10 = 50

console.log("--- Task 3 ---");
// Task 3: Add up the numbers from 1 to 10 using a while loop.
let total = 0;
let nextNumber = 1;
while (nextNumber <= 10) {
  total += nextNumber;
  nextNumber++;
}
console.log("1 + 2 + ... + 10 =", total); // Output: 1 + 2 + ... + 10 = 55

console.log("--- Task 4 ---");
// Task 4: Print the numbers from 10 down to 1 using a while loop.
let countdown = 10;
while (countdown >= 1) {
  console.log(countdown);
  countdown--; // -- takes 1 away, the opposite of ++
}
console.log("Lift off!");
// Output:
// 10
// 9
// 8
// 7
// 6
// 5
// 4
// 3
// 2
// 1
// Lift off!

console.log("--- Task 5 ---");
// Task 5: Print the numbers from 1 to 5 using a do...while loop.
let step = 1;
do {
  console.log(step);
  step++;
} while (step <= 5);
// Output:
// 1
// 2
// 3
// 4
// 5

console.log("--- Task 6 ---");
// Task 6: Work out the factorial of a number using a do...while loop.
const number = 5;
let factorial = 1;
let multiplier = number;
// Multiply our way down: 5 x 4 x 3 x 2 x 1.
do {
  factorial *= multiplier; // *= works like +=, but multiplies
  multiplier--;
} while (multiplier > 0);
console.log("The factorial of", number, "is", factorial); // Output: The factorial of 5 is 120

console.log("--- Task 7 ---");
// Task 7: Print a triangle of stars using nested for loops.
for (let row = 1; row <= 5; row++) {
  let stars = ""; // start every row empty
  for (let star = 1; star <= row; star++) {
    stars += "* "; // row 1 gets one star, row 2 gets two, and so on
  }
  console.log(stars);
}
// Output:
// *
// * *
// * * *
// * * * *
// * * * * *

console.log("--- Task 8 ---");
// Task 8: Print the numbers from 1 to 10, but skip 5 using continue.
for (let number = 1; number <= 10; number++) {
  if (number === 5) {
    continue;
  }
  console.log(number);
}
// Output:
// 1
// 2
// 3
// 4
// 6
// 7
// 8
// 9
// 10

console.log("--- Task 9 ---");
// Task 9: Print the numbers from 1 to 10, but stop when you reach 7 using break.
for (let number = 1; number <= 10; number++) {
  if (number === 7) {
    break; // 7 itself never gets printed, because we stop before the console.log
  }
  console.log(number);
}
// Output:
// 1
// 2
// 3
// 4
// 5
// 6

console.log("--- Task 10 ---");
// Task 10: Print 1 to 10 with a for loop, then again with a while loop.
let forLine = "";
for (let number = 1; number <= 10; number++) {
  forLine += number + " "; // collect the numbers on one line to keep the output short
}
console.log("for:", forLine); // Output: for: 1 2 3 4 5 6 7 8 9 10

let whileLine = "";
let whileNumber = 1;
while (whileNumber <= 10) {
  whileLine += whileNumber + " ";
  whileNumber++; // a while loop needs us to move the counter ourselves
}
console.log("while:", whileLine); // Output: while: 1 2 3 4 5 6 7 8 9 10

console.log("--- Task 11 ---");
// Task 11: Print the multiplication table of 5 using a for loop.
// Same as Task 2, but this time just the answers, on one line.
let fiveTimesTable = "";
for (let times = 1; times <= 10; times++) {
  fiveTimesTable += 5 * times + " ";
}
console.log(fiveTimesTable); // Output: 5 10 15 20 25 30 35 40 45 50

console.log("--- Task 12 ---");
// Task 12: Print a pattern of stars using nested loops.
// This time the triangle is upside down, so the row length counts down.
for (let rowLength = 4; rowLength >= 1; rowLength--) {
  let stars = "";
  for (let star = 1; star <= rowLength; star++) {
    stars += "* ";
  }
  console.log(stars);
}
// Output:
// * * * *
// * * *
// * *
// *

console.log("--- Task 13 ---");
// Task 13: Add up the numbers from 1 to 10 using a while loop.
let sum = 0;
let current = 1;
while (current <= 10) {
  sum += current;
  current++;
}
console.log("Sum of 1 to 10:", sum); // Output: Sum of 1 to 10: 55

console.log("--- Task 14 ---");
// Task 14: Work out the factorial of a number using a do...while loop.
const diceFaces = 6;
let ways = 1;
let faces = diceFaces;
do {
  ways *= faces;
  faces--;
} while (faces > 0);
// 720 is also how many different orders you can line up 6 things in.
console.log(diceFaces + "! =", ways); // Output: 6! = 720
