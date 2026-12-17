// Day 09: DOM Manipulation - solutions
// Open index.html in your browser, then press F12 and look at the Console.
// Every task changes something on the page, and logs what it did.

// Task 1: Select an element by its id and change its text.
const title = document.getElementById("title");
title.textContent = "Our Weekend Plans"; // The big heading now says "Our Weekend Plans"
console.log("Task 1: heading is now", title.textContent); // Output: Task 1: heading is now Our Weekend Plans

// Task 2: Select an element by its class and change its background color.
const note = document.querySelector(".note"); // the dot means "class"
note.style.backgroundColor = "lightblue"; // The snacks reminder gets a light blue background
console.log("Task 2: note background is", note.style.backgroundColor); // Output: Task 2: note background is lightblue

// Task 3: Create a new div with some text and add it to the body.
const goodbye = document.createElement("div");
goodbye.textContent = "Have a great weekend!";
document.body.append(goodbye); // "Have a great weekend!" appears at the very bottom of the page
console.log("Task 3: added a div saying", goodbye.textContent); // Output: Task 3: added a div saying Have a great weekend!

// Task 4: Create a new li and add it to an existing ul.
const plans = document.getElementById("plans");
const newPlan = document.createElement("li");
newPlan.textContent = "Visit Grandma";
plans.append(newPlan); // "Visit Grandma" shows up as the third plan
console.log("Task 4: number of plans is", plans.children.length); // Output: Task 4: number of plans is 3

// Task 5: Select an element and remove it from the page.
const oldNews = document.getElementById("old-news");
oldNews.remove(); // "This message is old news." disappears
console.log("Task 5: old news is gone:", document.getElementById("old-news") === null); // Output: Task 5: old news is gone: true

// Task 6: Remove the last child of a specific element.
const packing = document.getElementById("packing");
packing.lastElementChild.remove(); // the forecast says sun, so "Umbrella" comes off the list
console.log("Task 6: still packing", packing.children.length, "things"); // Output: Task 6: still packing 2 things

// Task 7: Select an element and change one of its attributes.
const photo = document.getElementById("photo");
photo.setAttribute("src", "../public/image/js2.png"); // The picture swaps to a different image
photo.setAttribute("alt", "A JavaScript logo"); // alt is what screen readers read out, so keep it matching
console.log("Task 7: photo alt is now", photo.getAttribute("alt")); // Output: Task 7: photo alt is now A JavaScript logo

// Task 8: Add and remove a CSS class.
const statusLine = document.getElementById("status");
statusLine.classList.add("highlight"); // the status line gets a yellow background...
statusLine.classList.remove("faded");  // ...and isn't grey any more
console.log("Task 8: status classes are", statusLine.className); // Output: Task 8: status classes are highlight

// Task 9: When a button is clicked, change the text of a paragraph.
// Day 10 is all about events. For now: addEventListener runs our function every time the button is clicked.
const likeButton = document.getElementById("like-button");
const likeMessage = document.getElementById("like-message");
likeButton.addEventListener("click", () => {
  likeMessage.textContent = "Thanks for the like!"; // Click "Like" and the message below it changes
});

// Task 10: When the mouse moves over an element, change its border color.
const hoverBox = document.getElementById("hover-box");
hoverBox.addEventListener("mouseover", () => {
  hoverBox.style.borderColor = "red"; // Hover over the box and its border turns red
});
hoverBox.addEventListener("mouseout", () => {
  hoverBox.style.borderColor = "black"; // ...and back to black when the mouse leaves
});

// Task 11: Create a new div and add it to the body.
// This time the div gets a class too, so it can be styled like any other element.
const footer = document.createElement("div");
footer.textContent = "Made with JavaScript";
footer.classList.add("highlight");
document.body.append(footer); // A yellow "Made with JavaScript" line appears at the bottom
console.log("Task 11: the page ends with", document.body.lastElementChild.textContent); // Output: Task 11: the page ends with Made with JavaScript

// Task 12: Select an element and remove it from the page.
document.getElementById("ad").remove(); // The sock advert vanishes. Nobody will miss it.
console.log("Task 12: ad removed"); // Output: Task 12: ad removed

// Task 13: Change the attributes of an element.
const helpLink = document.getElementById("help-link");
helpLink.setAttribute("href", "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model");
helpLink.setAttribute("target", "_blank"); // open in a new tab, so the course page stays open
helpLink.textContent = "Read about the DOM"; // The link text changes, and clicking it opens MDN
console.log("Task 13: link opens in", helpLink.getAttribute("target")); // Output: Task 13: link opens in _blank

// Task 14: Use event listeners to change content and style when the user does something.
const themeButton = document.getElementById("theme-button");
let darkMode = false; // let, because it flips every time the button is clicked
themeButton.addEventListener("click", () => {
  darkMode = !darkMode;
  if (darkMode) {
    document.body.style.backgroundColor = "#222"; // Click "Dark mode" and the page goes dark
    document.body.style.color = "white";
    themeButton.textContent = "Light mode";
  } else {
    document.body.style.backgroundColor = "";     // an empty value goes back to the normal look
    document.body.style.color = "";
    themeButton.textContent = "Dark mode";
  }
});
title.addEventListener("mouseover", () => {
  title.style.color = "darkorange"; // Hover over the heading and it turns orange
});
