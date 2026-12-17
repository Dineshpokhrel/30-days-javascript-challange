// Day 10: Event Handling - solutions
// Open index.html in your browser, then press F12 and look at the Console.
// Nothing happens until you click, hover or type, so try every part of the page.

// Task 1: Add a click listener to a button that changes the text of a paragraph.
const greetButton = document.getElementById("greet-button");
const greetMessage = document.getElementById("greet-message");
greetButton.addEventListener("click", () => {
  greetMessage.textContent = "Hello there!"; // Click "Say hello" and the message changes
});

// Task 2: Add a double-click listener to an image that toggles whether you can see it.
const photo = document.getElementById("photo");
photo.addEventListener("dblclick", () => {
  // We fade it almost to nothing instead of hiding it completely.
  // A fully hidden picture can't be double-clicked again to bring it back!
  photo.style.opacity = photo.style.opacity === "0.1" ? "1" : "0.1";
});

// Task 3: Add a mouseover listener that changes an element's background color.
const hoverCard = document.getElementById("hover-card");
hoverCard.addEventListener("mouseover", () => {
  hoverCard.style.backgroundColor = "lightblue"; // Hover over the card and it turns light blue
});

// Task 4: Add a mouseout listener that resets the background color.
hoverCard.addEventListener("mouseout", () => {
  hoverCard.style.backgroundColor = ""; // an empty value goes back to whatever the CSS says
});

// Task 5: Add a keydown listener to an input that logs the key pressed.
const search = document.getElementById("search");
search.addEventListener("keydown", (event) => {
  console.log(`Key pressed: ${event.key}`); // Type "h" and the Console shows: Key pressed: h
});

// Task 6: Add a keyup listener to the input that shows its current value in a paragraph.
// keyup, not keydown: by the time the key comes back up, the letter is in the box.
const typed = document.getElementById("typed");
search.addEventListener("keyup", () => {
  typed.textContent = `You typed: ${search.value}`; // Type "hi" and the paragraph says "You typed: hi"
});

// Task 7: Add a submit listener to a form that stops the normal submit and logs the form data.
const signup = document.getElementById("signup");
const signupName = document.getElementById("signup-name");
const signupEmail = document.getElementById("signup-email");
signup.addEventListener("submit", (event) => {
  event.preventDefault(); // without this, the browser reloads the page and our log vanishes
  console.log(`Signed up: ${signupName.value} (${signupEmail.value})`); // Console: Signed up: Asha (asha@example.com)
});

// Task 8: Add a change listener to a select that shows the chosen value in a paragraph.
const flavor = document.getElementById("flavor");
const flavorChoice = document.getElementById("flavor-choice");
flavor.addEventListener("change", () => {
  flavorChoice.textContent = `You picked: ${flavor.value}`; // Pick Chocolate and it says "You picked: chocolate"
});

// Task 9: Use event delegation: one click listener on a list logs whichever item was clicked.
const menu = document.getElementById("menu");
menu.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") { // clicks on the gaps between items land on the ul itself
    console.log(`You chose: ${event.target.textContent}`); // Click Waffles and the Console shows: You chose: Waffles
  }
});

// Task 10: Listen on a parent element for events from children that are added later.
const notes = document.getElementById("notes");
const addNote = document.getElementById("add-note");
let noteCount = 0;
addNote.addEventListener("click", () => {
  noteCount++;
  const note = document.createElement("div");
  note.textContent = `Note ${noteCount}`;
  notes.append(note); // Each click on "Add a note" adds a new note
});
// This one listener was set up before any notes existed, and it still works for all of them.
notes.addEventListener("click", (event) => {
  if (event.target !== notes) { // ignore clicks on the empty parent itself
    event.target.classList.toggle("done"); // Click a note to cross it out, and again to bring it back
  }
});

// Task 11: Click a button to change the text of a paragraph.
// This time we count, so every click changes the text again.
const countButton = document.getElementById("count-button");
const countMessage = document.getElementById("count-message");
let clicks = 0;
countButton.addEventListener("click", () => {
  clicks++;
  countMessage.textContent = `Clicked ${clicks} ${clicks === 1 ? "time" : "times"}`; // "Clicked 1 time", "Clicked 2 times"...
});

// Task 12: Use mouseover and mouseout to change an element's background color.
const luckyBox = document.getElementById("lucky-box");
luckyBox.addEventListener("mouseover", () => {
  luckyBox.style.backgroundColor = "gold"; // Hover over the lucky box and it turns gold
  luckyBox.textContent = "You found the gold!";
});
luckyBox.addEventListener("mouseout", () => {
  luckyBox.style.backgroundColor = "";
  luckyBox.textContent = "Lucky box";
});

// Task 13: Log key presses with keydown, and show the input's value with keyup.
const chat = document.getElementById("chat");
const chatPreview = document.getElementById("chat-preview");
chat.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    console.log("Message sent:", chat.value); // Press Enter and the Console shows the whole message
  } else {
    console.log("Key:", event.key);
  }
});
chat.addEventListener("keyup", () => {
  chatPreview.textContent = `Typed so far: ${chat.value} (${chat.value.length} characters)`;
});

// Task 14: Handle a form submit and a change on a select.
const order = document.getElementById("order");
const drink = document.getElementById("drink");
const drinkChoice = document.getElementById("drink-choice");
const orderStatus = document.getElementById("order-status");
drink.addEventListener("change", () => {
  drinkChoice.textContent = `Drink: ${drink.value}`; // Pick Coffee and it says "Drink: coffee"
});
order.addEventListener("submit", (event) => {
  event.preventDefault();
  orderStatus.textContent = `One ${drink.value}, coming right up!`; // Click "Order" and the status updates
  console.log("Order placed:", drink.value);
});

// Task 15: Use event delegation for children that are added later.
const todo = document.getElementById("todo");
const addTodo = document.getElementById("add-todo");
let todoCount = 0;
addTodo.addEventListener("click", () => {
  todoCount++;
  const item = document.createElement("li");
  item.textContent = `To-do ${todoCount}`;
  todo.append(item);
});
todo.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    console.log(`Finished: ${event.target.textContent}`);
    event.target.remove(); // Click a to-do and it's done, so it disappears
  }
});
