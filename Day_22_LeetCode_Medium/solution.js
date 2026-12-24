// Day 22: LeetCode Medium

// Prints PASS or FAIL for one example (the same helper as Day 21)
function test(actual, expected) {
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(`${pass ? "PASS" : "FAIL"}: got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// Linked list helpers from Day 21: [2, 4, 3] becomes 2 -> 4 -> 3 and back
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
// Add Two Numbers: the digits are stored backwards, so 342 is 2 -> 4 -> 3.
// That's handy: we add from the ones place first, just like on paper.
function addTwoNumbers(first, second) {
  const start = { value: null, next: null }; // placeholder to hang the answer on
  let tail = start;
  let carry = 0;

  // keep going while either list has digits left, or there's still a carry
  while (first !== null || second !== null || carry > 0) {
    const digitA = first !== null ? first.value : 0; // a list that ran out counts as 0
    const digitB = second !== null ? second.value : 0;
    const sum = digitA + digitB + carry;

    tail.next = { value: sum % 10, next: null }; // keep the last digit
    tail = tail.next;
    carry = Math.floor(sum / 10);                // carry the rest

    if (first !== null) first = first.next;
    if (second !== null) second = second.next;
  }
  return start.next;
}

test(toArray(addTwoNumbers(toList([2, 4, 3]), toList([5, 6, 4]))), [7, 0, 8]); // 342 + 465 = 807
test(toArray(addTwoNumbers(toList([0]), toList([0]))), [0]);
test(toArray(addTwoNumbers(toList([9, 9, 9]), toList([1]))), [0, 0, 0, 1]); // 999 + 1 = 1000
// Output:
// PASS: got [7,0,8], expected [7,0,8]
// PASS: got [0], expected [0]
// PASS: got [0,0,0,1], expected [0,0,0,1]

console.log("--- Task 2 ---");
// Longest Substring Without Repeating Characters, with a sliding window.
// The window runs from start to end and never holds the same character twice.
function lengthOfLongestSubstring(text) {
  const lastSeen = {}; // each character, and the last index we saw it at
  let start = 0;
  let longest = 0;

  for (let end = 0; end < text.length; end++) {
    const character = text[end];
    // Already inside the window? Move start just past the old copy.
    if (lastSeen[character] !== undefined && lastSeen[character] >= start) {
      start = lastSeen[character] + 1;
    }
    lastSeen[character] = end;
    longest = Math.max(longest, end - start + 1);
  }
  return longest;
}

test(lengthOfLongestSubstring("abcabcbb"), 3); // "abc"
test(lengthOfLongestSubstring("bbbbb"), 1);    // "b"
test(lengthOfLongestSubstring("pwwkew"), 3);   // "wke"
test(lengthOfLongestSubstring(""), 0);
// Output:
// PASS: got 3, expected 3
// PASS: got 1, expected 1
// PASS: got 3, expected 3
// PASS: got 0, expected 0

console.log("--- Task 3 ---");
// Container With Most Water, with two pointers.
// Water held = the shorter line's height x the distance between the lines.
function maxArea(heights) {
  let left = 0;
  let right = heights.length - 1;
  let most = 0;

  while (left < right) {
    const water = Math.min(heights[left], heights[right]) * (right - left);
    most = Math.max(most, water);
    // The shorter line limits the water, so it's the one worth replacing
    if (heights[left] < heights[right]) {
      left++;
    } else {
      right--;
    }
  }
  return most;
}

test(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49); // the 8 and the 7: 7 high x 7 apart
test(maxArea([1, 1]), 1);
// Output:
// PASS: got 49, expected 49
// PASS: got 1, expected 1

console.log("--- Task 4 ---");
// 3Sum: sort, fix the first number, then find the other two with two pointers.
function threeSum(numbers) {
  const sorted = [...numbers].sort((a, b) => a - b); // a sorted copy, so the original stays the same
  const groups = [];

  for (let i = 0; i < sorted.length - 2; i++) {
    if (i > 0 && sorted[i] === sorted[i - 1]) continue; // same first number as last time, skip it

    let left = i + 1;
    let right = sorted.length - 1;
    while (left < right) {
      const total = sorted[i] + sorted[left] + sorted[right];
      if (total < 0) {
        left++;  // too small, so use a bigger number
      } else if (total > 0) {
        right--; // too big, so use a smaller number
      } else {
        groups.push([sorted[i], sorted[left], sorted[right]]);
        left++;
        right--;
        while (left < right && sorted[left] === sorted[left - 1]) left++; // skip repeats
      }
    }
  }
  return groups;
}

test(threeSum([-1, 0, 1, 2, -1, -4]), [[-1, -1, 2], [-1, 0, 1]]);
test(threeSum([]), []);
test(threeSum([0]), []);
// Output:
// PASS: got [[-1,-1,2],[-1,0,1]], expected [[-1,-1,2],[-1,0,1]]
// PASS: got [], expected []
// PASS: got [], expected []

console.log("--- Task 5 ---");
// Group Anagrams: anagrams have the same letters, so their sorted letters make a shared key.
function groupAnagrams(words) {
  const groups = {};
  for (const word of words) {
    const key = word.split("").sort().join(""); // "eat", "tea" and "ate" all become "aet"
    if (groups[key] === undefined) groups[key] = [];
    groups[key].push(word);
  }
  return Object.values(groups);
}

test(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]), [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]);
test(groupAnagrams([""]), [[""]]);
test(groupAnagrams(["a"]), [["a"]]);
// Output:
// PASS: got [["eat","tea","ate"],["tan","nat"],["bat"]], expected [["eat","tea","ate"],["tan","nat"],["bat"]]
// PASS: got [[""]], expected [[""]]
// PASS: got [["a"]], expected [["a"]]

console.log("--- Task 6 ---");
// Why bother adding digit by digit? JavaScript numbers lose accuracy past about 16 digits.
console.log(12345678901234567890 + 1); // Output: 12345678901234567000

// Adding digit by digit has no limit. Numbers go in and out as text.
function addBigNumbers(a, b) {
  const listA = toList(a.split("").reverse().map((digit) => Number(digit)));
  const listB = toList(b.split("").reverse().map((digit) => Number(digit)));
  return toArray(addTwoNumbers(listA, listB)).reverse().join("");
}

console.log(addBigNumbers("12345678901234567890", "1")); // Output: 12345678901234567891
test(addBigNumbers("999999999999999999999", "1"), "1000000000000000000000"); // Output: PASS: got "1000000000000000000000", expected "1000000000000000000000"

console.log("--- Task 7 ---");
test(lengthOfLongestSubstring("dvdf"), 3); // "vdf"
test(lengthOfLongestSubstring("abba"), 2); // the old "a" is outside the window by then, so start mustn't jump back
test(lengthOfLongestSubstring(" "), 1);    // a space is a character too
// Output:
// PASS: got 3, expected 3
// PASS: got 2, expected 2
// PASS: got 1, expected 1

console.log("--- Task 8 ---");
// Fence posts of different heights: which two hold the biggest puddle between them?
const fencePosts = [4, 3, 2, 1, 4];
console.log(`Most water: ${maxArea(fencePosts)}`); // Output: Most water: 16
test(maxArea([1, 2, 1]), 2); // Output: PASS: got 2, expected 2

console.log("--- Task 9 ---");
const temperatures = [-2, 0, 1, 1, 2];
test(threeSum(temperatures), [[-2, 0, 2], [-2, 1, 1]]);
test(threeSum([0, 0, 0, 0]), [[0, 0, 0]]); // lots of zeros, but only one unique group
test(temperatures, [-2, 0, 1, 1, 2]);      // the original array wasn't changed
// Output:
// PASS: got [[-2,0,2],[-2,1,1]], expected [[-2,0,2],[-2,1,1]]
// PASS: got [[0,0,0]], expected [[0,0,0]]
// PASS: got [-2,0,1,1,2], expected [-2,0,1,1,2]

console.log("--- Task 10 ---");
const wordGame = ["listen", "google", "silent", "act", "enlist", "cat"];
console.log(groupAnagrams(wordGame)); // Output: [ [ 'listen', 'silent', 'enlist' ], [ 'google' ], [ 'act', 'cat' ] ]
test(groupAnagrams(["abc", "bca", "xyz"]), [["abc", "bca"], ["xyz"]]); // Output: PASS: got [["abc","bca"],["xyz"]], expected [["abc","bca"],["xyz"]]
