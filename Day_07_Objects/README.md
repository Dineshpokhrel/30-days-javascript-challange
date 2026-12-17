# Day 07: Objects

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Create objects, and read, change and add their values
- Give objects methods, and use `this` inside them
- Dig into nested objects and loop over an object's keys and values

## Lesson

### Creating and reading objects

An object keeps related values together, each under a name called a key. Read a value with a dot, or with square brackets when the key is stored in a variable.
```js
const dog = { name: "Biscuit", age: 3 };
console.log(dog.name);      // Output: Biscuit
const whichKey = "age";
console.log(dog[whichKey]); // Output: 3
dog.age = 4;                // happy birthday, Biscuit
dog.breed = "beagle";       // a key that doesn't exist yet gets added
console.log(dog);           // Output: { name: 'Biscuit', age: 4, breed: 'beagle' }
```

### Methods and this

A function stored in an object is called a method. Inside a method, `this` means the object the method belongs to.
```js
const counter = {
  count: 0,
  addOne: function () {
    this.count += 1; // this is the counter object itself
  },
};
counter.addOne();
counter.addOne();
console.log(counter.count); // Output: 2
```

### Nested objects

Objects can hold other objects and arrays. Chain the dots and indexes to dig in, one step at a time.
```js
const school = {
  name: "Hilltop School",
  address: { city: "Leeds" },
  students: [{ name: "Asha" }, { name: "Ravi" }],
};
console.log(school.address.city);     // Output: Leeds
console.log(school.students[1].name); // Output: Ravi
```

### Looping over an object

`for...in` goes through every key in an object. `Object.keys` and `Object.values` give you the keys or the values as an array.
```js
const scores = { maths: 90, art: 75 };
for (let subject in scores) {
  console.log(subject, scores[subject]);
}
console.log(Object.keys(scores), Object.values(scores));
// Output:
// maths 90
// art 75
// [ 'maths', 'art' ] [ 90, 75 ]
```

## Watch out

- **A dot can't use a variable.** `prices.fruit` looks for a key actually called "fruit". Use `prices[fruit]`.
  ```js
  const prices = { apple: 1, pear: 2 };
  const fruit = "pear";
  console.log(prices.fruit, prices[fruit]); // Output: undefined 2
  ```
- **Arrow functions don't get their own `this`**, so don't use them for methods that need it.
  ```js
  const cat = {
    name: "Tom",
    greet: () => "Meow, I'm " + this.name,
  };
  console.log(cat.greet()); // Output: Meow, I'm undefined
  ```
- **`=` doesn't copy an object.** It just gives the same object a second name, so a change through one name shows up in both.
  ```js
  const original = { color: "red" };
  const copy = original;
  copy.color = "blue";
  console.log(original.color); // Output: blue
  ```

## Tasks

1. Create an object for a book with keys like `title`, `author` and `year`, and log it.
2. Log the book's title and author.
3. Add a method to the book that returns its title and author as one string, and log the result of calling it.
4. Add a method to the book that takes a year and updates the book's `year`, then log the updated book.
5. Create a library object with a `name` and `books` (an array of book objects), and log it.
6. Log the library's name and the title of every book in it.
7. Add a method to the book that uses `this` to return its title and year, and log the result of calling it.
8. Use a `for...in` loop to log every key of the book and its value.
9. Use `Object.keys` and `Object.values` to log all the keys and values of the book.
10. **Book script:** create a book object, give it methods, and log its keys and what the methods return.
11. **Library script:** create a library object holding an array of book objects, and log the library's details.
12. **Object looping script:** go through an object's keys with `for...in`, and with `Object.keys` and `Object.values`.

Answers: [solution.js](solution.js)

## Quiz

1. What are two ways to read the `title` of a `book` object?
2. Inside a method, what does `this` mean?
3. What does `Object.keys({ red: 1, blue: 2 })` give you?

<details><summary>Answers</summary>

1. `book.title` and `book["title"]`.
2. The object the method belongs to, which is the one before the dot when you call it.
3. `[ 'red', 'blue' ]`.

</details>

## Next

[Day 08: ES6+ Features](../Day_08_ES6+Features/)
