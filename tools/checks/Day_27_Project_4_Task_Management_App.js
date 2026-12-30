// Page checks for Day 27. jsdom has no confirm() box, so setup() puts in a pretend one:
// it remembers every question and answers with window.confirmAnswer (OK unless a check says no).
// The due dates are far in the past or future, or today, so the checks pass on any day.

const { fire, logsSince } = require("./helpers");

function setup(window) {
  window.confirmAnswer = true;
  window.confirmQuestions = [];
  window.confirm = (question) => {
    window.confirmQuestions.push(question);
    return window.confirmAnswer;
  };
}

const items = (document) => [...document.querySelectorAll("#task-list .task")];
const titles = (document) => items(document).map((item) => item.querySelector("h3").textContent).join(", ");
const itemFor = (document, title) => items(document).filter((item) => item.querySelector("h3").textContent === title)[0];
const saved = (window) => JSON.parse(window.localStorage.getItem("tasks"));
const text = (document, id) => document.getElementById(id).textContent;
const field = (document, id) => document.getElementById(id).value;

function addTask(document, title, { description = "", due = "", priority = "medium" } = {}) {
  document.getElementById("title-input").value = title;
  document.getElementById("description-input").value = description;
  document.getElementById("due-input").value = due;
  document.getElementById("priority-input").value = priority;
  return fire(document.defaultView, document.getElementById("task-form"), "submit");
}

function sortBy(document, value) {
  const select = document.getElementById("sort-select");
  select.value = value;
  fire(document.defaultView, select, "change");
}

// Today in the same "2026-12-14" shape as the date input, worked out separately from the app
function today(window) {
  const now = new window.Date();
  const twoDigits = (number) => (number < 10 ? "0" : "") + number;
  return `${now.getFullYear()}-${twoDigits(now.getMonth() + 1)}-${twoDigits(now.getDate())}`;
}

const checks = [
  ["At the start: an empty list, 0 tasks left, and an Add task form", (document, window) =>
    items(document).length === 0 && text(document, "task-list") === "No tasks yet. Add one above!" &&
    text(document, "tasks-left") === "0 tasks left" && text(document, "save-button") === "Add task" &&
    document.getElementById("cancel-button").classList.contains("hidden") &&
    window.localStorage.getItem("tasks") === null],

  ["An empty or space-only title is ignored", (document, window) =>
    addTask(document, "") === false && addTask(document, "   ", { description: "No title" }) === false &&
    items(document).length === 0 && window.localStorage.getItem("tasks") === null],

  ["Task 4: adding a task shows it, saves it and empties the form", (document, window, lines) => {
    const start = lines.length;
    const notStopped = addTask(document, "  Buy milk ");
    const item = itemFor(document, "Buy milk");
    const badge = item.querySelector(".badge");
    return notStopped === false && items(document).length === 1 &&
      badge.textContent === "medium" && badge.className === "badge medium" &&
      item.querySelector(".due") === null && item.querySelectorAll("p").length === 1 && // no description, no date
      !item.querySelector("input").checked &&
      saved(window).length === 1 && saved(window)[0].title === "Buy milk" && saved(window)[0].done === false &&
      field(document, "title-input") === "" && field(document, "priority-input") === "medium" &&
      text(document, "tasks-left") === "1 task left" &&
      logsSince(lines, start).includes("Added: Buy milk");
  }],

  ["Task 5: title, description, priority and due date all show", (document, window) => {
    addTask(document, "Pay rent", { description: "Send it to Meera", due: "2020-01-15", priority: "high" });
    addTask(document, "Plan trip", { due: "2099-06-01", priority: "low" });
    addTask(document, "Call Ravi", { due: today(window) });
    const rent = itemFor(document, "Pay rent");
    const trip = itemFor(document, "Plan trip");
    return titles(document) === "Buy milk, Pay rent, Plan trip, Call Ravi" &&
      rent.querySelector(".task-body p").textContent === "Send it to Meera" &&
      rent.querySelector(".badge").className === "badge high" &&
      trip.querySelector(".due").textContent === "Due 2099-06-01" &&
      text(document, "tasks-left") === "4 tasks left";
  }],

  ["Overdue tasks are highlighted, but not future ones or ones due today", (document, window) =>
    itemFor(document, "Pay rent").classList.contains("overdue") &&
    itemFor(document, "Pay rent").querySelector(".due").textContent === "Overdue! Was due 2020-01-15" &&
    !itemFor(document, "Plan trip").classList.contains("overdue") &&
    !itemFor(document, "Call Ravi").classList.contains("overdue") &&
    itemFor(document, "Call Ravi").querySelector(".due").textContent === "Due " + today(window) &&
    !itemFor(document, "Buy milk").classList.contains("overdue")],

  ["Ticking a task marks it done, saves it, and it's no longer overdue", (document, window) => {
    itemFor(document, "Pay rent").querySelector("input").click();
    const rent = itemFor(document, "Pay rent");
    return rent.classList.contains("done") && !rent.classList.contains("overdue") &&
      rent.querySelector("input").checked && saved(window)[1].done === true &&
      text(document, "tasks-left") === "3 tasks left";
  }],

  ["Unticking makes it active again", (document, window) => {
    itemFor(document, "Call Ravi").querySelector("input").click();
    itemFor(document, "Call Ravi").querySelector("input").click();
    const ravi = itemFor(document, "Call Ravi");
    return !ravi.classList.contains("done") && saved(window)[3].done === false &&
      text(document, "tasks-left") === "3 tasks left";
  }],

  ["Filters: Active, Done and All, while the counter stays the same", (document) => {
    document.getElementById("show-active").click();
    const active = titles(document) === "Buy milk, Plan trip, Call Ravi" &&
      document.getElementById("show-active").classList.contains("active") &&
      !document.getElementById("show-all").classList.contains("active");
    document.getElementById("show-done").click();
    const done = titles(document) === "Pay rent" && text(document, "tasks-left") === "3 tasks left";
    document.getElementById("show-all").click();
    return active && done && titles(document) === "Buy milk, Pay rent, Plan trip, Call Ravi" &&
      document.getElementById("show-all").classList.contains("active") &&
      !document.getElementById("show-done").classList.contains("active");
  }],

  ["A filter with nothing in it says so", (document) => {
    document.getElementById("show-active").click();
    // Ticking redraws the list, so look the first task up again each time
    for (let left = items(document).length; left > 0; left--) {
      items(document)[0].querySelector("input").click(); // finish everything
    }
    const nothing = items(document).length === 0 && text(document, "task-list") === "Nothing to show here." &&
      text(document, "tasks-left") === "0 tasks left";
    document.getElementById("show-all").click();
    for (const title of ["Buy milk", "Plan trip", "Call Ravi"]) {
      itemFor(document, title).querySelector("input").click(); // and undo it
    }
    return nothing && text(document, "tasks-left") === "3 tasks left";
  }],

  ["Sort by due date (no date goes last), by priority, then back to order added", (document, window) => {
    sortBy(document, "due");
    const byDue = titles(document) === "Pay rent, Call Ravi, Plan trip, Buy milk";
    sortBy(document, "priority");
    const byPriority = titles(document) === "Pay rent, Buy milk, Call Ravi, Plan trip"; // ties keep their order
    sortBy(document, "added");
    return byDue && byPriority && titles(document) === "Buy milk, Pay rent, Plan trip, Call Ravi" &&
      saved(window).map((task) => task.title).join(", ") === "Buy milk, Pay rent, Plan trip, Call Ravi";
  }],

  ["Sorting works together with a filter", (document) => {
    document.getElementById("show-active").click();
    sortBy(document, "priority");
    const result = titles(document) === "Buy milk, Call Ravi, Plan trip";
    sortBy(document, "added");
    document.getElementById("show-all").click();
    return result;
  }],

  ["Task 7: Edit fills the form and switches the button to Save changes", (document) => {
    itemFor(document, "Pay rent").querySelector("button.secondary").click();
    return field(document, "title-input") === "Pay rent" &&
      field(document, "description-input") === "Send it to Meera" &&
      field(document, "due-input") === "2020-01-15" && field(document, "priority-input") === "high" &&
      text(document, "save-button") === "Save changes" &&
      !document.getElementById("cancel-button").classList.contains("hidden");
  }],

  ["Task 8: saving an edit changes the task in its place, keeps it done, and saves it", (document, window, lines) => {
    const start = lines.length;
    const notStopped = addTask(document, "Pay rent and bills", { description: "", due: "2099-01-01", priority: "medium" });
    const task = saved(window)[1];
    const item = itemFor(document, "Pay rent and bills");
    return notStopped === false && titles(document) === "Buy milk, Pay rent and bills, Plan trip, Call Ravi" &&
      task.title === "Pay rent and bills" && task.description === "" && task.due === "2099-01-01" &&
      task.priority === "medium" && task.done === true && item.classList.contains("done") &&
      item.querySelectorAll("p").length === 1 &&
      text(document, "save-button") === "Add task" && field(document, "title-input") === "" &&
      document.getElementById("cancel-button").classList.contains("hidden") &&
      logsSince(lines, start).includes("Updated: Pay rent and bills");
  }],

  ["An empty title doesn't save an edit either", (document, window) => {
    itemFor(document, "Plan trip").querySelector("button.secondary").click();
    addTask(document, "  ", { due: "2099-06-01", priority: "low" });
    const unchanged = saved(window)[2].title === "Plan trip" && titles(document).includes("Plan trip") &&
      text(document, "save-button") === "Save changes";
    document.getElementById("cancel-button").click();
    return unchanged;
  }],

  ["Cancel empties the form, and the next save adds a new task", (document, window) => {
    itemFor(document, "Plan trip").querySelector("button.secondary").click();
    document.getElementById("cancel-button").click();
    const cleared = field(document, "title-input") === "" && field(document, "due-input") === "" &&
      field(document, "priority-input") === "medium" && text(document, "save-button") === "Add task";
    addTask(document, "Water plants", { priority: "low" });
    return cleared && saved(window).length === 5 && saved(window)[2].title === "Plan trip" &&
      titles(document) === "Buy milk, Pay rent and bills, Plan trip, Call Ravi, Water plants";
  }],

  ["Task 10: saying no to the confirm box keeps the task", (document, window) => {
    window.confirmAnswer = false;
    itemFor(document, "Water plants").querySelector(".delete").click();
    window.confirmAnswer = true;
    return window.confirmQuestions[window.confirmQuestions.length - 1] === "Delete \"Water plants\"?" &&
      items(document).length === 5 && saved(window).length === 5;
  }],

  ["Task 9: saying OK deletes the task and saves the list", (document, window, lines) => {
    const start = lines.length;
    itemFor(document, "Water plants").querySelector(".delete").click();
    return titles(document) === "Buy milk, Pay rent and bills, Plan trip, Call Ravi" &&
      saved(window).length === 4 && text(document, "tasks-left") === "3 tasks left" &&
      logsSince(lines, start).includes("Deleted: Water plants");
  }],

  ["Deleting the task you're editing resets the form", (document, window) => {
    addTask(document, "Temporary");
    itemFor(document, "Temporary").querySelector("button.secondary").click();
    itemFor(document, "Temporary").querySelector(".delete").click();
    const reset = text(document, "save-button") === "Add task" && field(document, "title-input") === "";
    addTask(document, "Not an edit");
    const added = saved(window).length === 5 && titles(document).endsWith("Call Ravi, Not an edit");
    window.confirmAnswer = true;
    itemFor(document, "Not an edit").querySelector(".delete").click();
    return reset && added && saved(window).length === 4;
  }],

  ["HTML in a title shows as plain text", (document) => {
    addTask(document, "<b>Bold</b> move");
    const item = itemFor(document, "<b>Bold</b> move");
    const plain = item !== undefined && item.querySelector("b") === null;
    item.querySelector(".delete").click();
    return plain && items(document).length === 4;
  }],

  ["After a reload every task is back, with its done state and overdue colour", (document, window, lines, reload) => {
    window.localStorage.setItem("tasks", JSON.stringify(saved(window).concat({
      title: "Renew passport", description: "", due: "2021-03-01", priority: "high", done: false,
    })));
    const page = reload(window).document;
    return titles(page) === "Buy milk, Pay rent and bills, Plan trip, Call Ravi, Renew passport" &&
      itemFor(page, "Pay rent and bills").classList.contains("done") &&
      itemFor(page, "Pay rent and bills").querySelector("input").checked &&
      itemFor(page, "Renew passport").classList.contains("overdue") &&
      text(page, "tasks-left") === "4 tasks left";
  }],

  ["Sorting by due date puts every task without a date last, in the order added", (document, window, lines, reload) => {
    const page = reload(window).document;
    addTask(page, "Read a book");
    sortBy(page, "due");
    return titles(page) === "Renew passport, Call Ravi, Pay rent and bills, Plan trip, Buy milk, Read a book";
  }],
];

module.exports = { setup, checks };
