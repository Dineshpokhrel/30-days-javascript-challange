// solution.mjs
// Day 13: Modules - solutions
// Run: node solution.mjs
//
// The .mjs ending tells Node this file is a module, so it can use import and export.
// In a module, all the imports go at the top. Each one says which task it's for.

import { add } from "./add.mjs";                           // Task 1
import person from "./person.mjs";                         // Task 2
import { multiply, divide, average } from "./utilities.mjs"; // Task 3
import calculateChange from "./change.mjs";                 // Task 4
import * as circle from "./circle.mjs";                     // Task 5
import { extname, basename } from "node:path";              // Task 6 (built into Node, nothing to install)
import greetEveryone, { sayHello, languages } from "./greetings.mjs"; // Tasks 9 and 10

console.log("--- Task 1 ---");
// Task 1: Create a module that exports a function to add two numbers, then use it here.
console.log("2 + 3 =", add(2, 3)); // Output: 2 + 3 = 5

console.log("--- Task 2 ---");
// Task 2: Create a module that exports a person object with properties and methods, then use it here.
console.log(person.greet());        // Output: Hi, I'm Asha and I'm 25
console.log(person.haveBirthday()); // Output: Happy birthday! Asha is now 26

console.log("--- Task 3 ---");
// Task 3: Create a module with several named exports, then import and use them.
console.log("4 x 5 =", multiply(4, 5));          // Output: 4 x 5 = 20
console.log("Average:", average(70, 80, 90));    // Output: Average: 80
try {
  console.log("10 / 0 =", divide(10, 0));
} catch (error) {
  console.log("Divide said:", error.message); // Output: Divide said: Can't divide by zero
}

console.log("--- Task 4 ---");
// Task 4: Create a module with one default export, then import and use it.
// A default import has no { }, and we could have called it anything we liked.
console.log("Change from 20:", calculateChange(20, 13)); // Output: Change from 20: 7

console.log("--- Task 5 ---");
// Task 5: Import a whole module of constants and functions as one object.
// Everything from circle.mjs now lives on the circle object, so you can see where it came from.
console.log("PI is", circle.PI); // Output: PI is 3.14159
console.log(`Area of a 10 ${circle.UNIT} circle:`, circle.area(10)); // Output: Area of a 10 cm circle: 314.159
console.log("All the way round:", circle.circumference(10), circle.UNIT); // Output: All the way round: 62.8318 cm

console.log("--- Task 6 ---");
// Task 6: Install a third-party module (like lodash) with npm, then import and use one of its functions.
// Installing needs a package.json and the internet, and this course runs without either.
// So the npm version is below in comments, and here's a module that comes with Node:
console.log(extname("holiday-photo.jpg"));           // Output: .jpg
console.log(basename("photos/holiday-photo.jpg")); // Output: holiday-photo.jpg
//
// To try lodash, make a new folder of your own and run these in the terminal there:
//   npm init -y
//   npm install lodash
// Then, in a file called try-lodash.mjs in that folder:
//   import { chunk } from "lodash"; // no ./ because it comes from npm, not from your own files
//   console.log(chunk([1, 2, 3, 4, 5], 2)); // [ [ 1, 2 ], [ 3, 4 ], [ 5 ] ]

console.log("--- Task 7 ---");
// Task 7: Install axios with npm, then use it to make a network request.
// In your own folder: npm install axios. Then:
//   import axios from "axios";
//   const response = await axios.get("https://jsonplaceholder.typicode.com/todos/1");
//   console.log(response.data.title);
// Day 11's fetch does the same job without installing anything.
console.log("Task 7 needs npm and the internet, so it's in the comments"); // Output: Task 7 needs npm and the internet, so it's in the comments

console.log("--- Task 8 ---");
// Task 8 (optional): Use a bundler to join several files into one.
// A bundler follows your imports and glues every file into a single file, which is handy for websites.
// In your own folder, with esbuild (a fast, simple bundler):
//   npm install esbuild
//   npx esbuild solution.mjs --bundle --outfile=bundle.js
// bundle.js then holds this file and everything it imports, and runs on its own with node bundle.js.
console.log("Task 8 is optional and needs npm, so it's in the comments"); // Output: Task 8 is optional and needs npm, so it's in the comments

console.log("--- Task 9 ---");
// Task 9: Create a module that exports a function, and import it in another script.
console.log(sayHello("Ravi")); // Output: Hello, Ravi!

console.log("--- Task 10 ---");
// Task 10: Show named and default exports being used together.
// The default comes first with no { }, then the named ones go inside { }.
console.log(greetEveryone(["Asha", "Meera"])); // Output: Hello, Asha! Hello, Meera!
console.log("We speak:", languages.join(", ")); // Output: We speak: English, Nepali, Spanish

console.log("--- Task 11 ---");
// Task 11: Install third-party modules like lodash and axios, and use them.
// Same as Tasks 6 and 7: follow the npm steps in their comments, in a folder of your own.
console.log("See Tasks 6 and 7 for the npm steps"); // Output: See Tasks 6 and 7 for the npm steps

console.log("--- Task 12 ---");
// Task 12 (optional): Bundle files with a module bundler.
// Same as Task 8: follow the esbuild steps in its comments.
console.log("See Task 8 for the bundling steps"); // Output: See Task 8 for the bundling steps
