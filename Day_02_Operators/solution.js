// Day 02: Operators - solutions
// Run: node solution.js

console.log("--- Task 1 ---");
// Task 1: Add two numbers and log the result.
const cookies = 12;
const kids = 5;
console.log("Sum:", cookies + kids); // Output: Sum: 17

console.log("--- Task 2 ---");
// Task 2: Subtract two numbers and log the result.
console.log("Difference:", cookies - kids); // Output: Difference: 7

console.log("--- Task 3 ---");
// Task 3: Multiply two numbers and log the result.
console.log("Product:", cookies * kids); // Output: Product: 60

console.log("--- Task 4 ---");
// Task 4: Divide two numbers and log the result.
console.log("Each kid gets:", cookies / kids); // Output: Each kid gets: 2.4

console.log("--- Task 5 ---");
// Task 5: Find the remainder when one number is divided by another and log it.
// If every kid gets 2 whole cookies, how many are left in the jar?
console.log("Left over:", cookies % kids); // Output: Left over: 2

console.log("--- Task 6 ---");
// Task 6: Use += to add a number to a variable and log the result.
let coins = 10; // let, because we're about to change it
coins += 5;
console.log("Coins after finding 5:", coins); // Output: Coins after finding 5: 15

console.log("--- Task 7 ---");
// Task 7: Use -= to subtract a number from a variable and log the result.
coins -= 3;
console.log("Coins after spending 3:", coins); // Output: Coins after spending 3: 12

console.log("--- Task 8 ---");
// Task 8: Compare two numbers using > and < and log the results.
const ashaAge = 25;
const raviAge = 30;
console.log("Asha is older:", ashaAge > raviAge);   // Output: Asha is older: false
console.log("Asha is younger:", ashaAge < raviAge); // Output: Asha is younger: true

console.log("--- Task 9 ---");
// Task 9: Compare two numbers using >= and <= and log the results.
console.log("Asha is 25 or older:", ashaAge >= 25); // Output: Asha is 25 or older: true
console.log("Ravi is 29 or younger:", raviAge <= 29); // Output: Ravi is 29 or younger: false

console.log("--- Task 10 ---");
// Task 10: Compare two values using == and === and log the results.
const ageFromForm = "25"; // forms hand us text, not numbers
console.log("== says:", ashaAge == ageFromForm);   // Output: == says: true
console.log("=== says:", ashaAge === ageFromForm); // Output: === says: false
// == quietly turns the text into a number first. === notices they're different types.

console.log("--- Task 11 ---");
// Task 11: Use && to combine two conditions and log the result.
const isWeekend = true;
const isSunny = true;
console.log("Beach day?", isWeekend && isSunny); // Output: Beach day? true

console.log("--- Task 12 ---");
// Task 12: Use || to combine two conditions and log the result.
const hasCash = false;
const hasCard = true;
console.log("Can pay?", hasCash || hasCard); // Output: Can pay? true

console.log("--- Task 13 ---");
// Task 13: Use ! to flip a condition and log the result.
const isRaining = false;
console.log("Dry outside?", !isRaining); // Output: Dry outside? true

console.log("--- Task 14 ---");
// Task 14: Use the ternary operator to check if a number is positive or negative.
const balance = -10;
const balanceSign = balance >= 0 ? "positive" : "negative"; // we count 0 as positive here
console.log("The balance is", balanceSign); // Output: The balance is negative

console.log("--- Task 15 ---");
// Task 15: Do all five arithmetic operations on two numbers and log every result.
const pizzaSlices = 8;
const people = 3;
console.log("Addition:", pizzaSlices + people);       // Output: Addition: 11
console.log("Subtraction:", pizzaSlices - people);    // Output: Subtraction: 5
console.log("Multiplication:", pizzaSlices * people); // Output: Multiplication: 24
console.log("Division:", pizzaSlices / people);       // Output: Division: 2.6666666666666665
console.log("Remainder:", pizzaSlices % people);      // Output: Remainder: 2

console.log("--- Task 16 ---");
// Task 16: Compare two numbers in different ways, then combine conditions with logical operators.
const testScore = 72;
const passMark = 50;
console.log("Above pass mark:", testScore > passMark);  // Output: Above pass mark: true
console.log("Below pass mark:", testScore < passMark);  // Output: Below pass mark: false
console.log("Exactly the pass mark:", testScore === passMark); // Output: Exactly the pass mark: false
console.log("Not the pass mark:", testScore !== passMark);     // Output: Not the pass mark: true

const passed = testScore >= passMark;
const gotTopGrade = testScore >= 90;
console.log("Passed with a top grade:", passed && gotTopGrade); // Output: Passed with a top grade: false
console.log("Passed or top grade:", passed || gotTopGrade);     // Output: Passed or top grade: true
console.log("Missed the top grade:", !gotTopGrade);            // Output: Missed the top grade: true

console.log("--- Task 17 ---");
// Task 17: Use the ternary operator to decide if a number is positive or negative.
const number = 5;
console.log(number, "is", number >= 0 ? "positive" : "negative"); // Output: 5 is positive
