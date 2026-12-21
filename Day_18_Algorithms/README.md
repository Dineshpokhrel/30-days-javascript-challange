# Day 18: Algorithms

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Sort an array yourself with bubble sort, selection sort and quicksort
- Find things with linear search and binary search
- Solve string and array puzzles, and build answers up with dynamic programming

## Lesson

### What an algorithm is

An algorithm is a step-by-step recipe for solving a problem. Lots of them need to swap two items in an array. Destructuring from Day 08 does it in one line.
```js
const cards = [7, 2];
[cards[0], cards[1]] = [cards[1], cards[0]];
console.log(cards); // Output: [ 2, 7 ]
```

### Sorting

Bubble sort walks along the array, comparing neighbours and swapping any pair that's in the wrong order. After one walk the biggest value has "bubbled" to the end. Repeat the walk and the whole array ends up sorted.
```js
const heights = [160, 150, 170, 140];
for (let i = 0; i < heights.length - 1; i++) {
  if (heights[i] > heights[i + 1]) {
    [heights[i], heights[i + 1]] = [heights[i + 1], heights[i]];
  }
}
console.log(heights); // Output: [ 150, 160, 140, 170 ]
```

### Searching

Linear search checks every item in turn and works on any array. Binary search, from Day 16, needs a sorted array but halves it at each step. In 1,000 sorted items, it needs at most 10 looks, not 1,000.
```js
function linearSearch(list, target) {
  for (let i = 0; i < list.length; i++) {
    if (list[i] === target) return i;
  }
  return -1; // -1 means "not found"
}

const drinks = ["tea", "coffee", "juice"];
console.log(linearSearch(drinks, "juice")); // Output: 2
console.log(linearSearch(drinks, "milk"));  // Output: -1
```

### Counting with an object

To count things, use an object as a tally sheet. The thing you're counting is the key and its count is the value.
```js
const counts = {};
for (const letter of "banana") {
  if (counts[letter] === undefined) counts[letter] = 0; // first time we see it
  counts[letter]++;
}
console.log(counts); // Output: { b: 1, a: 3, n: 2 }
```

### Dynamic programming

Dynamic programming solves a big problem by solving the small ones first and saving each answer in a table. Day 16's recursive `fibonacci(40)` makes hundreds of millions of calls. This table version just does 39 additions.
```js
const fib = [0, 1];
for (let n = 2; n <= 40; n++) {
  fib[n] = fib[n - 1] + fib[n - 2]; // uses two answers we already have
}
console.log(fib[10]); // Output: 55
console.log(fib[40]); // Output: 102334155
```

## Watch out

- **The built-in `sort()` sorts numbers as text**, so `"10"` comes before `"9"`. Pass a compare function to sort them as numbers.
  ```js
  console.log([10, 9, 1].sort());                // Output: [ 1, 10, 9 ]
  console.log([10, 9, 1].sort((a, b) => a - b)); // Output: [ 1, 9, 10 ]
  ```
- **`sort()` changes the original array.** Copy it first with `[...scores]` if you still need the old order.
  ```js
  const scores = [30, 10, 20];
  const sorted = scores.sort((a, b) => a - b);
  console.log(scores); // Output: [ 10, 20, 30 ]
  ```

## Tasks

1. Write bubble sort to sort an array of numbers from smallest to largest. Log the sorted array.
2. Write selection sort to sort an array of numbers from smallest to largest. Log the sorted array.
3. Write quicksort to sort an array of numbers from smallest to largest. Log the sorted array.
4. Write linear search to find a target value in an array. Log the index of the target.
5. Write binary search to find a target value in a sorted array. Log the index of the target.
6. Write a function that counts how many times each character appears in a string. Log the counts.
7. Write a function that finds the longest part of a string with no repeated characters. Log its length.
8. Write a function that rotates an array by `k` positions. Log the rotated array.
9. Write a function that merges two sorted arrays into one sorted array. Log the merged array.
10. *(Optional)* Calculate Fibonacci numbers with dynamic programming. Log the numbers.
11. *(Optional)* Solve the knapsack problem with dynamic programming. Log the highest value you can carry.
12. **Sorting algorithm script:** use bubble sort, selection sort and quicksort to sort arrays.
13. **Searching algorithm script:** use linear search and binary search to find values in arrays.
14. **String algorithm script:** count how often each character appears, and find the longest part with no repeated characters.
15. **Array algorithm script:** rotate arrays and merge sorted arrays.
16. **Dynamic programming script** *(optional)*: solve Fibonacci and the knapsack problem with dynamic programming.

Answers: [solution.js](solution.js)

## Quiz

1. Why does binary search only work on a sorted array?
2. What does `[3, 20, 100].sort()` give you, and why?
3. Why is the table version of Fibonacci so much faster than the recursive one?

<details><summary>Answers</summary>

1. It checks the middle item and throws away the half that can't hold the target. That only makes sense if smaller values are on one side and bigger values on the other.
2. `[ 100, 20, 3 ]`. Without a compare function, `sort()` compares them as text, and `"1"` comes before `"2"`, which comes before `"3"`.
3. Each Fibonacci number is worked out once and saved. The recursive version works out the same small numbers again and again.

</details>

## Next

[Day 19: Regular Expressions](../Day_19_Regular_Expressions/)
