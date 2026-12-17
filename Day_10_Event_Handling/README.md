# Day 10: Event Handling

Run: Open index.html in your browser (double-click it), and press F12 → Console to see the logs.

## Today you'll learn

- React to clicks, double-clicks, hovering and key presses with `addEventListener`
- Handle forms with `submit`, `preventDefault` and `change`
- Use one listener on a parent for all its children (event delegation)

The Lesson examples use the dashed "playground" box at the bottom of `index.html`. Paste any example into the Console, then try it out in the box.

## Lesson

### Listening for events

An event is something that happens on the page, like a click. `addEventListener` takes the event's name and a function to run every time it happens. That function gets an `event` object with the details, such as `event.target`, the element it happened to.
```js
const demoButton = document.getElementById("demo-button");
const demoMessage = document.getElementById("demo-message");
demoButton.addEventListener("click", (event) => {
  demoMessage.textContent = `You clicked ${event.target.textContent}`; // Click the button: "You clicked Click me"
});
demoButton.addEventListener("dblclick", () => {
  demoMessage.textContent = "Whoa, a double-click!"; // Double-click it: "Whoa, a double-click!"
});
```

### Mouse events

`mouseover` fires when the pointer moves onto an element, and `mouseout` fires when it leaves. Together they make a hover effect.
```js
const demoMessage = document.getElementById("demo-message");
demoMessage.addEventListener("mouseover", () => {
  demoMessage.style.backgroundColor = "lightyellow"; // Hover over the message and it lights up
});
demoMessage.addEventListener("mouseout", () => {
  demoMessage.style.backgroundColor = ""; // ...and goes back to normal when you move away
});
```

### Keyboard events

`keydown` fires when a key goes down, and `keyup` fires when it comes back up. `event.key` says which key it was, and an input's `value` is whatever is typed in it.
```js
const demoInput = document.getElementById("demo-input");
demoInput.addEventListener("keydown", (event) => {
  console.log("You pressed", event.key); // Type "a" and the Console shows: You pressed a
});
demoInput.addEventListener("keyup", () => {
  console.log("The box says", demoInput.value); // ...then: The box says a
});
```

### Form events

A form fires `submit` when it's sent. Call `event.preventDefault()` straight away, or the browser reloads the page. A `<select>` fires `change` when you pick a different option.
```js
const demoForm = document.getElementById("demo-form");
const demoSize = document.getElementById("demo-size");
demoForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  console.log("Sent!"); // Press Enter in the text box and the Console shows: Sent!
});
demoSize.addEventListener("change", () => {
  console.log("You picked", demoSize.value); // Pick Large and the Console shows: You picked large
});
```

### Event delegation

Instead of a listener on every item, put one on the parent. A click on an item bubbles up to its parents, and `event.target` tells you which item it really was. This even works for items you add later.
```js
const demoList = document.getElementById("demo-list");
demoList.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    console.log("You clicked", event.target.textContent); // Click Apples: You clicked Apples
  }
});
const lateItem = document.createElement("li");
lateItem.textContent = "Cherries";
demoList.append(lateItem); // Clicking Cherries works too, with no extra listener
```

## Watch out

- **Pass the function, don't call it.** With `()` it runs once straight away, and the click does nothing.
  ```js
  const demoButton = document.getElementById("demo-button");
  function sayHi() {
    console.log("Hi!");
  }
  demoButton.addEventListener("click", sayHi()); // Output: Hi!
  ```
- **Event names don't start with "on".** `"onclick"` isn't an event, so this listener never runs.
  ```js
  const demoButton = document.getElementById("demo-button");
  demoButton.addEventListener("onclick", () => console.log("Never shows up")); // use "click"
  ```

## Tasks

1. Add a click listener to a button that changes the text of a paragraph.
2. Add a double-click listener to an image that toggles whether you can see it.
3. Add a mouseover listener to an element that changes its background color.
4. Add a mouseout listener to the element that resets its background color.
5. Add a keydown listener to an input that logs the key pressed.
6. Add a keyup listener to the input that shows its current value in a paragraph.
7. Add a submit listener to a form that stops the normal submit and logs the form data.
8. Add a change listener to a select that shows the chosen value in a paragraph.
9. Add a click listener to a list that logs the text of the clicked item, using event delegation.
10. Add a listener to a parent element that handles events from children that are added later.
11. **Click script:** click a button to change the text of a paragraph.
12. **Mouse script:** use mouseover and mouseout to change an element's background color.
13. **Keyboard script:** log key presses with keydown and show the input's value with keyup.
14. **Form script:** handle a form submit and a change on a select.
15. **Delegation script:** use event delegation for children that are added later.

Answers: [solution.js](solution.js). Open [index.html](index.html) to try them.

## Quiz

1. Which event fires when you pick a new option in a `<select>`?
2. Why call `event.preventDefault()` in a submit listener?
3. With event delegation, how do you know which child was clicked?

<details><summary>Answers</summary>

1. `change`.
2. Otherwise the browser sends the form and reloads the page.
3. `event.target` is the element that was actually clicked.

</details>

## Next

[Day 11: Promises and Async/Await](../Day_11_Promises_and_Async_Await/)
