// Page checks for Day 26. Each JSDOM page has its own storage, so "two tabs" are two pages,
// and tellOtherTab() plays the browser's part: it copies the changed item across and fires
// the "storage" event in the other tab, just like a real browser does between real tabs.

const { fire, logsSince } = require("./helpers");

// jsdom doesn't lay out the page, so every scrollHeight is 0. Pretend the list is 500px tall
// inside, so we can see the page scrolling to the bottom.
function setup(window) {
  Object.defineProperty(window.HTMLElement.prototype, "scrollHeight", { configurable: true, get: () => 500 });
}

const text = (document, id) => document.getElementById(id).textContent;
const isHidden = (document, id) => document.getElementById(id).classList.contains("hidden");
const bubbles = (document) => [...document.querySelectorAll("#messages .message")];
const saved = (window) => JSON.parse(window.localStorage.getItem("chatMessages"));

function join(document, name) {
  document.getElementById("name-input").value = name;
  return fire(document.defaultView, document.getElementById("join-form"), "submit");
}

function send(document, message) {
  document.getElementById("message-input").value = message;
  return fire(document.defaultView, document.getElementById("message-form"), "submit");
}

function tellOtherTab(from, to, key) {
  const oldValue = to.localStorage.getItem(key);
  const newValue = from.localStorage.getItem(key);
  if (newValue === null) to.localStorage.removeItem(key);
  else to.localStorage.setItem(key, newValue);
  to.dispatchEvent(new to.StorageEvent("storage", { key, oldValue, newValue, storageArea: to.localStorage }));
}

// The second tab, made in the "two tabs" check and used again by the clear checks
let tabB;

const checks = [
  ["Before joining: only the name form shows, and nothing is saved", (document, window) =>
    !isHidden(document, "join-form") && isHidden(document, "chat") &&
    window.sessionStorage.getItem("chatUsername") === null],

  ["Task 9: an empty or space-only name doesn't join", (document) =>
    join(document, "   ") === false && isHidden(document, "chat")],

  ["Task 9: joining saves the name for this tab and opens the chat", (document, window, lines) => {
    const start = lines.length;
    const notStopped = join(document, "  Asha ");
    return notStopped === false && isHidden(document, "join-form") && !isHidden(document, "chat") &&
      text(document, "current-name") === "Asha" && window.sessionStorage.getItem("chatUsername") === "Asha" &&
      window.localStorage.getItem("chatUsername") === null && // not shared with other tabs
      logsSince(lines, start).includes("Asha joined the chat") &&
      text(document, "messages") === "No messages yet. Say hi!";
  }],

  ["Task 8: sending shows your name, the time and the text, on the right", (document, window) => {
    const notStopped = send(document, "  Hello, is anyone here? ");
    const [bubble] = bubbles(document);
    return notStopped === false && bubbles(document).length === 1 &&
      bubble.classList.contains("mine") &&
      bubble.querySelector(".name").textContent === "Asha" &&
      /^\d{1,2}:\d\d$/.test(bubble.querySelector(".time").textContent) &&
      bubble.querySelector(".text").textContent === "Hello, is anyone here?" &&
      document.getElementById("message-input").value === "" &&
      document.querySelector("#messages .empty") === null;
  }],

  ["Messages are saved in localStorage with name, text and time", (document, window) => {
    const [message] = saved(window);
    return saved(window).length === 1 && message.name === "Asha" &&
      message.text === "Hello, is anyone here?" && typeof message.time === "number" &&
      Math.abs(Date.now() - message.time) < 60000;
  }],

  ["Empty and space-only messages are ignored", (document, window) =>
    send(document, "") === false && send(document, "    ") === false &&
    bubbles(document).length === 1 && saved(window).length === 1],

  ["HTML in a message shows as plain text", (document) => {
    send(document, "<b>bold?</b>");
    const last = bubbles(document)[1];
    return last.querySelector(".text").textContent === "<b>bold?</b>" && last.querySelector("b") === null;
  }],

  ["The list scrolls down to the newest message", (document) =>
    document.getElementById("messages").scrollTop === 500],

  ["The time has two-digit minutes, like 9:05", (document, window) =>
    window.formatTime(new window.Date(2026, 0, 1, 9, 5).getTime()) === "9:05" &&
    window.formatTime(new window.Date(2026, 0, 1, 21, 30).getTime()) === "21:30"],

  ["After a reload you're still Asha and the messages are still there", (document, window, lines, reload) => {
    const page = reload(window).document;
    return isHidden(page, "join-form") && !isHidden(page, "chat") &&
      text(page, "current-name") === "Asha" && bubbles(page).length === 2 &&
      bubbles(page).every((bubble) => bubble.classList.contains("mine"));
  }],

  ["Change name: goes back to the name form, filled in, and logs that Asha left", (document, window, lines, reload) => {
    const page = reload(window);
    const start = page.lines.length;
    page.document.getElementById("change-name").click();
    return !isHidden(page.document, "join-form") && isHidden(page.document, "chat") &&
      page.document.getElementById("name-input").value === "Asha" &&
      logsSince(page.lines, start).includes("Asha left the chat");
  }],

  ["Tasks 3 to 6: two tabs chat live through the storage event", (document, window, lines, reload) => {
    tabB = reload(window, { newTab: true });
    // A new tab has its own empty sessionStorage, so it asks for a name of its own
    const asksForName = !isHidden(tabB.document, "join-form") && isHidden(tabB.document, "chat") &&
      tabB.document.getElementById("name-input").value === "";
    join(tabB.document, "Ravi");
    const ownNames = tabB.window.sessionStorage.getItem("chatUsername") === "Ravi" &&
      window.sessionStorage.getItem("chatUsername") === "Asha" && text(document, "current-name") === "Asha";

    send(tabB.document, "Hi Asha! Ravi here.");
    const start = lines.length;
    tellOtherTab(tabB.window, window, "chatMessages");
    const fromRavi = bubbles(document)[2];
    const inB = bubbles(tabB.document);
    return asksForName && ownNames && bubbles(document).length === 3 && !fromRavi.classList.contains("mine") &&
      fromRavi.querySelector(".name").textContent === "Ravi" &&
      fromRavi.querySelector(".text").textContent === "Hi Asha! Ravi here." &&
      logsSince(lines, start).includes("New message from Ravi: Hi Asha! Ravi here.") &&
      // In Ravi's tab it's the other way round: Asha on the left, Ravi on the right
      !inB[0].classList.contains("mine") && inB[2].classList.contains("mine");
  }],

  ["Asha's reply reaches Ravi's tab too", (document, window) => {
    send(document, "Hi Ravi 👋");
    const start = tabB.lines.length;
    tellOtherTab(window, tabB.window, "chatMessages");
    const last = bubbles(tabB.document)[3];
    return bubbles(tabB.document).length === 4 && !last.classList.contains("mine") &&
      last.querySelector(".text").textContent === "Hi Ravi 👋" &&
      logsSince(tabB.lines, start).includes("New message from Asha: Hi Ravi 👋");
  }],

  ["Other storage changes don't touch the chat", (document, window) => {
    window.localStorage.setItem("theme", "dark");
    window.dispatchEvent(new window.StorageEvent("storage", { key: "theme", newValue: "dark" }));
    return bubbles(document).length === 4;
  }],

  ["Clear chat empties the list and the saved messages", (document, window, lines) => {
    const start = lines.length;
    document.getElementById("clear-chat").click();
    return window.localStorage.getItem("chatMessages") === null && bubbles(document).length === 0 &&
      text(document, "messages") === "No messages yet. Say hi!" &&
      text(document, "current-name") === "Asha" && // still in the chat
      logsSince(lines, start).includes("You cleared the chat");
  }],

  ["Clearing in one tab clears the other tab too", (document, window) => {
    const start = tabB.lines.length;
    tellOtherTab(window, tabB.window, "chatMessages");
    return bubbles(tabB.document).length === 0 &&
      text(tabB.document, "messages") === "No messages yet. Say hi!" &&
      logsSince(tabB.lines, start).includes("Another tab cleared the chat");
  }],

  ["The chat works again after clearing", (document, window) => {
    send(document, "Fresh start!");
    return bubbles(document).length === 1 && saved(window).length === 1;
  }],
];

module.exports = { setup, checks };
