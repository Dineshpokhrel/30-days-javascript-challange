// Day 07: Objects - solutions
// Run: node solution.js
// Tasks 1 to 9 all build on the same book object.

console.log("--- Task 1 ---");
// Task 1: Create an object for a book with a title, author and year, and log it.
const book = { title: "Matilda", author: "Roald Dahl", year: 1988 };
console.log(book); // Output: { title: 'Matilda', author: 'Roald Dahl', year: 1988 }

console.log("--- Task 2 ---");
// Task 2: Log the book's title and author.
console.log("Title:", book.title);   // Output: Title: Matilda
console.log("Author:", book.author); // Output: Author: Roald Dahl

console.log("--- Task 3 ---");
// Task 3: Add a method that returns the title and author as one string.
book.describe = function () {
  return this.title + " by " + this.author;
};
console.log(book.describe()); // Output: Matilda by Roald Dahl

console.log("--- Task 4 ---");
// Task 4: Add a method that takes a year and updates the book's year, then log the book.
book.setYear = function (newYear) {
  this.year = newYear;
};
book.setYear(2016); // a shiny new edition
console.log(book);
// Methods show up as [Function (anonymous)]. That's just Node saying "there's a function here".
// Output:
// {
//   title: 'Matilda',
//   author: 'Roald Dahl',
//   year: 2016,
//   describe: [Function (anonymous)],
//   setYear: [Function (anonymous)]
// }

console.log("--- Task 5 ---");
// Task 5: Create a library object with a name and an array of book objects, and log it.
const library = {
  name: "Riverside Library",
  books: [
    { title: "Matilda", author: "Roald Dahl" },
    { title: "The Hobbit", author: "J. R. R. Tolkien" },
    { title: "Wonder", author: "R. J. Palacio" },
  ],
};
console.log(library);
// Output:
// {
//   name: 'Riverside Library',
//   books: [
//     { title: 'Matilda', author: 'Roald Dahl' },
//     { title: 'The Hobbit', author: 'J. R. R. Tolkien' },
//     { title: 'Wonder', author: 'R. J. Palacio' }
//   ]
// }

console.log("--- Task 6 ---");
// Task 6: Log the library's name and the title of every book in it.
console.log(library.name); // Output: Riverside Library
// books is an array, so the forEach from Day 06 works here.
library.books.forEach((libraryBook) => console.log("-", libraryBook.title));
// Output:
// - Matilda
// - The Hobbit
// - Wonder

console.log("--- Task 7 ---");
// Task 7: Add a method that uses this to return the title and year.
book.titleAndYear = function () {
  return this.title + " (" + this.year + ")"; // this is book, so we get the updated year
};
console.log(book.titleAndYear()); // Output: Matilda (2016)

console.log("--- Task 8 ---");
// Task 8: Use for...in to log every key of the book and its value.
for (let key in book) {
  console.log(key + ":", book[key]); // book.key would look for a key called "key"
}
// Output:
// title: Matilda
// author: Roald Dahl
// year: 2016
// describe: [Function (anonymous)]
// setYear: [Function (anonymous)]
// titleAndYear: [Function (anonymous)]

console.log("--- Task 9 ---");
// Task 9: Use Object.keys and Object.values to log all the keys and values.
console.log(Object.keys(book));
console.log(Object.values(book));
// Output:
// [ 'title', 'author', 'year', 'describe', 'setYear', 'titleAndYear' ]
// [
//   'Matilda',
//   'Roald Dahl',
//   2016,
//   [Function (anonymous)],
//   [Function (anonymous)],
//   [Function (anonymous)]
// ]

console.log("--- Task 10 ---");
// Task 10: Create a book with methods, and log its keys and what the methods return.
// This time the methods go straight into the object when we create it.
const novel = {
  title: "Charlotte's Web",
  author: "E. B. White",
  year: 1952,
  describe: function () {
    return this.title + " by " + this.author;
  },
  isOlderThan: function (otherYear) {
    return this.year < otherYear; // an earlier year means an older book
  },
};
console.log(Object.keys(novel)); // Output: [ 'title', 'author', 'year', 'describe', 'isOlderThan' ]
console.log(novel.describe()); // Output: Charlotte's Web by E. B. White
console.log("Older than 2000?", novel.isOlderThan(2000)); // Output: Older than 2000? true

console.log("--- Task 11 ---");
// Task 11: Create a library holding an array of books, and log the library's details.
const schoolLibrary = {
  name: "Hilltop School Library",
  openDays: ["Mon", "Wed", "Fri"],
  books: [
    { title: "Holes", author: "Louis Sachar", copies: 3 },
    { title: "Coraline", author: "Neil Gaiman", copies: 2 },
  ],
};
console.log(schoolLibrary.name, "is open on", schoolLibrary.openDays.join(", "));
console.log("Number of different books:", schoolLibrary.books.length);
schoolLibrary.books.forEach((libraryBook) => {
  console.log(libraryBook.title, "by", libraryBook.author, "-", libraryBook.copies, "copies");
});
// Output:
// Hilltop School Library is open on Mon, Wed, Fri
// Number of different books: 2
// Holes by Louis Sachar - 3 copies
// Coraline by Neil Gaiman - 2 copies

console.log("--- Task 12 ---");
// Task 12: Go through an object's keys with for...in, then with Object.keys and Object.values.
const pancakes = { eggs: 2, milk: "300 ml", flour: "100 g" };
for (let ingredient in pancakes) {
  console.log(ingredient, "->", pancakes[ingredient]);
}
console.log("We need:", Object.keys(pancakes));
console.log("Amounts:", Object.values(pancakes));
// Output:
// eggs -> 2
// milk -> 300 ml
// flour -> 100 g
// We need: [ 'eggs', 'milk', 'flour' ]
// Amounts: [ 2, '300 ml', '100 g' ]
