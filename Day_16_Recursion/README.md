# Day 16: Recursion

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- What recursion is: a function that calls itself
- Why every recursive function needs a base case to stop
- Use recursion on numbers, lists, strings and trees

## Lesson

### A function that calls itself

A recursive function solves a big problem by calling itself on a smaller one. The **base case** is the moment it stops. Without one, it would keep going forever.
```js
function countdown(n) {
  if (n === 0) {
    console.log("Liftoff!"); // base case: stop here
    return;
  }
  console.log(n);
  countdown(n - 1); // the same job, one step smaller
}

countdown(3);
// Output:
// 3
// 2
// 1
// Liftoff!
```

### Building up an answer

Each call can `return` a value, and the call before it uses that value to finish its own job. 4! (four factorial) is 4 × 3 × 2 × 1.
```js
function factorial(n) {
  if (n === 1) return 1;      // base case
  return n * factorial(n - 1); // 4 * 3!, then 3 * 2!, then 2 * 1!
}

console.log(factorial(4)); // Output: 24
```

### Lists and strings

`slice(1)` gives you everything except the first item, for arrays and strings alike. So "the first item, plus the rest of the list" is a natural recursive step. An empty list is the base case.
```js
console.log([5, 10, 20].slice(1)); // Output: [ 10, 20 ]
console.log("hello".slice(1));     // Output: ello

function addUp(numbers) {
  if (numbers.length === 0) return 0;
  return numbers[0] + addUp(numbers.slice(1));
}

console.log(addUp([5, 10, 20])); // Output: 35
```

### Trees

Some data branches, like folders inside folders. Recursion fits well, because each branch looks just like a smaller tree.
```js
const myFiles = {
  name: "Documents",
  files: 2,
  folders: [
    { name: "Photos", files: 30, folders: [] },
    { name: "School", files: 5, folders: [{ name: "Maths", files: 8, folders: [] }] },
  ],
};

function countFiles(folder) {
  let total = folder.files;
  for (const inner of folder.folders) {
    total += countFiles(inner); // each inner folder is a smaller tree
  }
  return total;
}

console.log(countFiles(myFiles)); // Output: 45
```

## Watch out

- **No base case means it never stops.** JavaScript gives up once too many calls pile up.
  ```js
  function countdown(n) {
    return countdown(n - 1); // nothing ever says stop
  }
  // countdown(3); // RangeError: Maximum call stack size exceeded
  ```
- **Forgetting `return` on the recursive call** throws its answer away.
  ```js
  function addUp(numbers) {
    if (numbers.length === 0) return 0;
    numbers[0] + addUp(numbers.slice(1)); // works it out, then drops it
  }
  console.log(addUp([1, 2, 3])); // Output: undefined
  ```

## Tasks

1. Write a recursive function that calculates the factorial of a number. Log the result for a few test cases.
2. Write a recursive function that calculates the nth Fibonacci number. Log the result for a few test cases.
3. Write a recursive function that finds the sum of all the elements in an array. Log the result for a few test cases.
4. Write a recursive function that finds the largest element in an array. Log the result for a few test cases.
5. Write a recursive function that reverses a string. Log the result for a few test cases.
6. Write a recursive function that checks whether a string is a palindrome. Log the result for a few test cases.
7. Write a recursive function that does a binary search on a sorted array. Log the index of the target element for a few test cases.
8. Write a recursive function that counts how many times a target element appears in an array. Log the result for a few test cases.
9. *(Optional)* Write a recursive function that does an in-order traversal of a binary tree. Log the nodes as they're visited.
10. *(Optional)* Write a recursive function that calculates the depth of a binary tree. Log the result for a few test cases.
11. **Factorial and Fibonacci script:** write recursive functions that calculate factorials and Fibonacci numbers.
12. **Array recursion script:** write recursive functions that find the sum and the largest element of an array.
13. **String recursion script:** write recursive functions that reverse a string and check whether a string is a palindrome.
14. **Recursive search script:** write recursive functions for binary search and for counting how often an element appears in an array.
15. **Tree traversal script** *(optional)*: write recursive functions for in-order traversal and depth of a binary tree.

Answers: [solution.js](solution.js)

## Quiz

1. What is a base case, and what happens without one?
2. What does `[7, 8, 9].slice(1)` give you?
3. In `factorial`, why is it `return n * factorial(n - 1)` and not just `n * factorial(n - 1)`?

<details><summary>Answers</summary>

1. It's the case simple enough to answer straight away, where the function stops calling itself. Without one, you get `RangeError: Maximum call stack size exceeded`.
2. `[ 8, 9 ]`, everything except the first item.
3. Without `return`, the answer is worked out and then thrown away, and the function gives back `undefined`.

</details>

## Next

[Day 17: Data Structures](../Day_17_Data_Structures/)
