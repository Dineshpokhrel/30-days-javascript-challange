// Day 08: ES6+ Features - solutions
// Run: node solution.js

console.log("--- Task 1 ---");
// Task 1: Use a template literal to build a string with a person's name and age in it.
const name = "Asha";
const age = 25;
const intro = `My name is ${name} and I am ${age} years old.`;
console.log(intro); // Output: My name is Asha and I am 25 years old.

console.log("--- Task 2 ---");
// Task 2: Create a multi-line string with a template literal.
// Every line break inside the backticks ends up in the string.
const shoppingNote = `Shopping list:
- milk
- bread`;
console.log(shoppingNote);
// Output:
// Shopping list:
// - milk
// - bread

console.log("--- Task 3 ---");
// Task 3: Use array destructuring to get the first and second items from an array of numbers.
const lapTimes = [58, 61, 64, 70];
const [fastest, secondFastest] = lapTimes; // the rest of the array is just ignored
console.log("Fastest:", fastest);              // Output: Fastest: 58
console.log("Second fastest:", secondFastest); // Output: Second fastest: 61

console.log("--- Task 4 ---");
// Task 4: Use object destructuring to get the title and author from a book object.
const book = { title: "The Hobbit", author: "J. R. R. Tolkien", year: 1937 };
const { title, author } = book;
console.log(title);  // Output: The Hobbit
console.log(author); // Output: J. R. R. Tolkien

console.log("--- Task 5 ---");
// Task 5: Use spread to make a new array with everything from an old one, plus more.
const starters = ["soup", "salad"];
const menu = [...starters, "pizza", "cake"];
console.log(menu); // Output: [ 'soup', 'salad', 'pizza', 'cake' ]
console.log(starters); // Output: [ 'soup', 'salad' ]
// The original is untouched, because spread copied its items into a brand new array.

console.log("--- Task 6 ---");
// Task 6: Use rest in a function that adds up any number of arguments.
function addUp(...numbers) {
  return numbers.reduce((total, number) => total + number, 0);
}
console.log(addUp(1, 2, 3));         // Output: 6
console.log(addUp(10, 20, 30, 40));  // Output: 100

console.log("--- Task 7 ---");
// Task 7: Return the product of two parameters, where the second defaults to 1.
function multiply(number, by = 1) { // times 1 leaves a number as it is, so it's a safe default
  return number * by;
}
console.log(multiply(5));    // Output: 5
console.log(multiply(5, 2)); // Output: 10

console.log("--- Task 8 ---");
// Task 8: Use enhanced object literals to create an object with properties and methods.
const username = "asha99";
const level = 7;
const player = {
  username, // the variable and the key share a name, so we only write it once
  level,
  levelUp() {
    this.level += 1;
    return `${this.username} reached level ${this.level}!`;
  },
};
console.log(player); // Output: { username: 'asha99', level: 7, levelUp: [Function: levelUp] }
console.log(player.levelUp()); // Output: asha99 reached level 8!

console.log("--- Task 9 ---");
// Task 9: Create an object with computed property names based on variables.
const setting = "darkMode";
const sizeWord = "Size";
const preferences = {
  [setting]: true,
  ["font" + sizeWord]: 16, // anything inside [ ] gets worked out first
};
console.log(preferences); // Output: { darkMode: true, fontSize: 16 }

console.log("--- Task 10 ---");
// Task 10: Log strings with variables dropped in, and a multi-line string.
const item = "pizza";
const price = 12;
const quantity = 2;
console.log(`${quantity} x ${item} costs ${price * quantity}`); // Output: 2 x pizza costs 24
const receipt = `Receipt
Item: ${item}
Total: ${price * quantity}`;
console.log(receipt);
// Output:
// Receipt
// Item: pizza
// Total: 24

console.log("--- Task 11 ---");
// Task 11: Use array and object destructuring to pull out values.
const [red, green, blue] = [255, 165, 0];
console.log(`Orange is rgb(${red}, ${green}, ${blue})`); // Output: Orange is rgb(255, 165, 0)
const place = { city: "Kathmandu", country: "Nepal", altitude: 1400 };
const { city, country } = place; // we only take the keys we want
console.log(`${city} is in ${country}`); // Output: Kathmandu is in Nepal

console.log("--- Task 12 ---");
// Task 12: Use spread to join arrays, and rest to handle any number of arguments.
const morning = ["run", "shower"];
const evening = ["read", "sleep"];
const today = [...morning, "work", ...evening];
console.log(today); // Output: [ 'run', 'shower', 'work', 'read', 'sleep' ]

function average(...scores) {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}
console.log(average(80, 90, 100)); // Output: 90

console.log("--- Task 13 ---");
// Task 13: Write a function with default parameters and call it with different arguments.
function makeCoffee(size = "medium", milk = "oat") {
  return `A ${size} coffee with ${milk} milk`;
}
console.log(makeCoffee());                  // Output: A medium coffee with oat milk
console.log(makeCoffee("large"));           // Output: A large coffee with oat milk
console.log(makeCoffee("small", "whole"));  // Output: A small coffee with whole milk
console.log(makeCoffee(undefined, "soy"));  // Output: A medium coffee with soy milk
// Passing undefined is how you skip the first one but still choose the second.

console.log("--- Task 14 ---");
// Task 14: Create an object with methods and computed property names.
const subject = "maths";
const report = {
  student: "Ravi",
  [subject + "Grade"]: "A", // becomes mathsGrade
  summary() {
    return `${this.student} got an ${this.mathsGrade} in ${subject}`;
  },
};
console.log(report); // Output: { student: 'Ravi', mathsGrade: 'A', summary: [Function: summary] }
console.log(report.summary()); // Output: Ravi got an A in maths
