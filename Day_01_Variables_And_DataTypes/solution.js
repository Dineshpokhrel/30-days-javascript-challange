// Day 01: Variables and Data Types - solutions
// Run: node solution.js

console.log("--- Task 1 ---");
// Task 1: Declare a variable using var, assign it a number, and log it.
var temperature = 21;
console.log(temperature); // Output: 21

console.log("--- Task 2 ---");
// Task 2: Declare a variable using let, assign it a string, and log it.
let greeting = "Hello, JavaScript!";
console.log(greeting); // Output: Hello, JavaScript!

console.log("--- Task 3 ---");
// Task 3: Declare a variable using const, assign it a boolean, and log it.
const isHungry = true; // no quotes, or it would be the text "true"
console.log(isHungry); // Output: true

console.log("--- Task 4 ---");
// Task 4: Create variables of different types and log each one's type with typeof.
let price = 100;
let city = "London";
let isOpen = true;
let person = { name: "Asha", age: 25 };
let pets = ["cat", "dog", "fish"];
console.log(typeof price);  // Output: number
console.log(typeof city);   // Output: string
console.log(typeof isOpen); // Output: boolean
console.log(typeof person); // Output: object
console.log(typeof pets);   // Output: object
// Surprised by that last one? Arrays count as objects in JavaScript.

console.log("--- Task 5 ---");
// Task 5: Declare a variable using let, log its first value, reassign it, and log the new value.
let mood = "sleepy";
console.log(mood); // Output: sleepy
mood = "happy"; // we can swap it because we used let
console.log(mood); // Output: happy

console.log("--- Task 6 ---");
// Task 6: Try reassigning a const variable and read the error.
const birthday = "12 March";
console.log(birthday); // Output: 12 March
// Delete the first // on the next line and run the file again to see what happens.
// birthday = "13 March"; // TypeError: Assignment to constant variable.

console.log("--- Task 7 ---");
// Task 7: Declare variables of different types and log each one's value and type.
const userName = "Ravi";
const userAge = 30;
const isLoggedIn = false;
let lastLogin;
const favouriteFood = null;
const scores = [90, 85, 77];
console.log("Value:", userName, "Type:", typeof userName);           // Output: Value: Ravi Type: string
console.log("Value:", userAge, "Type:", typeof userAge);             // Output: Value: 30 Type: number
console.log("Value:", isLoggedIn, "Type:", typeof isLoggedIn);       // Output: Value: false Type: boolean
console.log("Value:", lastLogin, "Type:", typeof lastLogin);         // Output: Value: undefined Type: undefined
console.log("Value:", favouriteFood, "Type:", typeof favouriteFood); // Output: Value: null Type: object
console.log("Value:", scores, "Type:", typeof scores);               // Output: Value: [ 90, 85, 77 ] Type: object
// null says "object" because of an old bug in JavaScript that was never fixed.

console.log("--- Task 8 ---");
// Task 8: Show the difference between let and const when you reassign them.
let lives = 3;
lives = 2; // fine, it's a let
console.log("lives:", lives); // Output: lives: 2

const maxLives = 3;
// maxLives = 5; // TypeError: Assignment to constant variable.
console.log("maxLives:", maxLives); // Output: maxLives: 3
