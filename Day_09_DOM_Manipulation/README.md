# Day 09: DOM Manipulation

Run: Open index.html in your browser (double-click it), and press F12 → Console to see the logs.

## Today you'll learn

- What the DOM is, and how to find elements with `getElementById` and `querySelector`
- Change an element's text, style, classes and attributes
- Create new elements and remove old ones

The Lesson examples use the dashed "playground" box at the bottom of `index.html`. `solution.js` never touches it, so you can paste any example into the Console and watch it work.

## Lesson

### What the DOM is

When the browser opens a page, it turns the HTML into objects that JavaScript can reach, all inside `document`. That's the DOM (Document Object Model). Change the DOM and the page changes straight away, with no reload.
```js
console.log(document.title); // Output: Day 09: DOM Manipulation
```

### Finding elements

`getElementById` finds the element with that `id`. `querySelector` takes a CSS selector (`#id`, `.class` or a tag name) and gives you the first match.
```js
const greeting = document.getElementById("greeting");
const tip = document.querySelector(".tip"); // . means class, # means id
console.log(greeting.textContent); // Output: Hi there
console.log(tip.textContent);      // Output: Tip: drink some water
```

### Changing text and style

`textContent` is the text inside an element. `style` sets CSS from JavaScript, with names in camelCase (`backgroundColor`, not `background-color`).
```js
const greeting = document.getElementById("greeting");
greeting.textContent = "Hello, Asha!";          // The heading now says "Hello, Asha!"
greeting.style.color = "purple";                // ...in purple
greeting.style.backgroundColor = "lightyellow"; // ...on a pale yellow background
```

### Creating and removing elements

`createElement` makes a new element, but it isn't on the page until you add it with `append`. `remove()` takes an element off the page.
```js
const playground = document.getElementById("playground");
const newLine = document.createElement("p");
newLine.textContent = "JavaScript made me";
playground.append(newLine); // "JavaScript made me" appears at the bottom of the box
newLine.remove();           // ...and now it's gone again
```

### Classes and attributes

`classList.add` and `classList.remove` switch CSS classes on and off. `setAttribute` changes any attribute, like an image's `src` or a link's `href`.
```js
const tip = document.querySelector(".tip");
tip.classList.add("highlight");           // The tip turns yellow, thanks to the CSS in index.html
tip.setAttribute("title", "Good advice"); // Hover over the tip and a little "Good advice" label pops up
console.log(tip.getAttribute("title"));   // Output: Good advice
```

### A first look at events

`addEventListener` runs a function whenever something happens to an element, like a click. Day 10 is all about events. This is just enough for today's tasks.
```js
const greeting = document.getElementById("greeting");
greeting.addEventListener("click", () => {
  greeting.textContent = "You clicked me!"; // Click the heading and its text changes
});
```

## Watch out

- **A typo in the id gives you `null`**, and then changing it throws an error. Check the id matches the HTML exactly.
  ```js
  const heading = document.getElementById("greting"); // missing an "e"
  console.log(heading); // Output: null
  heading.textContent = "Hi"; // TypeError: Cannot set properties of null (setting 'textContent')
  ```
- **`querySelector` needs the `#` or `.`**, or it looks for a tag with that name.
  ```js
  console.log(document.querySelector("greeting"));              // Output: null
  console.log(document.querySelector("#greeting").textContent); // Output: Hi there
  ```
- **CSS names with a dash don't work after a dot.** JavaScript reads the dash as a minus sign. Use camelCase.
  ```js
  const tip = document.querySelector(".tip");
  tip.style.font-size = "20px"; // SyntaxError: Invalid left-hand side in assignment
  ```

## Tasks

1. Select an element by its id and change its text.
2. Select an element by its class and change its background color.
3. Create a new `div` with some text and add it to the body.
4. Create a new `li` and add it to an existing `ul`.
5. Select an element and remove it from the page.
6. Remove the last child of a specific element.
7. Select an element and change one of its attributes (for example, the `src` of an `img`).
8. Add a CSS class to an element, and remove one from it.
9. Add a click listener to a button that changes the text of a paragraph.
10. Add a mouseover listener to an element that changes its border color.
11. **Element creation script:** create a new `div` and add it to the body.
12. **Element removal script:** select an element and remove it from the page.
13. **Attribute script:** change the attributes of an element.
14. **Event script:** add event listeners that change an element's content or style when the user does something.

Answers: [solution.js](solution.js). Open [index.html](index.html) to see them in action.

## Quiz

1. What's the difference between `getElementById("box")` and `querySelector("#box")`?
2. How do you write the CSS property `background-color` in JavaScript?
3. You made an element with `createElement`, but you can't see it. Why not?

<details><summary>Answers</summary>

1. They find the same element. `querySelector` can take any CSS selector, not just an id.
2. `backgroundColor`.
3. It isn't on the page yet. Add it with something like `document.body.append(element)`.

</details>

## Next

[Day 10: Event Handling](../Day_10_Event_Handling/)
