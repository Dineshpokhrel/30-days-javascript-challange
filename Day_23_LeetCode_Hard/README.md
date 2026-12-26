# Day 23: LeetCode Hard

> **Optional stretch day.** These puzzles are hard, even for working programmers. Read them, try one or two, and skip to Day 24 whenever you like. You can always come back later.

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Get a slow answer first, then make it faster
- Backtracking: try a choice, go deeper, and undo it if it leads nowhere
- Divide and conquer, and `Infinity` as a stand-in value

## Lesson

### Slow first, then faster

Hard problems usually have an easy slow answer. Write that first: it shows you understand the problem, and it lets you test the fast version against it. Then ask what work the slow version repeats, and how to avoid it.
```js
// Slow but clearly right: check every pair (about n x n steps)
function hasDuplicateSlow(list) {
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (list[i] === list[j]) return true;
    }
  }
  return false;
}

// Faster: remember what we've seen (one pass, from Day 21)
function hasDuplicate(list) {
  const seen = {};
  for (const item of list) {
    if (seen[item]) return true;
    seen[item] = true;
  }
  return false;
}

console.log(hasDuplicateSlow([3, 1, 4, 1]), hasDuplicate([3, 1, 4, 1])); // Output: true true
```

### Backtracking

Backtracking explores every possible choice with recursion (Day 16). Make a choice, recurse to make the next one, then undo the choice so you can try the next option. It's how you'd solve a maze: walk, hit a dead end, step back.
```js
// Every way to pick 2 different letters from "abc", in order
const picked = [];
function pickLetters() {
  if (picked.length === 2) {
    console.log(picked.join(""));
    return;
  }
  for (const letter of ["a", "b", "c"]) {
    if (picked.includes(letter)) continue; // already used
    picked.push(letter); // make a choice
    pickLetters();       // go deeper
    picked.pop();        // undo it, then try the next letter
  }
}
pickLetters();
// Output:
// ab
// ac
// ba
// bc
// ca
// cb
```

### Divide and conquer

Split a big job into halves, solve each half, and combine the answers. Merge sort works like this, and so does a knockout tournament: pair everyone up, play, and repeat with the winners.
```js
let players = ["Asha", "Ravi", "Meera", "Kiran", "Dev"];
let round = 1;
while (players.length > 1) {
  const winners = [];
  for (let i = 0; i < players.length; i += 2) {
    winners.push(players[i]); // first of each pair wins, or plays alone if there's no partner
  }
  console.log(`Round ${round}: ${winners.join(", ")}`);
  players = winners;
  round++;
}
// Output:
// Round 1: Asha, Meera, Dev
// Round 2: Asha, Dev
// Round 3: Asha
```

### Infinity as a stand-in

`Infinity` is a number bigger than every other number, and `-Infinity` is smaller than every other. They make handy stand-ins for "nothing here" in comparisons, because they always lose (or win) without special code.
```js
console.log(Math.max(-Infinity, 5)); // Output: 5
console.log(Math.min(Infinity, 5));  // Output: 5
console.log(1000000 < Infinity);    // Output: true
```

## Watch out

- **Forgetting to undo a choice** in backtracking. Without `pop`, the first choices never leave, so you only find one answer.
  ```js
  const chosen = [];
  function choose() {
    if (chosen.length === 2) {
      console.log(chosen.join(""));
      return;
    }
    for (const letter of ["a", "b", "c"]) {
      if (chosen.includes(letter)) continue;
      chosen.push(letter);
      choose(); // no pop afterwards!
    }
  }
  choose(); // Output: ab
  ```
- **An even count has two middles.** The median is the average of both, not just one of them.
  ```js
  const middleFour = [1, 2, 3, 4];
  console.log(middleFour[Math.floor(middleFour.length / 2)]); // Output: 3
  console.log((middleFour[1] + middleFour[2]) / 2);           // Output: 2.5
  ```

## Tasks

1. **Median of Two Sorted Arrays:** write a function that takes two sorted arrays of whole numbers and returns their median. Log the median for a few test cases, including edge cases.
2. **Merge k Sorted Lists:** write a function that merges an array of `k` sorted linked lists into one sorted list. Log the merged list for a few test cases.
3. **Trapping Rain Water:** write a function that works out how much rain water is trapped between the bars of an elevation map. Log the amount for a few test cases.
4. **N-Queens:** write a function that places `n` queens on an `n` x `n` chessboard so that no two can attack each other, and returns every different solution. Log the solutions for a few test cases.
5. **Word Ladder:** write a function that finds the length of the shortest chain of words from a start word to an end word, changing one letter at a time, where every word must be in a given dictionary. Log the length for a few test cases.
6. **Median of Two Sorted Arrays script:** use your median function on new arrays and log the results.
7. **Merge k Sorted Lists script:** merge some new sorted linked lists and log the merged list.
8. **Trapping Rain Water script:** work out the trapped rain water for new elevation maps and log the results.
9. **N-Queens script:** solve N-Queens and log the different solutions.
10. **Word Ladder script:** find the shortest chain of words itself, not just its length, and log it.

You can also solve each one on LeetCode itself: search for its name in the [problem list](https://leetcode.com/problemset/).

Answers: [solution.js](solution.js)

## Quiz

1. Why write a slow solution first when you know it's too slow?
2. In backtracking, what goes wrong if you forget to undo a choice?
3. Why is the median of `[1, 2]` and `[3, 4]` equal to 2.5?

<details><summary>Answers</summary>

1. It's easier to get right, it proves you understand the problem, and you can test the fast version against it.
2. The old choice stays in place, so the search can't try the other options, and you miss answers.
3. Together they make `[1, 2, 3, 4]`, an even count, so the median is the average of the two middle numbers: (2 + 3) / 2.

</details>

## Next

[Day 24: Project 1: Weather App](../Day_24_Project_1_Weather_App/)
