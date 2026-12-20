// Day 17: Data Structures

console.log("--- Task 1 ---");
// One link in the chain: a value, and a pointer to the next node
class Node {
  constructor(value) {
    this.value = value;
    this.next = null; // null means "nothing after me"
  }
}

const first = new Node("bread");
first.next = new Node("butter");
console.log(first.value);      // Output: bread
console.log(first.next.value); // Output: butter
console.log(first.next.next);  // Output: null

console.log("--- Task 2 ---");
class LinkedList {
  constructor() {
    this.head = null; // the first node, or null when the list is empty
  }

  add(value) {
    const newNode = new Node(value);
    if (this.head === null) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next !== null) {
      current = current.next; // walk to the last node
    }
    current.next = newNode;
  }

  removeLast() {
    if (this.head === null) return undefined; // nothing to remove

    if (this.head.next === null) {
      // only one node, so the list becomes empty
      const value = this.head.value;
      this.head = null;
      return value;
    }

    let current = this.head;
    while (current.next.next !== null) {
      current = current.next; // stop at the second-to-last node
    }
    const value = current.next.value;
    current.next = null; // cut off the last node
    return value;
  }

  display() {
    const values = [];
    let current = this.head;
    while (current !== null) {
      values.push(current.value);
      current = current.next;
    }
    if (values.length === 0) {
      console.log("(empty list)");
    } else {
      console.log(values.join(" -> "));
    }
  }
}

const numbers = new LinkedList();
numbers.add(1);
numbers.add(2);
numbers.add(3);
numbers.display(); // Output: 1 -> 2 -> 3
console.log(`Removed ${numbers.removeLast()}`); // Output: Removed 3
numbers.display(); // Output: 1 -> 2

console.log("--- Task 3 ---");
class Stack {
  #items = []; // private, so the only way in or out is through the methods

  push(item) {
    this.#items.push(item);
  }

  pop() {
    return this.#items.pop();
  }

  peek() {
    return this.#items[this.#items.length - 1]; // look at the top without removing it
  }

  isEmpty() {
    return this.#items.length === 0;
  }
}

const books = new Stack();
books.push("Maths");
books.push("Science");
books.push("History");
console.log(books.peek()); // Output: History
console.log(books.pop());  // Output: History
console.log(books.peek()); // Output: Science

console.log("--- Task 4 ---");
function reverseWithStack(text) {
  const letters = new Stack();
  for (const letter of text) {
    letters.push(letter);
  }

  let reversed = "";
  while (!letters.isEmpty()) {
    reversed += letters.pop(); // the last letter comes off first
  }
  return reversed;
}

console.log(reverseWithStack("hello")); // Output: olleh

console.log("--- Task 5 ---");
class Queue {
  #items = [];

  enqueue(item) {
    this.#items.push(item); // join at the back
  }

  dequeue() {
    return this.#items.shift(); // leave from the front
  }

  front() {
    return this.#items[0];
  }

  isEmpty() {
    return this.#items.length === 0;
  }
}

const shopLine = new Queue();
shopLine.enqueue("Asha");
shopLine.enqueue("Ravi");
shopLine.enqueue("Meera");
console.log(shopLine.dequeue()); // Output: Asha
console.log(shopLine.front());   // Output: Ravi

console.log("--- Task 6 ---");
function runPrinter(jobs) {
  const printer = new Queue();
  for (const job of jobs) {
    printer.enqueue(job);
  }

  while (!printer.isEmpty()) {
    console.log(`Printing: ${printer.dequeue()}`);
  }
}

runPrinter(["homework.pdf", "photo.jpg", "ticket.pdf"]);
// Output:
// Printing: homework.pdf
// Printing: photo.jpg
// Printing: ticket.pdf

console.log("--- Task 7 ---");
class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;  // smaller values go here
    this.right = null; // bigger values go here
  }
}

const treeTop = new TreeNode(10);
treeTop.left = new TreeNode(5);
treeTop.right = new TreeNode(15);
console.log(`${treeTop.left.value} < ${treeTop.value} < ${treeTop.right.value}`); // Output: 5 < 10 < 15

console.log("--- Task 8 ---");
class BinaryTree {
  constructor() {
    this.root = null;
  }

  insert(value, node = this.root) {
    if (this.root === null) {
      this.root = new TreeNode(value); // the very first value becomes the root
      return;
    }

    if (value < node.value) {
      if (node.left === null) {
        node.left = new TreeNode(value); // found an empty spot on the left
      } else {
        this.insert(value, node.left); // keep going down the left side
      }
    } else {
      if (node.right === null) {
        node.right = new TreeNode(value); // found an empty spot on the right
      } else {
        this.insert(value, node.right);
      }
    }
  }

  // in-order: left side, then the node, then the right side. Recursion from Day 16.
  inOrder(node = this.root, visited = []) {
    if (node === null) return visited;
    this.inOrder(node.left, visited);
    visited.push(node.value);
    this.inOrder(node.right, visited);
    return visited;
  }
}

const tree = new BinaryTree();
for (const number of [10, 5, 15, 3, 7]) {
  tree.insert(number);
}
console.log(tree.inOrder().join(", ")); // Output: 3, 5, 7, 10, 15

console.log("--- Task 9 ---");
class Graph {
  constructor() {
    this.neighbours = {}; // each vertex maps to an array of the vertices it links to
  }

  addVertex(vertex) {
    if (this.neighbours[vertex] === undefined) {
      this.neighbours[vertex] = [];
    }
  }

  addEdge(from, to) {
    this.neighbours[from].push(to);
    this.neighbours[to].push(from); // links go both ways
  }

  // Breadth-first search: visit the start, then all its neighbours,
  // then their neighbours, and so on, like ripples in a pond.
  bfs(start) {
    const visited = [start];
    const toVisit = new Queue();
    toVisit.enqueue(start);

    while (!toVisit.isEmpty()) {
      const current = toVisit.dequeue();
      for (const next of this.neighbours[current]) {
        if (!visited.includes(next)) { // includes: is it already in the array?
          visited.push(next);
          toVisit.enqueue(next);
        }
      }
    }
    return visited;
  }

  // The same search, but the queue holds whole paths instead of single vertices.
  // BFS checks the closest places first, so the first path to reach the end is the shortest.
  shortestPath(start, end) {
    const visited = [start];
    const paths = new Queue();
    paths.enqueue([start]);

    while (!paths.isEmpty()) {
      const path = paths.dequeue();
      const last = path[path.length - 1];
      if (last === end) return path;

      for (const next of this.neighbours[last]) {
        if (!visited.includes(next)) {
          visited.push(next);
          paths.enqueue([...path, next]);
        }
      }
    }
    return null; // no way to get there
  }
}

const letterGraph = new Graph();
for (const letter of ["A", "B", "C", "D"]) {
  letterGraph.addVertex(letter);
}
letterGraph.addEdge("A", "B");
letterGraph.addEdge("A", "C");
letterGraph.addEdge("B", "D");
console.log(letterGraph.bfs("A").join(", ")); // Output: A, B, C, D

console.log("--- Task 10 ---");
//   Home --- School --- Library
//    |                    |
//   Park ---- Shop --- Station
const town = new Graph();
for (const place of ["Home", "School", "Library", "Park", "Shop", "Station"]) {
  town.addVertex(place);
}
town.addEdge("Home", "School");
town.addEdge("School", "Library");
town.addEdge("Library", "Station");
town.addEdge("Home", "Park");
town.addEdge("Park", "Shop");
town.addEdge("Shop", "Station");

console.log(town.shortestPath("Home", "Library").join(" -> ")); // Output: Home -> School -> Library
console.log(town.shortestPath("Park", "Station").join(" -> ")); // Output: Park -> Shop -> Station

console.log("--- Task 11 ---");
const playlist = new LinkedList();
playlist.display(); // Output: (empty list)
playlist.add("Sunny Day");
playlist.add("Open Road");
playlist.add("Oops, Wrong Song");
playlist.display(); // Output: Sunny Day -> Open Road -> Oops, Wrong Song
playlist.removeLast();
playlist.display(); // Output: Sunny Day -> Open Road

console.log("--- Task 12 ---");
console.log(reverseWithStack("drawer")); // Output: reward
console.log(reverseWithStack("stack"));  // Output: kcats

console.log("--- Task 13 ---");
const officePrinter = new Queue();
officePrinter.enqueue({ owner: "Asha", file: "essay.docx", pages: 3 });
officePrinter.enqueue({ owner: "Ravi", file: "map.png", pages: 2 });
officePrinter.enqueue({ owner: "Meera", file: "report.pdf", pages: 12 });
console.log(`Next up: ${officePrinter.front().owner}`); // Output: Next up: Asha

while (!officePrinter.isEmpty()) {
  const { owner, file, pages } = officePrinter.dequeue();
  console.log(`Printing ${owner}'s ${file} (${pages} pages)`);
}
console.log("Printer is idle");
// Output:
// Printing Asha's essay.docx (3 pages)
// Printing Ravi's map.png (2 pages)
// Printing Meera's report.pdf (12 pages)
// Printer is idle

console.log("--- Task 14 ---");
const ages = new BinaryTree();
for (const age of [42, 17, 63, 8, 25, 50]) {
  ages.insert(age);
}
console.log(ages.inOrder().join(", ")); // Output: 8, 17, 25, 42, 50, 63
console.log(ages.root.value);           // Output: 42

console.log("--- Task 15 ---");
// Who's friends with whom
const friends = new Graph();
for (const person of ["Asha", "Ravi", "Meera", "Kiran", "Dev"]) {
  friends.addVertex(person);
}
friends.addEdge("Asha", "Ravi");
friends.addEdge("Asha", "Meera");
friends.addEdge("Meera", "Kiran");
friends.addEdge("Kiran", "Dev");

console.log(friends.bfs("Asha").join(", ")); // Output: Asha, Ravi, Meera, Kiran, Dev
console.log(friends.shortestPath("Ravi", "Dev").join(" -> ")); // Output: Ravi -> Asha -> Meera -> Kiran -> Dev
