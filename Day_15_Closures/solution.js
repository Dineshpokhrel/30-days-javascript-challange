// Day 15: Closures

console.log("--- Task 1 ---");
function makeSecretKeeper() {
  const secret = "The treasure is under the big tree";

  // this inner function can still see secret after makeSecretKeeper is done
  return function tellSecret() {
    return secret;
  };
}

const tellSecret = makeSecretKeeper();
console.log(tellSecret()); // Output: The treasure is under the big tree

console.log("--- Task 2 ---");
function createCounter() {
  let count = 0; // private: only the two functions below can reach it

  return {
    increment() {
      count++;
    },
    getCount() {
      return count;
    },
  };
}

const counter = createCounter();
counter.increment();
counter.increment();
counter.increment();
console.log(counter.getCount()); // Output: 3

console.log("--- Task 3 ---");
function createIdMaker() {
  let lastId = 0;

  return () => {
    lastId++;
    return lastId;
  };
}

const nextId = createIdMaker();
console.log(nextId()); // Output: 1
console.log(nextId()); // Output: 2
console.log(nextId()); // Output: 3

console.log("--- Task 4 ---");
function createGreeting(name) {
  return () => console.log(`Hello, ${name}! Nice to see you.`);
}

const greetMeera = createGreeting("Meera");
greetMeera(); // Output: Hello, Meera! Nice to see you.

console.log("--- Task 5 ---");
const logIndex = [];
// let gives every round its own i, so each function keeps the right number
for (let i = 0; i < 3; i++) {
  logIndex.push(() => console.log(`I'm function number ${i}`));
}

logIndex[0](); // Output: I'm function number 0
logIndex[1](); // Output: I'm function number 1
logIndex[2](); // Output: I'm function number 2

console.log("--- Task 6 ---");
// This is called the module pattern: the list is private, and you only get the methods.
function createShoppingList() {
  let items = [];

  return {
    add(item) {
      items.push(item);
    },
    remove(item) {
      items = items.filter((thing) => thing !== item);
    },
    list() {
      return [...items]; // a copy, so nobody can change our list from outside
    },
  };
}

const groceries = createShoppingList();
groceries.add("milk");
groceries.add("eggs");
groceries.add("bread");
groceries.remove("eggs");
console.log(groceries.list()); // Output: [ 'milk', 'bread' ]

console.log("--- Task 7 ---");
// memoize wraps any one-number function and remembers its answers
function memoize(work) {
  const cache = {};

  return (n) => {
    if (cache[n] !== undefined) {
      console.log(`(remembered the answer for ${n})`);
      return cache[n];
    }
    cache[n] = work(n);
    return cache[n];
  };
}

function slowDouble(n) {
  console.log(`Doubling ${n} the slow way...`);
  return n * 2;
}

const fastDouble = memoize(slowDouble);
console.log(fastDouble(21));
// Output:
// Doubling 21 the slow way...
// 42
console.log(fastDouble(21));
// Output:
// (remembered the answer for 21)
// 42

console.log("--- Task 8 ---");
function factorial(n) {
  console.log(`Working out ${n}!`);
  let result = 1;
  for (let number = 2; number <= n; number++) {
    result *= number; // 5! is 1 x 2 x 3 x 4 x 5
  }
  return result;
}

const fastFactorial = memoize(factorial);
console.log(fastFactorial(5));
// Output:
// Working out 5!
// 120
console.log(fastFactorial(5));
// Output:
// (remembered the answer for 5)
// 120

console.log("--- Task 9 ---");
function makeMultiplier(times) {
  return (number) => number * times; // remembers times
}

const triple = makeMultiplier(3);
const tenTimes = makeMultiplier(10);
console.log(triple(5));   // Output: 15
console.log(tenTimes(5)); // Output: 50

console.log("--- Task 10 ---");
function createLikeButton() {
  let likes = 0;

  return {
    like() {
      likes++;
    },
    getLikes() {
      return likes;
    },
  };
}

const catPhoto = createLikeButton();
const dogPhoto = createLikeButton(); // its own likes, separate from catPhoto's
catPhoto.like();
catPhoto.like();
catPhoto.like();
dogPhoto.like();
dogPhoto.like();
console.log(`Cat photo: ${catPhoto.getLikes()} likes`); // Output: Cat photo: 3 likes
console.log(`Dog photo: ${dogPhoto.getLikes()} likes`); // Output: Dog photo: 2 likes
console.log(catPhoto.likes); // Output: undefined

console.log("--- Task 11 ---");
function createOrderNumbers(prefix) {
  let lastNumber = 0;

  return () => {
    lastNumber++;
    return `${prefix}-${lastNumber}`;
  };
}

const pizzaOrder = createOrderNumbers("PIZZA");
const cakeOrder = createOrderNumbers("CAKE");
console.log(pizzaOrder()); // Output: PIZZA-1
console.log(pizzaOrder()); // Output: PIZZA-2
console.log(cakeOrder());  // Output: CAKE-1

console.log("--- Task 12 ---");
const seats = ["Asha", "Ravi", "Meera"];
const callSeat = [];
for (let seat = 0; seat < seats.length; seat++) {
  callSeat.push(() => console.log(`Seat ${seat}: ${seats[seat]}, come on up!`));
}

for (const call of callSeat) {
  call();
}
// Output:
// Seat 0: Asha, come on up!
// Seat 1: Ravi, come on up!
// Seat 2: Meera, come on up!

console.log("--- Task 13 ---");
// a fresh memoized factorial, reusing memoize and factorial from Tasks 7 and 8
const quickFactorial = memoize(factorial);
console.log(quickFactorial(6));
// Output:
// Working out 6!
// 720
console.log(quickFactorial(3));
// Output:
// Working out 3!
// 6
console.log(quickFactorial(6));
// Output:
// (remembered the answer for 6)
// 720
