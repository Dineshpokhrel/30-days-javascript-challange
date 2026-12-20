# Day 17: Data Structures

Run: `node solution.js` (see the [root README](../README.md#how-to-run-the-code) for setup)

## Today you'll learn

- Stacks and queues: two ways to line things up
- Linked lists and trees: items that point to other items
- Graphs: things connected to each other, and how to search them

## Lesson

### Stack: last in, first out

A stack is like a pile of plates. You add to the top and take from the top, so the last thing in is the first thing out. An array's `push` and `pop` do exactly that.
```js
const plates = [];
plates.push("blue plate");
plates.push("red plate");
console.log(plates[plates.length - 1]); // Output: red plate
console.log(plates.pop());              // Output: red plate
console.log(plates);                    // Output: [ 'blue plate' ]
```

### Queue: first in, first out

A queue is a line at a shop. New people join at the back, and the person at the front is served first. Use `push` to join and `shift` to serve.
```js
const line = [];
line.push("Asha");
line.push("Ravi");
console.log(line.shift()); // Output: Asha
console.log(line);         // Output: [ 'Ravi' ]
```

### Linked list

A linked list is a chain of small objects called nodes. Each node holds a value and points to the next node, and the last one points to `null`. To read it, start at the first node (the head) and follow the `next` links.
```js
const third = { value: "C", next: null };
const second = { value: "B", next: third };
const head = { value: "A", next: second };

let current = head;
while (current !== null) {
  console.log(current.value);
  current = current.next;
}
// Output:
// A
// B
// C
```

### Binary search tree

A tree is a linked list that can branch. In a binary search tree, every node has up to two children: smaller values go left and bigger ones go right. Adding a value is a little recursion from Day 16.
```js
function insert(node, value) {
  if (node === null) return { value, left: null, right: null };
  if (value < node.value) node.left = insert(node.left, value);
  else node.right = insert(node.right, value);
  return node;
}

let root = null;
for (const number of [8, 3, 10]) {
  root = insert(root, number);
}
console.log(`${root.left.value} < ${root.value} < ${root.right.value}`); // Output: 3 < 8 < 10
```

### Graph

A graph is a bunch of things (vertices) with links between them (edges), like friends on a social app. A simple way to store one is an object listing each vertex's neighbours.
```js
const friends = {
  Asha: ["Ravi", "Meera"],
  Ravi: ["Asha"],
  Meera: ["Asha", "Kiran"],
  Kiran: ["Meera"],
};
console.log(friends.Meera); // Output: [ 'Asha', 'Kiran' ]
```

## Watch out

- **The top of a stack is at `length - 1`**, because indexes start at 0.
  ```js
  const plates = ["blue", "red"];
  console.log(plates[plates.length]);     // Output: undefined
  console.log(plates[plates.length - 1]); // Output: red
  ```
- **Walk a linked list with a separate `current` variable.** If you move `head` itself, you lose the start of the list.
  ```js
  let head = { value: "A", next: { value: "B", next: null } };
  while (head.next !== null) {
    head = head.next;
  }
  console.log(head.value); // Output: B
  ```

## Tasks

1. Write a `Node` class for one element of a linked list, with the properties `value` and `next`.
2. Write a `LinkedList` class with methods to add a node to the end, remove a node from the end, and display all the nodes.
3. Write a `Stack` class with the methods `push` (add an element), `pop` (remove an element) and `peek` (look at the top element).
4. Use your `Stack` class to reverse a string: push every character onto the stack, then pop them all off.
5. Write a `Queue` class with the methods `enqueue` (add an element), `dequeue` (remove an element) and `front` (look at the first element).
6. Use your `Queue` class to simulate a printer queue, where print jobs are added and then printed in order.
7. Write a `TreeNode` class for one node of a binary tree, with the properties `value`, `left` and `right`.
8. Write a `BinaryTree` class with methods to insert values and do an in-order traversal that displays the nodes.
9. *(Optional)* Write a `Graph` class with methods to add vertices, add edges, and do a breadth-first search (BFS).
10. *(Optional)* Use your `Graph` class to represent a small network, and use BFS to find the shortest path between two nodes.
11. **Linked list script:** build a linked list with methods to add, remove and display nodes.
12. **Stack script:** build a stack and use it to reverse a string.
13. **Queue script:** build a queue and simulate a printer queue.
14. **Binary tree script:** build a binary tree with insert and in-order traversal methods.
15. **Graph script** *(optional)*: build a graph and do a breadth-first search.

Answers: [solution.js](solution.js)

## Quiz

1. You push 1, 2 and 3 onto a stack, then pop once. What comes out? What if it was a queue?
2. How do you know you've reached the end of a linked list?
3. You add 8, then 3, to an empty binary search tree. Does 3 go left or right of 8?

<details><summary>Answers</summary>

1. A stack gives you `3`, the last one in. A queue gives you `1`, the first one in.
2. The last node's `next` is `null`.
3. Left, because smaller values go left.

</details>

## Next

[Day 18: Algorithms](../Day_18_Algorithms/)
