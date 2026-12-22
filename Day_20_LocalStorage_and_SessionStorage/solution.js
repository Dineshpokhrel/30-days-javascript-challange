// Day 20: LocalStorage and SessionStorage - solutions
// Open index.html in your browser, then press F12 and look at the Console.
// To see what's saved, open the Application tab (Chrome) or the Storage tab (Firefox).
// Fill in the page, then reload it: the saved parts come back.
// The // Output: comments show the very first time you open the page, with nothing saved yet.

// Task 1: Save a string to localStorage, read it back and log it.
localStorage.setItem("greeting", "Hello from localStorage!");
console.log("Task 1:", localStorage.getItem("greeting")); // Output: Task 1: Hello from localStorage!

// Task 2: Save an object to localStorage as JSON, read it back, parse it and log it.
const favouriteBook = { title: "The Long Road", pages: 420 };
localStorage.setItem("favouriteBook", JSON.stringify(favouriteBook)); // storage only keeps text, so turn it into JSON
const savedBook = JSON.parse(localStorage.getItem("favouriteBook"));  // and turn the JSON back into an object
console.log(`Task 2: ${savedBook.title}, ${savedBook.pages} pages`); // Output: Task 2: The Long Road, 420 pages

// Task 3: A form that saves a name and email to localStorage, and shows them again on page load.
const localForm = document.getElementById("local-form");
const localName = document.getElementById("local-name");
const localEmail = document.getElementById("local-email");
const localSaved = document.getElementById("local-saved");

function showLocalUser() {
  const user = JSON.parse(localStorage.getItem("localUser")); // null if nothing is saved
  if (user === null) {
    localName.value = "";
    localEmail.value = "";
    localSaved.textContent = "Nothing saved yet.";
    return;
  }
  localName.value = user.name;
  localEmail.value = user.email;
  localSaved.textContent = `Saved: ${user.name} (${user.email})`;
}

localForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stay on the page instead of reloading it
  const user = { name: localName.value, email: localEmail.value };
  localStorage.setItem("localUser", JSON.stringify(user));
  showLocalUser(); // Save "Asha" and the page says "Saved: Asha (asha@example.com)"
});

showLocalUser(); // runs on page load, so anything saved last time shows up straight away
console.log("Task 3:", localSaved.textContent); // Output: Task 3: Nothing saved yet.

// Task 4: Remove an item from localStorage, logging it before and after.
localStorage.setItem("colour", "green");
console.log(`Task 4: before removing: ${localStorage.getItem("colour")}`); // Output: Task 4: before removing: green
localStorage.removeItem("colour");
console.log(`Task 4: after removing: ${localStorage.getItem("colour")}`);  // Output: Task 4: after removing: null

// Task 5: Save a string to sessionStorage, read it back and log it.
sessionStorage.setItem("tabGreeting", "Hello from sessionStorage!");
console.log("Task 5:", sessionStorage.getItem("tabGreeting")); // Output: Task 5: Hello from sessionStorage!

// Task 6: Save an object to sessionStorage as JSON, read it back, parse it and log it.
const cart = { item: "Pizza", quantity: 2 };
sessionStorage.setItem("cart", JSON.stringify(cart));
const savedCart = JSON.parse(sessionStorage.getItem("cart"));
console.log(`Task 6: ${savedCart.quantity} x ${savedCart.item}`); // Output: Task 6: 2 x Pizza

// Task 7: A form that saves a name and email to sessionStorage, and shows them again on page load.
// The same as Task 3, but with sessionStorage: it survives a reload,
// but it's gone once you close the tab.
const sessionForm = document.getElementById("session-form");
const sessionName = document.getElementById("session-name");
const sessionEmail = document.getElementById("session-email");
const sessionSaved = document.getElementById("session-saved");

function showSessionUser() {
  const user = JSON.parse(sessionStorage.getItem("sessionUser"));
  if (user === null) {
    sessionName.value = "";
    sessionEmail.value = "";
    sessionSaved.textContent = "Nothing saved yet.";
    return;
  }
  sessionName.value = user.name;
  sessionEmail.value = user.email;
  sessionSaved.textContent = `Saved for this tab: ${user.name} (${user.email})`;
}

sessionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const user = { name: sessionName.value, email: sessionEmail.value };
  sessionStorage.setItem("sessionUser", JSON.stringify(user));
  showSessionUser();
});

showSessionUser();
console.log("Task 7:", sessionSaved.textContent); // Output: Task 7: Nothing saved yet.

// Task 8: Remove an item from sessionStorage, logging it before and after.
sessionStorage.setItem("searchWord", "pizza");
console.log(`Task 8: before removing: ${sessionStorage.getItem("searchWord")}`); // Output: Task 8: before removing: pizza
sessionStorage.removeItem("searchWord");
console.log(`Task 8: after removing: ${sessionStorage.getItem("searchWord")}`);  // Output: Task 8: after removing: null

// Task 9: Save one key and value to both storages, then log both.
function saveToBoth(key, value) {
  localStorage.setItem(key, value);
  sessionStorage.setItem(key, value);
  console.log(`Task 9: localStorage has ${localStorage.getItem(key)}`);
  console.log(`Task 9: sessionStorage has ${sessionStorage.getItem(key)}`);
}

saveToBoth("city", "Pune");
// Output:
// Task 9: localStorage has Pune
// Task 9: sessionStorage has Pune

// Task 10: Clear both storages and check that they're empty.
// We don't call this on page load, or it would wipe the forms every time.
// The "Clear everything" button (Task 14) calls it.
function clearBoth() {
  localStorage.clear();
  sessionStorage.clear();
  console.log(`Task 10: items left in localStorage: ${localStorage.length}`);
  console.log(`Task 10: items left in sessionStorage: ${sessionStorage.length}`);
  return localStorage.length === 0 && sessionStorage.length === 0;
}

// Task 11: localStorage script: save, read and remove a setting, and show it on page load.
// A dark mode that stays on after a reload
const themeButton = document.getElementById("theme-button");
const forgetTheme = document.getElementById("forget-theme");

function applyTheme() {
  const theme = localStorage.getItem("theme") || "light"; // nothing saved means light
  document.body.className = theme; // the CSS in index.html makes .dark dark
  themeButton.textContent = theme === "dark" ? "Switch to light" : "Switch to dark";
}

themeButton.addEventListener("click", () => {
  const newTheme = localStorage.getItem("theme") === "dark" ? "light" : "dark";
  localStorage.setItem("theme", newTheme);
  applyTheme(); // Click it and the page goes dark. Reload, and it's still dark.
});

forgetTheme.addEventListener("click", () => {
  localStorage.removeItem("theme");
  applyTheme(); // back to light, the default
});

applyTheme();
console.log(`Task 11: theme on load is ${document.body.className}`); // Output: Task 11: theme on load is light

// Task 12: sessionStorage script: save, read and remove a draft, and show it on page load.
// A message draft that survives a reload but not closing the tab
const draft = document.getElementById("draft");
const sendDraft = document.getElementById("send-draft");

draft.value = sessionStorage.getItem("draft") || "";

draft.addEventListener("input", () => {
  sessionStorage.setItem("draft", draft.value); // saved after every letter you type
});

sendDraft.addEventListener("click", () => {
  console.log(`Sent: ${draft.value}`); // Type "See you soon" and click Send: Sent: See you soon
  sessionStorage.removeItem("draft");  // it's sent, so we don't need the draft any more
  draft.value = "";
});
console.log(`Task 12: draft on load is "${draft.value}"`); // Output: Task 12: draft on load is ""

// Task 13: Comparison script: save to both storages and compare what each one remembers.
// Two visit counters side by side show the difference.
// Number(null) is 0, so the very first visit counts as 1.
const visitsEver = Number(localStorage.getItem("visitsEver")) + 1;
localStorage.setItem("visitsEver", visitsEver);
const visitsThisTab = Number(sessionStorage.getItem("visitsThisTab")) + 1;
sessionStorage.setItem("visitsThisTab", visitsThisTab);

const visits = document.getElementById("visits");
visits.textContent = `Visits ever: ${visitsEver}. Visits in this tab: ${visitsThisTab}.`;
// Reload: both go up. Open the page in a new tab: only "ever" goes up, "this tab" starts again at 1.
console.log("Task 13:", visits.textContent); // Output: Task 13: Visits ever: 1. Visits in this tab: 1.

// Task 14: Clear storage script: clear both storages from a button and show that it worked.
const clearAll = document.getElementById("clear-all");
const clearStatus = document.getElementById("clear-status");

clearAll.addEventListener("click", () => {
  const empty = clearBoth(); // Console: "Task 10: items left in localStorage: 0", then the same for sessionStorage
  clearStatus.textContent = empty ? "Both storages are empty." : "Something is still saved!";

  // Put the page back the way it looks with nothing saved
  showLocalUser();
  showSessionUser();
  applyTheme();
  draft.value = "";
  visits.textContent = "Visit counters cleared. Reload to start counting again.";
});
