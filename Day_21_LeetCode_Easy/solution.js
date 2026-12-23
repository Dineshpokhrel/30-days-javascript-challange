// Day 21: LeetCode Easy

// Prints PASS or FAIL for one example, so every task below is easy to check.
function test(actual, expected) {
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(`${pass ? "PASS" : "FAIL"}: got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

console.log("--- Task 1 ---");
// Two Sum: find the two numbers that add up to target, and give back their indexes.
function twoSum(numbers, target) {
  const seen = {}; // each number we've passed, and the index we saw it at
  for (let i = 0; i < numbers.length; i++) {
    const partner = target - numbers[i]; // the number that would complete the pair
    if (seen[partner] !== undefined) {
      return [seen[partner], i];
    }
    seen[numbers[i]] = i;
  }
  return null; // no two numbers add up to target
}

test(twoSum([2, 7, 11, 15], 9), [0, 1]);
test(twoSum([3, 2, 4], 6), [1, 2]);
test(twoSum([3, 3], 6), [0, 1]);
test(twoSum([1, 2], 10), null);
// Output:
// PASS: got [0,1], expected [0,1]
// PASS: got [1,2], expected [1,2]
// PASS: got [0,1], expected [0,1]
// PASS: got null, expected null

console.log("--- Task 2 ---");
// Reverse Integer: 123 becomes 321, -123 becomes -321, and 120 becomes 21.
function reverseInteger(x) {
  const positive = x < 0 ? -x : x; // flip the digits without the minus sign
  const flipped = Number(String(positive).split("").reverse().join("")); // Number("021") is 21
  const result = x < 0 ? -flipped : flipped;

  // LeetCode's extra rule: the answer must fit in a 32-bit integer,
  // which runs from -2147483648 to 2147483647. If it doesn't, return 0.
  if (result > 2147483647 || result < -2147483648) return 0;
  return result;
}

test(reverseInteger(123), 321);
test(reverseInteger(-123), -321);
test(reverseInteger(120), 21);
// Output:
// PASS: got 321, expected 321
// PASS: got -321, expected -321
// PASS: got 21, expected 21

console.log("--- Task 3 ---");
// Palindrome Number: does the number read the same backwards?
function isPalindromeNumber(x) {
  if (x < 0) return false; // -121 backwards is 121-, so negatives never are
  const text = String(x);
  return text === text.split("").reverse().join("");
}

test(isPalindromeNumber(121), true);
test(isPalindromeNumber(-121), false);
test(isPalindromeNumber(10), false);
// Output:
// PASS: got true, expected true
// PASS: got false, expected false
// PASS: got false, expected false

console.log("--- Task 4 ---");
// Merge Two Sorted Lists, with linked lists made of { value, next } nodes (Day 17).

// Two helpers, so the tests can use plain arrays: [1, 2] becomes 1 -> 2 and back.
function toList(values) {
  let head = null;
  for (let i = values.length - 1; i >= 0; i--) {
    head = { value: values[i], next: head }; // build it backwards, adding each node in front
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

function mergeTwoLists(first, second) {
  // A placeholder node to hang the merged list on, so the first real node
  // doesn't need any special code. We skip it at the end.
  const start = { value: null, next: null };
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

  tail.next = first !== null ? first : second; // one list ran out, so attach the rest of the other
  return start.next;
}

test(toArray(mergeTwoLists(toList([1, 2, 4]), toList([1, 3, 4]))), [1, 1, 2, 3, 4, 4]);
test(toArray(mergeTwoLists(toList([]), toList([0]))), [0]);
test(toArray(mergeTwoLists(toList([]), toList([]))), []);
// Output:
// PASS: got [1,1,2,3,4,4], expected [1,1,2,3,4,4]
// PASS: got [0], expected [0]
// PASS: got [], expected []

console.log("--- Task 5 ---");
// Valid Parentheses: every opening bracket must be closed by the same kind, in the right order.
// A stack (Day 17) is perfect: the last bracket opened must be the first one closed.
function isValid(text) {
  const opensWith = { ")": "(", "]": "[", "}": "{" }; // each closing bracket and the opener it needs
  const open = [];

  for (const character of text) {
    if (character === "(" || character === "[" || character === "{") {
      open.push(character);
    } else if (opensWith[character] !== undefined) {
      if (open.pop() !== opensWith[character]) return false; // wrong kind, or nothing was open
    }
    // anything else, like letters and spaces, is ignored
  }
  return open.length === 0; // anything still open was never closed
}

test(isValid("()"), true);
test(isValid("()[]{}"), true);
test(isValid("(]"), false);
test(isValid("([)]"), false);
test(isValid("{[]}"), true);
// Output:
// PASS: got true, expected true
// PASS: got true, expected true
// PASS: got false, expected false
// PASS: got false, expected false
// PASS: got true, expected true

console.log("--- Task 6 ---");
// You have a 50 rupee gift card. Which two snacks use it up exactly?
const snacks = [
  { name: "samosa", price: 15 },
  { name: "lassi", price: 30 },
  { name: "chai", price: 10 },
  { name: "jalebi", price: 20 },
];
const prices = snacks.map((snack) => snack.price);
const [firstIndex, secondIndex] = twoSum(prices, 50);
console.log(`Buy the ${snacks[firstIndex].name} and the ${snacks[secondIndex].name}`); // Output: Buy the lassi and the jalebi
test(twoSum([-4, 9, 1, 5], 1), [0, 3]); // Output: PASS: got [0,3], expected [0,3]

console.log("--- Task 7 ---");
test(reverseInteger(0), 0);
test(reverseInteger(-120), -21);
test(reverseInteger(7), 7);
test(reverseInteger(1534236469), 0); // reversed it's 9646324351, too big for 32 bits
// Output:
// PASS: got 0, expected 0
// PASS: got -21, expected -21
// PASS: got 7, expected 7
// PASS: got 0, expected 0

console.log("--- Task 8 ---");
for (const year of [2002, 2020, 1991, 12321]) {
  console.log(`${year}: ${isPalindromeNumber(year) ? "palindrome" : "not a palindrome"}`);
}
// Output:
// 2002: palindrome
// 2020: not a palindrome
// 1991: palindrome
// 12321: palindrome
test(isPalindromeNumber(0), true); // Output: PASS: got true, expected true

console.log("--- Task 9 ---");
// Two teachers' sorted lists of exam scores, merged into one
const classA = toList([45, 70, 88]);
const classB = toList([52, 60, 91, 95]);
console.log(toArray(mergeTwoLists(classA, classB)).join(" -> ")); // Output: 45 -> 52 -> 60 -> 70 -> 88 -> 91 -> 95
test(toArray(mergeTwoLists(toList([5]), toList([1, 2, 3]))), [1, 2, 3, 5]); // Output: PASS: got [1,2,3,5], expected [1,2,3,5]

console.log("--- Task 10 ---");
test(isValid("(("), false); // never closed
test(isValid(")("), false); // closed before it was opened
test(isValid(""), true);    // nothing to close, so nothing wrong
// Output:
// PASS: got false, expected false
// PASS: got false, expected false
// PASS: got true, expected true

// Because it skips other characters, it can check the brackets in real code or maths too
console.log(isValid("if (scores[0] > 5) { win(); }")); // Output: true
console.log(isValid("(2 + 3] * 4"));                    // Output: false
