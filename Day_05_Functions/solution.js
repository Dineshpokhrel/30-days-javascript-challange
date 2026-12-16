// Day 05: Functions - solutions
// Run: node solution.js

console.log("--- Task 1 ---");
// Task 1: Write a function that checks if a number is even or odd and logs the result.
function logEvenOrOdd(number) {
  if (number % 2 === 0) {
    console.log(number, "is even");
  } else {
    console.log(number, "is odd");
  }
}
logEvenOrOdd(5); // Output: 5 is odd
logEvenOrOdd(8); // Output: 8 is even

console.log("--- Task 2 ---");
// Task 2: Write a function that works out the square of a number and returns it.
function square(number) {
  return number * number;
}
console.log("4 squared is", square(4)); // Output: 4 squared is 16
console.log("7 squared is", square(7)); // Output: 7 squared is 49

console.log("--- Task 3 ---");
// Task 3: Write a function expression that finds the bigger of two numbers and logs it.
const logBigger = function (firstNumber, secondNumber) {
  if (firstNumber > secondNumber) {
    console.log("The bigger one is", firstNumber);
  } else {
    console.log("The bigger one is", secondNumber); // also fine when they're equal
  }
};
logBigger(5, 10);  // Output: The bigger one is 10
logBigger(20, 15); // Output: The bigger one is 20

console.log("--- Task 4 ---");
// Task 4: Write a function expression that joins two strings together and returns the result.
const joinWords = function (firstWord, secondWord) {
  return firstWord + " " + secondWord; // the " " in the middle stops them running together
};
console.log(joinWords("Good", "morning")); // Output: Good morning

console.log("--- Task 5 ---");
// Task 5: Write an arrow function that adds two numbers and returns the sum.
const add = (firstNumber, secondNumber) => firstNumber + secondNumber;
console.log("3 + 4 =", add(3, 4)); // Output: 3 + 4 = 7

console.log("--- Task 6 ---");
// Task 6: Write an arrow function that checks if a string contains a certain character.
// includes is a handy tool every string comes with. It answers true or false.
const hasLetter = (word, letter) => word.includes(letter);
console.log(hasLetter("pizza", "z")); // Output: true
console.log(hasLetter("pizza", "q")); // Output: false

console.log("--- Task 7 ---");
// Task 7: Return the product of two parameters, with a default for the second one.
function totalCost(price, quantity = 1) { // most people buy just one
  return price * quantity;
}
console.log(totalCost(4, 3)); // Output: 12
console.log(totalCost(4));    // Output: 4

console.log("--- Task 8 ---");
// Task 8: Take a name and an age and return a greeting, with a default for the age.
function greet(name, age = "a secret") {
  return "Hello, " + name + "! Your age is " + age + ".";
}
console.log(greet("Asha", 25)); // Output: Hello, Asha! Your age is 25.
console.log(greet("Ravi"));     // Output: Hello, Ravi! Your age is a secret.

console.log("--- Task 9 ---");
// Task 9: Take a function and a number, and call the function that many times.
function repeat(action, times) {
  for (let round = 1; round <= times; round++) {
    action();
  }
}
const knock = () => console.log("Knock!");
repeat(knock, 3);
// Output:
// Knock!
// Knock!
// Knock!

console.log("--- Task 10 ---");
// Task 10: Take two functions and a value, run the first on the value, then the second on that result.
function runBoth(firstStep, secondStep, value) {
  const halfway = firstStep(value);
  return secondStep(halfway);
}
const addTwo = (number) => number + 2;
const triple = (number) => number * 3;
console.log(runBoth(addTwo, triple, 5)); // Output: 21
// 5 + 2 is 7, then 7 x 3 is 21. Swap the two functions and you get 17 instead.

console.log("--- Task 11 ---");
// Task 11: Use a function to check if a number is even or odd and log the result.
// This time the function returns the answer and we do the logging outside it.
function evenOrOdd(number) {
  return number % 2 === 0 ? "even" : "odd";
}
console.log("12 is", evenOrOdd(12)); // Output: 12 is even
console.log("7 is", evenOrOdd(7));   // Output: 7 is odd

console.log("--- Task 12 ---");
// Task 12: Use a function to work out the square of a number and return it.
function floorArea(sideLength) {
  return sideLength * sideLength; // a square room is as wide as it is long
}
console.log("A 4 m square room has", floorArea(4), "square metres"); // Output: A 4 m square room has 16 square metres

console.log("--- Task 13 ---");
// Task 13: Use a function expression to join two strings and return the result.
const makeEmail = function (name, website) {
  return name + "@" + website;
};
console.log(makeEmail("asha", "example.com")); // Output: asha@example.com

console.log("--- Task 14 ---");
// Task 14: Use an arrow function to add two numbers and return the sum.
const basketTotal = (shoesPrice, shirtPrice) => shoesPrice + shirtPrice;
console.log("Basket total:", basketTotal(30, 12)); // Output: Basket total: 42

console.log("--- Task 15 ---");
// Task 15: A higher-order function that applies a given function several times.
// Unlike Task 9, each round feeds its answer into the next one.
function applyRepeatedly(change, startValue, times) {
  let value = startValue;
  for (let round = 1; round <= times; round++) {
    value = change(value);
  }
  return value;
}
const doubleIt = (number) => number * 2;
console.log("1 doubled 5 times is", applyRepeatedly(doubleIt, 1, 5)); // Output: 1 doubled 5 times is 32
