# Day 22: LeetCode Medium

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Two pointers: walk in from both ends of an array at once
- Sliding window: a stretch of the input that grows and shrinks as you go
- Grouping with a key, and adding numbers digit by digit with a carry

## Lesson

### Two pointers

Put one pointer at the start of a sorted array and one at the end. If the pair is too small, move the left one up. If it's too big, move the right one down. You check each item at most once, instead of every pair.
```js
// Do two numbers in this sorted list add up to 12?
const sortedPrices = [2, 4, 7, 8, 11];
let left = 0;
let right = sortedPrices.length - 1;
while (left < right) {
  const total = sortedPrices[left] + sortedPrices[right];
  if (total === 12) break;
  if (total < 12) left++;
  else right--;
}
console.log(`${sortedPrices[left]} + ${sortedPrices[right]}`); // Output: 4 + 8
```

### Sliding window

A window is a stretch of the input from `start` to `end`. Push `end` forward one step at a time, and pull `start` forward whenever the window breaks a rule. `Math.max(a, b)` gives the bigger of two numbers, and `Math.min(a, b)` the smaller.
```js
// The longest run of days with no rain (0 means no rain)
const rain = [0, 0, 3, 0, 0, 0, 1, 0];
let start = 0;
let longest = 0;
for (let end = 0; end < rain.length; end++) {
  if (rain[end] > 0) start = end + 1; // a rainy day breaks the run, so start again after it
  longest = Math.max(longest, end - start + 1);
}
console.log(longest); // Output: 3
```

### Grouping with a key

To put similar things together, make a key that's the same for every member of a group. Then keep an object that maps each key to its group. `Object.values` (Day 07) gives you all the groups at the end.
```js
const words = ["apple", "bus", "avocado", "bike", "car"];
const byFirstLetter = {};
for (const word of words) {
  const key = word[0];
  if (byFirstLetter[key] === undefined) byFirstLetter[key] = [];
  byFirstLetter[key].push(word);
}
console.log(Object.values(byFirstLetter)); // Output: [ [ 'apple', 'avocado' ], [ 'bus', 'bike' ], [ 'car' ] ]
```

### Adding with a carry

Adding long numbers digit by digit works just like on paper: add the two digits plus the carry, keep the last digit, and carry the rest. `% 10` gives the last digit, and `Math.floor(sum / 10)` gives the carry.
```js
const sum = 7 + 8 + 1; // two digits plus a carry of 1
console.log(sum % 10);             // Output: 6
console.log(Math.floor(sum / 10)); // Output: 1
```

## Watch out

- **Use `left < right`, not `<=`.** With `<=` the two pointers can land on the same item and count it twice.
  ```js
  const nums = [1, 5, 9];
  let left = 1;
  let right = 1; // both pointers on the 5
  console.log(left <= right ? nums[left] + nums[right] : "stop"); // Output: 10
  console.log(left < right ? nums[left] + nums[right] : "stop");  // Output: stop
  ```
- **Repeated numbers give repeated answers.** After sorting, repeats sit side by side, so skip an item that's the same as the one before it.
  ```js
  const sortedNums = [1, 1, 2];
  for (let i = 0; i < sortedNums.length; i++) {
    if (i > 0 && sortedNums[i] === sortedNums[i - 1]) continue;
    console.log(sortedNums[i]);
  }
  // Output:
  // 1
  // 2
  ```

## Tasks

1. **Add Two Numbers:** write a function that takes two non-empty linked lists that stand for two non-negative whole numbers. The digits are stored in reverse order, one digit per node. Add the two numbers and return the sum as a linked list. Make a few test lists and log the sum.
2. **Longest Substring Without Repeating Characters:** write a function that takes a string and returns the length of the longest part with no repeated characters. Log the length for a few test cases, including edge cases.
3. **Container With Most Water:** write a function that takes an array of non-negative whole numbers, each one the height of a line. Find the two lines that, together with the floor, hold the most water. Log the most water for a few test cases.
4. **3Sum:** write a function that takes an array of whole numbers and finds every unique group of three that adds up to zero. Log the groups for a few test cases, including edge cases.
5. **Group Anagrams:** write a function that takes an array of strings and groups the anagrams (words with the same letters) together. Log the groups for a few test cases.
6. **Add Two Numbers script:** use your function on new numbers and log the sum.
7. **Longest Substring script:** use your function on new strings and log the lengths.
8. **Container With Most Water script:** use your function on new heights and log the most water.
9. **3Sum script:** use your function on new arrays and log the groups of three.
10. **Group Anagrams script:** use your function on new words and log the groups.

You can also solve each one on LeetCode itself: search for its name in the [problem list](https://leetcode.com/problemset/).

Answers: [solution.js](solution.js)

## Quiz

1. In Container With Most Water, why do you move the pointer at the shorter line?
2. What key puts "listen" and "silent" in the same group?
3. Why is 3Sum easier after sorting the array?

<details><summary>Answers</summary>

1. The water level is set by the shorter line. Moving the taller one can only make the container narrower without raising the level, so only moving the shorter one has any chance of doing better.
2. Their letters sorted: both become `"eilnst"`.
3. Sorting lets you use two pointers for the last two numbers, and it puts repeated numbers side by side so they're easy to skip.

</details>

## Next

[Day 23: LeetCode Hard](../Day_23_LeetCode_Hard/)
