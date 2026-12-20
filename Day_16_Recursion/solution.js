// Day 16: Recursion

console.log("--- Task 1 ---");
function factorial(n) {
  if (n <= 1) return 1; // 0! and 1! are both 1
  return n * factorial(n - 1);
}

console.log(factorial(5)); // Output: 120
console.log(factorial(1)); // Output: 1
console.log(factorial(0)); // Output: 1

console.log("--- Task 2 ---");
// Fibonacci: 0, 1, 1, 2, 3, 5, 8... each number is the two before it added up
function fibonacci(n) {
  if (n <= 1) return n; // fibonacci(0) is 0, fibonacci(1) is 1
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(1));  // Output: 1
console.log(fibonacci(6));  // Output: 8
console.log(fibonacci(10)); // Output: 55

console.log("--- Task 3 ---");
function sumArray(numbers) {
  if (numbers.length === 0) return 0;
  return numbers[0] + sumArray(numbers.slice(1)); // first one + the rest
}

console.log(sumArray([1, 2, 3, 4, 5])); // Output: 15
console.log(sumArray([10, 20, 30]));    // Output: 60
console.log(sumArray([]));              // Output: 0

console.log("--- Task 4 ---");
function findMax(numbers) {
  if (numbers.length === 1) return numbers[0]; // one number is its own max
  const biggestOfRest = findMax(numbers.slice(1));
  return numbers[0] > biggestOfRest ? numbers[0] : biggestOfRest;
}

console.log(findMax([3, 9, 2, 7])); // Output: 9
console.log(findMax([42]));         // Output: 42
console.log(findMax([-5, -1, -8])); // Output: -1

console.log("--- Task 5 ---");
function reverse(text) {
  if (text === "") return "";
  return reverse(text.slice(1)) + text[0]; // reverse the rest, put the first letter last
}

console.log(reverse("hello"));     // Output: olleh
console.log(reverse("recursion")); // Output: noisrucer

console.log("--- Task 6 ---");
function isPalindrome(word) {
  if (word.length <= 1) return true;                // nothing left to compare
  if (word[0] !== word[word.length - 1]) return false;
  return isPalindrome(word.slice(1, -1));           // -1 counts from the end, so this drops both outer letters
}

console.log(isPalindrome("madam")); // Output: true
console.log(isPalindrome("hello")); // Output: false
console.log(isPalindrome("noon"));  // Output: true

console.log("--- Task 7 ---");
// Binary search: look in the middle, then throw away the half that can't have it.
// Only works on a sorted array. Gives back the index, or -1 when it's not there.
function binarySearch(list, target, start = 0, end = list.length - 1) {
  if (start > end) return -1; // nothing left to search
  const middle = Math.floor((start + end) / 2); // Math.floor rounds down to a whole number
  if (list[middle] === target) return middle;
  if (list[middle] > target) return binarySearch(list, target, start, middle - 1);
  return binarySearch(list, target, middle + 1, end);
}

const sortedNumbers = [2, 5, 8, 12, 16, 23, 38];
console.log(binarySearch(sortedNumbers, 23)); // Output: 5
console.log(binarySearch(sortedNumbers, 2));  // Output: 0
console.log(binarySearch(sortedNumbers, 7));  // Output: -1

console.log("--- Task 8 ---");
function countOccurrences(list, target) {
  if (list.length === 0) return 0;
  const thisOne = list[0] === target ? 1 : 0;
  return thisOne + countOccurrences(list.slice(1), target);
}

console.log(countOccurrences([1, 3, 2, 3, 3], 3)); // Output: 3
console.log(countOccurrences(["a", "b", "a"], "a")); // Output: 2
console.log(countOccurrences([1, 2, 3], 9));        // Output: 0

console.log("--- Task 9 ---");
// A binary tree: each node has a value and up to two children, left and right.
// This little helper makes a node, so a tree fits on one line.
function node(value, left = null, right = null) {
  return { value, left, right };
}

//        1
//      /   \
//     2     3
//    / \
//   4   5
const tree = node(1, node(2, node(4), node(5)), node(3));

// in-order: everything on the left, then the node itself, then everything on the right
function inOrder(current) {
  if (current === null) return; // an empty spot, nothing to visit
  inOrder(current.left);
  console.log(current.value);
  inOrder(current.right);
}

inOrder(tree);
// Output:
// 4
// 2
// 5
// 1
// 3

console.log("--- Task 10 ---");
// depth: how many levels the tree has, counting down the longest branch
function depth(current) {
  if (current === null) return 0;
  const leftDepth = depth(current.left);
  const rightDepth = depth(current.right);
  return 1 + (leftDepth > rightDepth ? leftDepth : rightDepth);
}

console.log(depth(tree));    // Output: 3
console.log(depth(node(7))); // Output: 1
console.log(depth(null));    // Output: 0

console.log("--- Task 11 ---");
console.log(`7! is ${factorial(7)}`); // Output: 7! is 5040

const firstTen = [];
for (let n = 0; n < 10; n++) {
  firstTen.push(fibonacci(n));
}
console.log(firstTen.join(", ")); // Output: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34

console.log("--- Task 12 ---");
const testScores = [72, 88, 95, 61, 84];
console.log(`Total: ${sumArray(testScores)}`);   // Output: Total: 400
console.log(`Top score: ${findMax(testScores)}`); // Output: Top score: 95

console.log("--- Task 13 ---");
console.log(reverse("stressed")); // Output: desserts

for (const word of ["level", "rotor", "river"]) {
  console.log(`${word}: ${isPalindrome(word) ? "palindrome" : "not a palindrome"}`);
}
// Output:
// level: palindrome
// rotor: palindrome
// river: not a palindrome

console.log("--- Task 14 ---");
const pageNumbers = [3, 14, 27, 41, 56, 72, 90, 105];
console.log(`Page 72 is at index ${binarySearch(pageNumbers, 72)}`); // Output: Page 72 is at index 5

const fruitBasket = ["apple", "mango", "apple", "kiwi", "apple"];
console.log(`Apples: ${countOccurrences(fruitBasket, "apple")}`); // Output: Apples: 3

console.log("--- Task 15 ---");
// A search tree: smaller numbers go left, bigger ones go right.
// So an in-order walk visits them from smallest to biggest.
//         50
//       /    \
//     30      70
//    /  \       \
//  20    40      80
//               /
//             75
const searchTree = node(50, node(30, node(20), node(40)), node(70, null, node(80, node(75))));

inOrder(searchTree);
// Output:
// 20
// 30
// 40
// 50
// 70
// 75
// 80
console.log(`Depth: ${depth(searchTree)}`); // Output: Depth: 4
