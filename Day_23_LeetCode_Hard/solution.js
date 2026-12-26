// Day 23: LeetCode Hard (optional stretch day)
// Each problem has the idea in plain words, a slow version when it helps, then a better one.

// Prints PASS or FAIL for one example (the same helper as Day 21)
function test(actual, expected) {
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(`${pass ? "PASS" : "FAIL"}: got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// Linked list helpers from Day 21: [1, 4, 5] becomes 1 -> 4 -> 5 and back
function toList(values) {
  let head = null;
  for (let i = values.length - 1; i >= 0; i--) {
    head = { value: values[i], next: head };
  }
  return head;
}

function toArray(list) {
  const values = [];
  let current = list;
  while (current !== null) {
    values.push(current.value);
    current = current.next;
  }
  return values;
}

console.log("--- Task 1 ---");
// Median of Two Sorted Arrays
// The idea: the median is the middle number once everything is in order
// (or the average of the two middle ones, when the count is even).

// Slow but simple: merge both arrays (like Day 18), then read the middle. About m + n steps.
function medianSlow(a, b) {
  const all = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    // take from a while b has run out, or a's next number is the smaller one
    if (j === b.length || (i < a.length && a[i] <= b[j])) {
      all.push(a[i]);
      i++;
    } else {
      all.push(b[j]);
      j++;
    }
  }
  const middle = Math.floor(all.length / 2);
  if (all.length % 2 === 1) return all[middle];
  return (all[middle - 1] + all[middle]) / 2;
}

// Better: we never need the whole merged array, only a cut that splits everything
// into a smaller half and a bigger half. Binary search (Day 18) for where to cut
// the shorter array, and the cut in the other array follows from it.
function findMedian(a, b) {
  if (a.length > b.length) return findMedian(b, a); // always search the shorter one

  const total = a.length + b.length;
  if (total === 0) return null; // no numbers, so no median
  const leftSize = Math.floor((total + 1) / 2); // how many numbers belong in the smaller half

  let low = 0;
  let high = a.length;
  while (low <= high) {
    const cutA = Math.floor((low + high) / 2); // take this many from a...
    const cutB = leftSize - cutA;              // ...and the rest of the smaller half from b

    // The numbers on each side of both cuts. Past either end, use Infinity as a stand-in.
    const aLeft = cutA === 0 ? -Infinity : a[cutA - 1];
    const aRight = cutA === a.length ? Infinity : a[cutA];
    const bLeft = cutB === 0 ? -Infinity : b[cutB - 1];
    const bRight = cutB === b.length ? Infinity : b[cutB];

    if (aLeft <= bRight && bLeft <= aRight) {
      // A good cut: everything on the left is no bigger than anything on the right.
      if (total % 2 === 1) return Math.max(aLeft, bLeft);
      return (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2;
    }
    if (aLeft > bRight) {
      high = cutA - 1; // took too many from a
    } else {
      low = cutA + 1;  // took too few from a
    }
  }
}

test(medianSlow([1, 3], [2]), 2);
test(findMedian([1, 3], [2]), 2);
test(findMedian([1, 2], [3, 4]), 2.5);
test(findMedian([], [1]), 1);
test(findMedian([0, 0], [0, 0]), 0);
// Output:
// PASS: got 2, expected 2
// PASS: got 2, expected 2
// PASS: got 2.5, expected 2.5
// PASS: got 1, expected 1
// PASS: got 0, expected 0

console.log("--- Task 2 ---");
// Merge k Sorted Lists
// The idea: we already know how to merge two sorted lists (Day 21).

function mergeTwoLists(first, second) {
  const start = { value: null, next: null }; // placeholder to hang the result on
  let tail = start;
  while (first !== null && second !== null) {
    if (first.value <= second.value) {
      tail.next = first;
      first = first.next;
    } else {
      tail.next = second;
      second = second.next;
    }
    tail = tail.next;
  }
  tail.next = first !== null ? first : second;
  return start.next;
}

// Slow but simple: pour every value into one array, sort it, and build a new list.
function mergeKListsSlow(lists) {
  const values = [];
  for (const list of lists) {
    values.push(...toArray(list));
  }
  return toList(values.sort((a, b) => a - b));
}

// Better: divide and conquer, like a knockout tournament. Merge the lists in pairs,
// then merge the results in pairs, until one list is left. Each value only
// takes part in a few rounds, instead of being compared against everything.
function mergeKLists(lists) {
  if (lists.length === 0) return null;

  let round = lists;
  while (round.length > 1) {
    const winners = [];
    for (let i = 0; i < round.length; i += 2) {
      const partner = i + 1 < round.length ? round[i + 1] : null; // an odd one out merges with nothing
      winners.push(mergeTwoLists(round[i], partner));
    }
    round = winners;
  }
  return round[0];
}

test(toArray(mergeKListsSlow([toList([1, 4, 5]), toList([1, 3, 4]), toList([2, 6])])), [1, 1, 2, 3, 4, 4, 5, 6]);
test(toArray(mergeKLists([toList([1, 4, 5]), toList([1, 3, 4]), toList([2, 6])])), [1, 1, 2, 3, 4, 4, 5, 6]);
test(toArray(mergeKLists([])), []);
test(toArray(mergeKLists([toList([])])), []);
// Output:
// PASS: got [1,1,2,3,4,4,5,6], expected [1,1,2,3,4,4,5,6]
// PASS: got [1,1,2,3,4,4,5,6], expected [1,1,2,3,4,4,5,6]
// PASS: got [], expected []
// PASS: got [], expected []

console.log("--- Task 3 ---");
// Trapping Rain Water
// The idea: water above a bar rises to the shorter of the tallest bar on its left
// and the tallest bar on its right. Whatever is above the bar itself is water.

// Slow but simple: for every bar, look all the way left and all the way right. About n x n steps.
function trapSlow(heights) {
  let water = 0;
  for (let i = 0; i < heights.length; i++) {
    let tallestLeft = 0;
    for (let j = 0; j <= i; j++) tallestLeft = Math.max(tallestLeft, heights[j]);
    let tallestRight = 0;
    for (let j = i; j < heights.length; j++) tallestRight = Math.max(tallestRight, heights[j]);
    water += Math.min(tallestLeft, tallestRight) - heights[i];
  }
  return water;
}

// Better: two pointers (Day 22), keeping the tallest bar seen so far from each side.
// Whichever side is shorter right now is the one whose water level we already know:
// the other side is guaranteed to have a wall at least that tall.
function trap(heights) {
  let left = 0;
  let right = heights.length - 1;
  let tallestLeft = 0;
  let tallestRight = 0;
  let water = 0;

  while (left < right) {
    if (heights[left] < heights[right]) {
      tallestLeft = Math.max(tallestLeft, heights[left]);
      water += tallestLeft - heights[left];
      left++;
    } else {
      tallestRight = Math.max(tallestRight, heights[right]);
      water += tallestRight - heights[right];
      right--;
    }
  }
  return water;
}

test(trapSlow([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]), 6);
test(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]), 6);
test(trap([]), 0);
test(trap([3]), 0);
// Output:
// PASS: got 6, expected 6
// PASS: got 6, expected 6
// PASS: got 0, expected 0
// PASS: got 0, expected 0

console.log("--- Task 4 ---");
// N-Queens
// The idea: every row needs exactly one queen. So go row by row, and in each row try
// every column that isn't under attack. If a row has no safe column, backtrack:
// take back the last queen and try her next column.
// (Checking every possible board instead would mean 16,777,216 boards for n = 8.)

// Draws a solution as text, one string per row: [1, 3, 0, 2] becomes ".Q..", "...Q" and so on
function drawBoard(queenColumns) {
  const n = queenColumns.length;
  const rows = [];
  for (const queenColumn of queenColumns) {
    let line = "";
    for (let column = 0; column < n; column++) {
      line += column === queenColumn ? "Q" : ".";
    }
    rows.push(line);
  }
  return rows;
}

function solveNQueens(n) {
  const solutions = [];
  const queenColumns = []; // queenColumns[row] is the column of the queen in that row
  const usedColumns = {};
  const usedDown = {}; // diagonals going down to the right: every square on one has the same row - column
  const usedUp = {};   // diagonals going up to the right: every square on one has the same row + column

  function placeQueen(row) {
    if (row === n) {
      solutions.push(drawBoard(queenColumns)); // every row has a queen, so this is a solution
      return;
    }
    for (let column = 0; column < n; column++) {
      if (usedColumns[column] || usedDown[row - column] || usedUp[row + column]) continue; // under attack

      // make the choice
      queenColumns.push(column);
      usedColumns[column] = true;
      usedDown[row - column] = true;
      usedUp[row + column] = true;

      placeQueen(row + 1); // go deeper

      // undo it, so the next column gets a clean try
      queenColumns.pop();
      usedColumns[column] = false;
      usedDown[row - column] = false;
      usedUp[row + column] = false;
    }
  }

  placeQueen(0);
  return solutions;
}

test(solveNQueens(4), [[".Q..", "...Q", "Q...", "..Q."], ["..Q.", "Q...", "...Q", ".Q.."]]);
test(solveNQueens(1), [["Q"]]);
test(solveNQueens(3), []); // too small: no way to fit 3 queens safely
// Output:
// PASS: got [[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]], expected [[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]
// PASS: got [["Q"]], expected [["Q"]]
// PASS: got [], expected []

console.log("--- Task 5 ---");
// Word Ladder
// The idea: think of every word as a place, with a path between two words that differ
// by one letter. The shortest ladder is the shortest route, and breadth-first search
// (Day 17) finds shortest routes: it checks everything 1 step away, then 2 steps, and so on.

function differsByOneLetter(a, b) {
  let differences = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) differences++;
  }
  return differences === 1;
}

// Slow but simple: to find a word's neighbours, compare it with every word in the dictionary.
function ladderLengthSlow(beginWord, endWord, wordList) {
  const steps = {}; // each word we've reached, and how many words long the ladder to it is
  steps[beginWord] = 1;
  const queue = [beginWord];

  while (queue.length > 0) {
    const word = queue.shift();
    if (word === endWord) return steps[word];
    for (const next of wordList) {
      if (steps[next] === undefined && differsByOneLetter(word, next)) {
        steps[next] = steps[word] + 1;
        queue.push(next);
      }
    }
  }
  return 0; // no ladder reaches the end word
}

// Better: group the dictionary by pattern first (the grouping trick from Day 22).
// "hot" belongs to the groups "*ot", "h*t" and "ho*". Two words are neighbours
// exactly when they share a group, so we look them up instead of comparing everything.
function makePatternGroups(words) {
  const groups = {};
  for (const word of words) {
    for (let i = 0; i < word.length; i++) {
      const pattern = word.slice(0, i) + "*" + word.slice(i + 1);
      if (groups[pattern] === undefined) groups[pattern] = [];
      groups[pattern].push(word);
    }
  }
  return groups;
}

// Gives back the whole ladder, like ["hit", "hot", ...], or [] if there isn't one.
function shortestLadder(beginWord, endWord, wordList) {
  const groups = makePatternGroups(wordList);
  const cameFrom = {}; // each word we've reached, and the word we reached it from
  cameFrom[beginWord] = null;
  const queue = [beginWord];

  while (queue.length > 0) {
    const word = queue.shift();
    if (word === endWord) {
      // walk back from the end to the start, then flip it round
      const ladder = [];
      let current = word;
      while (current !== null) {
        ladder.push(current);
        current = cameFrom[current];
      }
      return ladder.reverse();
    }
    for (let i = 0; i < word.length; i++) {
      const pattern = word.slice(0, i) + "*" + word.slice(i + 1);
      for (const next of groups[pattern] || []) {
        if (cameFrom[next] === undefined) {
          cameFrom[next] = word;
          queue.push(next);
        }
      }
    }
  }
  return [];
}

// LeetCode only wants the length: the number of words in the ladder (0 if there's none)
function ladderLength(beginWord, endWord, wordList) {
  return shortestLadder(beginWord, endWord, wordList).length;
}

const dictionary = ["hot", "dot", "dog", "lot", "log", "cog"];
test(ladderLengthSlow("hit", "cog", dictionary), 5);
test(ladderLength("hit", "cog", dictionary), 5);
test(ladderLength("hit", "cog", ["hot", "dot", "dog", "lot", "log"]), 0); // "cog" isn't in the dictionary
// Output:
// PASS: got 5, expected 5
// PASS: got 5, expected 5
// PASS: got 0, expected 0

console.log("--- Task 6 ---");
// Two classes' sorted test scores: what's the middle score overall?
const morningClass = [52, 67, 71, 88];
const eveningClass = [45, 60, 79, 91, 95];
console.log(`Median score: ${findMedian(morningClass, eveningClass)}`); // Output: Median score: 71
test(findMedian([2], []), 2);
test(findMedian([1, 2, 3, 4, 5, 6], [100]), 4); // check the fast one against the slow one too
test(medianSlow([1, 2, 3, 4, 5, 6], [100]), 4);
// Output:
// PASS: got 2, expected 2
// PASS: got 4, expected 4
// PASS: got 4, expected 4

console.log("--- Task 7 ---");
// Three shops' sorted delivery times (in minutes), merged into one schedule
const shopA = toList([5, 20, 45]);
const shopB = toList([10, 15]);
const shopC = toList([1, 30, 60]);
const shopD = toList([25]);
console.log(toArray(mergeKLists([shopA, shopB, shopC, shopD])).join(" -> ")); // Output: 1 -> 5 -> 10 -> 15 -> 20 -> 25 -> 30 -> 45 -> 60
test(toArray(mergeKLists([toList([]), toList([2]), toList([])])), [2]); // Output: PASS: got [2], expected [2]

console.log("--- Task 8 ---");
test(trap([4, 2, 0, 3, 2, 5]), 9);
test(trapSlow([4, 2, 0, 3, 2, 5]), 9);
test(trap([5, 4, 3, 2, 1]), 0); // only goes downhill, so the water all runs off
// Output:
// PASS: got 9, expected 9
// PASS: got 9, expected 9
// PASS: got 0, expected 0

console.log("--- Task 9 ---");
const fourQueens = solveNQueens(4);
for (const solution of fourQueens) {
  console.log(solution.join("\n"));
  console.log(""); // a blank line between boards
}
// Output:
// .Q..
// ...Q
// Q...
// ..Q.
//
// ..Q.
// Q...
// ...Q
// .Q..
//

for (const n of [5, 6, 8]) {
  console.log(`${n} queens: ${solveNQueens(n).length} solutions`);
}
// Output:
// 5 queens: 10 solutions
// 6 queens: 4 solutions
// 8 queens: 92 solutions

console.log("--- Task 10 ---");
console.log(shortestLadder("hit", "cog", dictionary).join(" -> ")); // Output: hit -> hot -> dot -> dog -> cog

const animals = ["cot", "cog", "dog", "dot", "cut"];
console.log(shortestLadder("cat", "dog", animals).join(" -> ")); // Output: cat -> cot -> dot -> dog
test(shortestLadder("cat", "fox", animals), []); // Output: PASS: got [], expected []
