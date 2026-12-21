// Day 18: Algorithms

console.log("--- Task 1 ---");
// Bubble sort: walk along comparing neighbours, swap any pair in the wrong order,
// and keep walking until a whole walk makes no swaps.
function bubbleSort(numbers) {
  const list = [...numbers]; // work on a copy, so the original stays as it was
  let swapped = true;

  while (swapped) {
    swapped = false;
    for (let i = 0; i < list.length - 1; i++) {
      if (list[i] > list[i + 1]) {
        [list[i], list[i + 1]] = [list[i + 1], list[i]];
        swapped = true; // something moved, so we need another walk
      }
    }
  }
  return list;
}

console.log(bubbleSort([5, 3, 8, 4, 2])); // Output: [ 2, 3, 4, 5, 8 ]

console.log("--- Task 2 ---");
// Selection sort: find the smallest value and put it first,
// then the smallest of the rest and put it second, and so on.
function selectionSort(numbers) {
  const list = [...numbers];

  for (let spot = 0; spot < list.length - 1; spot++) {
    let smallest = spot;
    for (let i = spot + 1; i < list.length; i++) {
      if (list[i] < list[smallest]) smallest = i;
    }
    [list[spot], list[smallest]] = [list[smallest], list[spot]];
  }
  return list;
}

console.log(selectionSort([29, 10, 14, 37, 13])); // Output: [ 10, 13, 14, 29, 37 ]

console.log("--- Task 3 ---");
// Quicksort: pick one value (the pivot), split the rest into "smaller" and "bigger",
// then sort each side the same way. Recursion from Day 16.
function quickSort(numbers) {
  if (numbers.length <= 1) return numbers; // nothing left to sort

  const pivot = numbers[0];
  const smaller = [];
  const bigger = [];
  for (const number of numbers.slice(1)) {
    if (number < pivot) {
      smaller.push(number);
    } else {
      bigger.push(number);
    }
  }
  return [...quickSort(smaller), pivot, ...quickSort(bigger)];
}

console.log(quickSort([7, 2, 9, 1, 5, 3])); // Output: [ 1, 2, 3, 5, 7, 9 ]

console.log("--- Task 4 ---");
function linearSearch(list, target) {
  for (let i = 0; i < list.length; i++) {
    if (list[i] === target) return i;
  }
  return -1; // looked at everything and didn't find it
}

const colours = ["red", "green", "blue", "yellow"];
console.log(linearSearch(colours, "blue"));   // Output: 2
console.log(linearSearch(colours, "purple")); // Output: -1

console.log("--- Task 5 ---");
// The loop version of Day 16's binary search. The list must be sorted.
function binarySearch(list, target) {
  let low = 0;
  let high = list.length - 1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2); // Math.floor rounds down to a whole number
    if (list[middle] === target) return middle;
    if (list[middle] < target) {
      low = middle + 1; // target is bigger, so throw away the left half
    } else {
      high = middle - 1; // target is smaller, so throw away the right half
    }
  }
  return -1;
}

const sortedNumbers = [2, 5, 8, 12, 16, 23];
console.log(binarySearch(sortedNumbers, 16)); // Output: 4
console.log(binarySearch(sortedNumbers, 7));  // Output: -1

console.log("--- Task 6 ---");
function countCharacters(text) {
  const counts = {};
  for (const character of text) {
    if (counts[character] === undefined) counts[character] = 0;
    counts[character]++;
  }
  return counts;
}

console.log(countCharacters("hello")); // Output: { h: 1, e: 1, l: 2, o: 1 }

console.log("--- Task 7 ---");
// Try every starting point, and grow a run of letters until one repeats.
function longestUniqueRun(text) {
  let best = "";
  for (let start = 0; start < text.length; start++) {
    let run = "";
    for (let i = start; i < text.length; i++) {
      if (run.includes(text[i])) break; // includes works on strings too
      run += text[i];
    }
    if (run.length > best.length) best = run;
  }
  return best;
}

const longest = longestUniqueRun("abcabcbb");
console.log(`"${longest}" has length ${longest.length}`); // Output: "abc" has length 3

console.log("--- Task 8 ---");
// Rotate right: the last item jumps to the front, k times.
function rotate(items, k) {
  const list = [...items];
  const turns = k % list.length; // rotating 5 items by 7 is the same as by 2
  for (let i = 0; i < turns; i++) {
    list.unshift(list.pop());
  }
  return list;
}

console.log(rotate([1, 2, 3, 4, 5], 2)); // Output: [ 4, 5, 1, 2, 3 ]
console.log(rotate([1, 2, 3, 4, 5], 7)); // Output: [ 4, 5, 1, 2, 3 ]

console.log("--- Task 9 ---");
// Both arrays are already sorted, so keep taking the smaller front item.
function mergeSorted(first, second) {
  const merged = [];
  let i = 0;
  let j = 0;

  while (i < first.length && j < second.length) {
    if (first[i] <= second[j]) {
      merged.push(first[i]);
      i++;
    } else {
      merged.push(second[j]);
      j++;
    }
  }
  // one array has run out, so whatever's left in the other is already in order
  return [...merged, ...first.slice(i), ...second.slice(j)];
}

console.log(mergeSorted([1, 3, 5], [2, 4, 6])); // Output: [ 1, 2, 3, 4, 5, 6 ]

console.log("--- Task 10 ---");
// Build a table from the bottom up: each number is the two before it added together.
function fibonacciTable(count) {
  const fib = [0, 1];
  for (let n = 2; n < count; n++) {
    fib[n] = fib[n - 1] + fib[n - 2];
  }
  return fib.slice(0, count);
}

console.log(fibonacciTable(10).join(", ")); // Output: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34

console.log("--- Task 11 ---");
// Knapsack: a bag holds a limited weight. Which items give the most value?
// best[i][room] is the most value we can get from the first i items with that much room.
// For each item, we either skip it, or take it and fill the room that's left as well as we can.
function knapsack(items, capacity) {
  const best = [];

  for (let i = 0; i <= items.length; i++) {
    best.push([]);
    for (let room = 0; room <= capacity; room++) {
      if (i === 0) {
        best[i][room] = 0; // no items yet, so no value
        continue;
      }
      const item = items[i - 1];
      const skip = best[i - 1][room];
      if (item.weight > room) {
        best[i][room] = skip; // too heavy, so we have to skip it
      } else {
        const take = item.value + best[i - 1][room - item.weight];
        best[i][room] = take > skip ? take : skip;
      }
    }
  }
  return best[items.length][capacity];
}

const treasure = [
  { weight: 10, value: 60 },
  { weight: 20, value: 100 },
  { weight: 30, value: 120 },
];
console.log(knapsack(treasure, 50)); // Output: 220

console.log("--- Task 12 ---");
const raceTimes = [14.2, 12.8, 15.1, 11.9, 13.4];
console.log(bubbleSort(raceTimes));    // Output: [ 11.9, 12.8, 13.4, 14.2, 15.1 ]
console.log(selectionSort(raceTimes)); // Output: [ 11.9, 12.8, 13.4, 14.2, 15.1 ]
console.log(quickSort(raceTimes));     // Output: [ 11.9, 12.8, 13.4, 14.2, 15.1 ]
console.log(raceTimes);                // Output: [ 14.2, 12.8, 15.1, 11.9, 13.4 ]

console.log("--- Task 13 ---");
const guests = ["Ravi", "Asha", "Kiran", "Meera"];
console.log(`Meera is guest number ${linearSearch(guests, "Meera") + 1}`); // Output: Meera is guest number 4

const lockerNumbers = [101, 104, 110, 115, 120, 133];
console.log(binarySearch(lockerNumbers, 115)); // Output: 3
console.log(binarySearch(lockerNumbers, 99));  // Output: -1

console.log("--- Task 14 ---");
console.log(countCharacters("mississippi")); // Output: { m: 1, i: 4, s: 4, p: 2 }

const bestRun = longestUniqueRun("pwwkew");
console.log(`"${bestRun}" has length ${bestRun.length}`); // Output: "wke" has length 3

console.log("--- Task 15 ---");
const week = ["Mon", "Tue", "Wed", "Thu", "Fri"];
console.log(rotate(week, 1).join(" ")); // Output: Fri Mon Tue Wed Thu

const morningScores = [45, 70, 88];
const eveningScores = [52, 60, 91, 95];
console.log(mergeSorted(morningScores, eveningScores).join(", ")); // Output: 45, 52, 60, 70, 88, 91, 95

console.log("--- Task 16 ---");
const fibNumbers = fibonacciTable(51);
console.log(`The 50th Fibonacci number is ${fibNumbers[50]}`); // Output: The 50th Fibonacci number is 12586269025

// Packing for a hike: the bag holds 6 kg. Value is how useful each thing is.
const hikingGear = [
  { name: "sleeping bag", weight: 3, value: 8 },
  { name: "tent", weight: 4, value: 10 },
  { name: "stove", weight: 2, value: 5 },
  { name: "snacks", weight: 1, value: 4 },
];
console.log(`Best value: ${knapsack(hikingGear, 6)}`); // Output: Best value: 17
// That's the sleeping bag, stove and snacks (8 + 5 + 4), which beats taking the tent.
