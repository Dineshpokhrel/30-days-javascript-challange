# Day 21: LeetCode Easy

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- A simple plan for solving coding puzzles like the ones on [LeetCode](https://leetcode.com/problemset/)
- Test your answer with small examples, including the tricky edge cases
- Speed things up by remembering what you've already seen

## Lesson

### A plan for any puzzle

1. Read the problem and write down two or three small examples, with the answers you expect.
2. Think about the edge cases: an empty input, a single item, negative numbers, zero.
3. Write the simplest solution that works, even if it's slow.
4. Test it with your examples. Then, if you need to, make it faster.

### Test with small examples

A tiny test helper prints PASS or FAIL for each example, so you can see at a glance what works. `JSON.stringify` (Day 20) turns arrays into text, so two arrays with the same items count as equal.
```js
function test(actual, expected) {
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(`${pass ? "PASS" : "FAIL"}: got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

const double = (n) => n * 2;
test(double(4), 8);
test(double(0), 1);
// Output:
// PASS: got 8, expected 8
// FAIL: got 0, expected 1
```

### Remember what you've seen

The simple way to find a pair is to check every item against every other item. For 1,000 items, that's about 500,000 checks. Using an object as a notebook of what you've already seen gets it done in one pass.
```js
// Is there a pair that adds up to 10?
const numbers = [3, 8, 4, 6];
const seen = {};
for (const number of numbers) {
  const partner = 10 - number;
  if (seen[partner] !== undefined) {
    console.log(`${partner} + ${number} = 10`); // Output: 4 + 6 = 10
  }
  seen[number] = true;
}
```

### Numbers and strings

Some number puzzles are easier with text. `String(n)` turns a number into text, `split("")` cuts the text into an array of characters, `reverse()` flips the array, and `join("")` glues it back together.
```js
const digits = String(1234).split(""); // [ '1', '2', '3', '4' ]
console.log(digits.reverse().join(""));  // Output: 4321
console.log(Number("0021"));             // Output: 21
```

## Watch out

- **Index 0 is falsy.** Check for `undefined`, not just truthiness, or the first item gets missed.
  ```js
  const seenAt = { 7: 0 }; // we saw 7 at index 0
  console.log(seenAt[7] ? "found" : "missing");              // Output: missing
  console.log(seenAt[7] !== undefined ? "found" : "missing"); // Output: found
  ```
- **`reverse()` changes the original array**, just like `sort()`.
  ```js
  const letters = ["a", "b", "c"];
  letters.reverse();
  console.log(letters); // Output: [ 'c', 'b', 'a' ]
  ```

## Tasks

1. **Two Sum:** write a function that takes an array of numbers and a target, and returns the indexes of the two numbers that add up to the target. Log the indexes for a few test cases.
2. **Reverse Integer:** write a function that takes an integer and returns it with its digits reversed. Handle edge cases like negative numbers and numbers that end in zero. Log the results for a few test cases.
3. **Palindrome Number:** write a function that takes an integer and returns `true` if it reads the same backwards, and `false` if it doesn't. Log the results for a few test cases, including negative numbers.
4. **Merge Two Sorted Lists:** write a function that takes two sorted linked lists and merges them into one sorted list. Make a few test lists and log the merged list.
5. **Valid Parentheses:** write a function that takes a string of the characters `(`, `)`, `[`, `]`, `{` and `}`, and works out whether it's valid. It's valid if every opening bracket is closed by the same kind of bracket, in the right order. Log the results for a few test cases.
6. **Two Sum script:** use your Two Sum function on a new problem and log the indexes of the two numbers.
7. **Reverse Integer script:** use your reverse function on more numbers, including the edge cases.
8. **Palindrome Number script:** use your palindrome function on more numbers and log the results.
9. **Merge Two Sorted Lists script:** merge some new sorted linked lists and log the merged list.
10. **Valid Parentheses script:** check some new strings of brackets and log the results.

You can also solve each one on LeetCode itself: search for its name in the [problem list](https://leetcode.com/problemset/).

Answers: [solution.js](solution.js)

## Quiz

1. Why write examples with their expected answers before you start coding?
2. In Two Sum, why is `seen[partner] !== undefined` safer than `if (seen[partner])`?
3. What should `isValid("(]")` return, and why?

<details><summary>Answers</summary>

1. They show whether you understood the problem, and they become your tests once the code is written.
2. `seen[partner]` can be `0`, the first index, and `0` is falsy. The `if` would wrongly say the partner hasn't been seen.
3. `false`. The `(` is closed by a `]`, which is the wrong kind of bracket.

</details>

## Next

[Day 22: LeetCode Medium](../Day_22_LeetCode_Medium/)
