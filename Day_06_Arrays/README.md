# Day 06: Arrays

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Create arrays, read items by index, and add or remove items
- Go through every item with a `for` loop or `forEach`
- Change, filter and total up arrays with `map`, `filter` and `reduce`

## Lesson

### Creating and reading arrays

An array is a numbered list kept in one variable. Counting starts at 0, and `.length` tells you how many items there are.
```js
const pets = ["cat", "dog", "fish"];
console.log(pets[0], pets.length);  // Output: cat 3
console.log(pets[pets.length - 1]); // Output: fish
```

### Adding and removing items

`push` adds to the end and `pop` takes from the end. `unshift` adds to the start and `shift` takes from the start.
```js
const queue = ["Asha", "Ravi"];
queue.push("Meera");  // joins at the back
queue.unshift("Sam"); // jumps in at the front
console.log(queue);   // Output: [ 'Sam', 'Asha', 'Ravi', 'Meera' ]
queue.shift();        // the first person gets served and leaves
queue.pop();          // the last person gives up waiting
console.log(queue);   // Output: [ 'Asha', 'Ravi' ]
```

### Looping over an array

Use a `for` loop when you want the index, or `forEach`, which runs a function once for every item.
```js
const snacks = ["chips", "nuts"];
for (let index = 0; index < snacks.length; index++) {
  console.log(index, snacks[index]);
}
snacks.forEach((snack) => console.log("Yum,", snack));
// Output:
// 0 chips
// 1 nuts
// Yum, chips
// Yum, nuts
```

### map, filter and reduce

`map` changes every item, `filter` keeps only the items that pass a test, and `reduce` boils the whole list down to one value. `map` and `filter` give you a new array and leave the original alone.
```js
const prices = [4, 10, 25];
console.log(prices.map((price) => price * 2));     // Output: [ 8, 20, 50 ]
console.log(prices.filter((price) => price < 20)); // Output: [ 4, 10 ]
// reduce carries a running total from item to item, starting at 0
console.log(prices.reduce((total, price) => total + price, 0)); // Output: 39
```

### Two-dimensional arrays

An array can hold other arrays, like the rows of a table. The first index picks the row and the second picks the spot in that row.
```js
const seats = [
  ["A1", "A2"],
  ["B1", "B2"],
];
console.log(seats[1][0]); // Output: B1
console.log(seats);       // Output: [ [ 'A1', 'A2' ], [ 'B1', 'B2' ] ]
```

## Watch out

- **`array[array.length]` is one past the end**, so you get `undefined`. The last item is `length - 1`.
  ```js
  const colors = ["red", "blue"];
  console.log(colors[colors.length]); // Output: undefined
  ```
- **`map` doesn't change the original array.** Save what it gives back, or it's lost.
  ```js
  const scores = [5, 8];
  scores.map((score) => score + 1); // makes a new array... and throws it away
  console.log(scores); // Output: [ 5, 8 ]
  ```
- **A `const` array can still change inside.** `const` only stops you putting a whole new array in the box.
  ```js
  const cart = ["milk"];
  cart.push("bread"); // fine, we're changing what's inside the box
  console.log(cart);  // Output: [ 'milk', 'bread' ]
  cart = ["eggs"];    // TypeError: Assignment to constant variable.
  ```

## Tasks

1. Create an array of the numbers 1 to 5 and log it.
2. Log the first and last items of the array.
3. Use `push` to add a number to the end of the array and log the updated array.
4. Use `pop` to remove the last item and log the updated array.
5. Use `shift` to remove the first item and log the updated array.
6. Use `unshift` to add a number to the start and log the updated array.
7. Use `map` to make a new array with every number doubled and log it.
8. Use `filter` to make a new array with only the even numbers and log it.
9. Use `reduce` to add up all the numbers and log the total.
10. Use a `for` loop to log every item in the array.
11. Use `forEach` to log every item in the array.
12. Create a two-dimensional array (a matrix) and log the whole thing.
13. Log one specific item from the two-dimensional array.
14. **Array changes script:** create an array, then add and remove items with `push`, `pop`, `shift` and `unshift`.
15. **Array transformation script:** use `map`, `filter` and `reduce` to change and total up some data.
16. **Array looping script:** go through an array with both a `for` loop and `forEach`, logging each item.
17. **Two-dimensional array script:** create a two-dimensional array and change some of its items.

Answers: [solution.js](solution.js)

## Quiz

1. In an array with 4 items, what's the index of the last one?
2. Which method adds an item to the start of an array?
3. What does `[1, 2, 3].filter((number) => number > 1)` give you?

<details><summary>Answers</summary>

1. `3`, because counting starts at 0.
2. `unshift`.
3. `[2, 3]`, because only 2 and 3 pass the test.

</details>

## Next

[Day 07: Objects](../Day_07_Objects/)
