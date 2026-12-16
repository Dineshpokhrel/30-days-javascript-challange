// Day 06: Arrays - solutions
// Run: node solution.js
// Tasks 1 to 11 all share the same numbers array, so each task picks up where the last one left off.

console.log("--- Task 1 ---");
// Task 1: Create an array of the numbers 1 to 5 and log it.
const numbers = [1, 2, 3, 4, 5];
console.log(numbers); // Output: [ 1, 2, 3, 4, 5 ]

console.log("--- Task 2 ---");
// Task 2: Log the first and last items of the array.
console.log("First:", numbers[0]); // Output: First: 1
console.log("Last:", numbers[numbers.length - 1]); // Output: Last: 5
// length - 1 still works if the array grows, so we don't have to change the code.

console.log("--- Task 3 ---");
// Task 3: Use push to add a number to the end and log the updated array.
numbers.push(6);
console.log(numbers); // Output: [ 1, 2, 3, 4, 5, 6 ]

console.log("--- Task 4 ---");
// Task 4: Use pop to remove the last item and log the updated array.
numbers.pop();
console.log(numbers); // Output: [ 1, 2, 3, 4, 5 ]

console.log("--- Task 5 ---");
// Task 5: Use shift to remove the first item and log the updated array.
numbers.shift();
console.log(numbers); // Output: [ 2, 3, 4, 5 ]

console.log("--- Task 6 ---");
// Task 6: Use unshift to add a number to the start and log the updated array.
numbers.unshift(1); // puts the 1 back where it was
console.log(numbers); // Output: [ 1, 2, 3, 4, 5 ]

console.log("--- Task 7 ---");
// Task 7: Use map to make a new array with every number doubled.
const doubled = numbers.map((number) => number * 2);
console.log(doubled); // Output: [ 2, 4, 6, 8, 10 ]

console.log("--- Task 8 ---");
// Task 8: Use filter to make a new array with only the even numbers.
const evens = numbers.filter((number) => number % 2 === 0); // nothing left over means even
console.log(evens); // Output: [ 2, 4 ]

console.log("--- Task 9 ---");
// Task 9: Use reduce to add up all the numbers.
// runningTotal starts at 0, then each number gets added on in turn.
const total = numbers.reduce((runningTotal, number) => runningTotal + number, 0);
console.log("Total:", total); // Output: Total: 15

console.log("--- Task 10 ---");
// Task 10: Use a for loop to log every item.
for (let index = 0; index < numbers.length; index++) {
  console.log(numbers[index]);
}
// Output:
// 1
// 2
// 3
// 4
// 5

console.log("--- Task 11 ---");
// Task 11: Use forEach to log every item.
numbers.forEach((number) => console.log(number));
// Output:
// 1
// 2
// 3
// 4
// 5

console.log("--- Task 12 ---");
// Task 12: Create a two-dimensional array (a matrix) and log the whole thing.
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
console.log(matrix); // Output: [ [ 1, 2, 3 ], [ 4, 5, 6 ], [ 7, 8, 9 ] ]

console.log("--- Task 13 ---");
// Task 13: Log one specific item from the two-dimensional array.
console.log("Middle:", matrix[1][1]); // Output: Middle: 5
// [1] picks the second row, then [1] picks the second number in that row.

console.log("--- Task 14 ---");
// Task 14: Create an array, then add and remove items with push, pop, shift and unshift.
const shoppingList = ["bread", "milk"];
shoppingList.push("eggs");
console.log("Added eggs:", shoppingList); // Output: Added eggs: [ 'bread', 'milk', 'eggs' ]
shoppingList.unshift("coffee"); // the most important thing goes at the top
console.log("Added coffee:", shoppingList); // Output: Added coffee: [ 'coffee', 'bread', 'milk', 'eggs' ]
shoppingList.pop();
console.log("Got the eggs:", shoppingList); // Output: Got the eggs: [ 'coffee', 'bread', 'milk' ]
shoppingList.shift();
console.log("Got the coffee:", shoppingList); // Output: Got the coffee: [ 'bread', 'milk' ]

console.log("--- Task 15 ---");
// Task 15: Use map, filter and reduce to change and total up some data.
const testScores = [72, 45, 90, 58];
const curved = testScores.map((score) => score + 5); // the test was hard, so everyone gets 5 extra
console.log("Curved:", curved); // Output: Curved: [ 77, 50, 95, 63 ]
const passing = curved.filter((score) => score >= 60);
console.log("Passed:", passing); // Output: Passed: [ 77, 95, 63 ]
const sumOfScores = curved.reduce((sum, score) => sum + score, 0);
console.log("Average:", sumOfScores / curved.length); // Output: Average: 71.25

console.log("--- Task 16 ---");
// Task 16: Go through an array with both a for loop and forEach, logging each item.
const planets = ["Mercury", "Venus", "Earth"];
for (let index = 0; index < planets.length; index++) {
  console.log("Planet", index + 1, "is", planets[index]); // + 1 because people count from 1
}
planets.forEach((planet) => console.log("Hello,", planet));
// Output:
// Planet 1 is Mercury
// Planet 2 is Venus
// Planet 3 is Earth
// Hello, Mercury
// Hello, Venus
// Hello, Earth

console.log("--- Task 17 ---");
// Task 17: Create a two-dimensional array and change some of its items.
const board = [
  ["-", "-", "-"],
  ["-", "-", "-"],
  ["-", "-", "-"],
];
board[1][1] = "X"; // X takes the middle
board[0][2] = "O"; // O takes the top right corner
// join glues a row's items into one string, with a space between each one.
board.forEach((row) => console.log(row.join(" ")));
// Output:
// - - O
// - X -
// - - -
