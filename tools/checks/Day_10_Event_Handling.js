// Page checks for Day 10. Nothing in solution.js happens until the user does something,
// so most checks click, hover, type or submit, then look at the page and the Console.

const { fire, typeInto, choose, logsSince } = require("./helpers");

module.exports = [
  ["Task 1: clicking 'Say hello' changes the message", (document) => {
    document.getElementById("greet-button").click();
    return document.getElementById("greet-message").textContent === "Hello there!";
  }],

  ["Task 2: double-clicking the photo fades it, and again brings it back", (document, window) => {
    const photo = document.getElementById("photo");
    fire(window, photo, "dblclick");
    const faded = photo.style.opacity === "0.1";
    fire(window, photo, "dblclick");
    return faded && photo.style.opacity === "1";
  }],

  ["Tasks 3 and 4: hovering colors the card, leaving resets it", (document, window) => {
    const card = document.getElementById("hover-card");
    fire(window, card, "mouseover");
    const blue = card.style.backgroundColor === "lightblue";
    fire(window, card, "mouseout");
    return blue && card.style.backgroundColor === "";
  }],

  ["Task 5: each key pressed in the search box is logged", (document, window, consoleLines) => {
    const start = consoleLines.length;
    typeInto(window, document.getElementById("search"), "hi");
    return logsSince(consoleLines, start).join("|") === "Key pressed: h|Key pressed: i";
  }],

  ["Task 6: the paragraph shows what's in the search box", (document) =>
    document.getElementById("typed").textContent === "You typed: hi"],

  ["Task 7: submitting the signup form is stopped and the data is logged", (document, window, consoleLines) => {
    document.getElementById("signup-name").value = "Asha";
    document.getElementById("signup-email").value = "asha@example.com";
    const start = consoleLines.length;
    const notPrevented = fire(window, document.getElementById("signup"), "submit");
    return notPrevented === false
      && logsSince(consoleLines, start).join("|") === "Signed up: Asha (asha@example.com)";
  }],

  ["Task 8: picking a flavor shows it in the paragraph", (document, window) => {
    choose(window, document.getElementById("flavor"), "chocolate");
    return document.getElementById("flavor-choice").textContent === "You picked: chocolate";
  }],

  ["Task 9: clicking a menu item logs it, clicking the list itself doesn't", (document, window, consoleLines) => {
    const menu = document.getElementById("menu");
    const start = consoleLines.length;
    menu.children[1].click();
    menu.click();
    return logsSince(consoleLines, start).join("|") === "You chose: Waffles";
  }],

  ["Task 10: notes added later can be crossed out and back", (document) => {
    const addNote = document.getElementById("add-note");
    addNote.click();
    addNote.click();
    const notes = document.getElementById("notes");
    const second = notes.children[1];
    second.click();
    const crossed = second.classList.contains("done") && !notes.children[0].classList.contains("done");
    second.click();
    return notes.children.length === 2 && second.textContent === "Note 2" && crossed && !second.classList.contains("done");
  }],

  ["Task 11: the counter says 'time' once, then 'times'", (document) => {
    const button = document.getElementById("count-button");
    const message = document.getElementById("count-message");
    button.click();
    const once = message.textContent === "Clicked 1 time";
    button.click();
    button.click();
    return once && message.textContent === "Clicked 3 times";
  }],

  ["Task 12: the lucky box turns gold on hover and resets after", (document, window) => {
    const box = document.getElementById("lucky-box");
    fire(window, box, "mouseover");
    const gold = box.style.backgroundColor === "gold" && box.textContent === "You found the gold!";
    fire(window, box, "mouseout");
    return gold && box.style.backgroundColor === "" && box.textContent === "Lucky box";
  }],

  ["Task 13: chat keys are logged, Enter logs the message, and the preview updates", (document, window, consoleLines) => {
    const chat = document.getElementById("chat");
    const start = consoleLines.length;
    typeInto(window, chat, "yo");
    fire(window, chat, "keydown", { key: "Enter" });
    return logsSince(consoleLines, start).join("|") === "Key: y|Key: o|Message sent: yo"
      && document.getElementById("chat-preview").textContent === "Typed so far: yo (2 characters)";
  }],

  ["Task 14: changing the drink updates the text, ordering is stopped and confirmed", (document, window, consoleLines) => {
    choose(window, document.getElementById("drink"), "coffee");
    const changed = document.getElementById("drink-choice").textContent === "Drink: coffee";
    const start = consoleLines.length;
    const notPrevented = fire(window, document.getElementById("order"), "submit");
    return changed && notPrevented === false
      && document.getElementById("order-status").textContent === "One coffee, coming right up!"
      && logsSince(consoleLines, start).join("|") === "Order placed: coffee";
  }],

  ["Task 15: to-dos added later disappear when clicked", (document, window, consoleLines) => {
    const addTodo = document.getElementById("add-todo");
    addTodo.click();
    addTodo.click();
    const todo = document.getElementById("todo");
    const start = consoleLines.length;
    todo.children[0].click();
    return todo.children.length === 1 && todo.children[0].textContent === "To-do 2"
      && logsSince(consoleLines, start).join("|") === "Finished: To-do 1";
  }],

  ["The playground box used by the Lesson is untouched", (document) =>
    document.getElementById("demo-message").textContent === "Nothing has happened yet."
    && document.getElementById("demo-list").children.length === 2],
];
