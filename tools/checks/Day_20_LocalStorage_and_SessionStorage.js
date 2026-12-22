// Page checks for Day 20. Saved data only shows its worth after a reload,
// so many checks call reload(window) for an F5 in the same tab,
// or reload(window, { newTab: true }) to open the page in a fresh tab.

const { fire, typeInto, logsSince } = require("./helpers");

const fillForm = (document, start, name, email) => {
  document.getElementById(`${start}-name`).value = name;
  document.getElementById(`${start}-email`).value = email;
  return fire(document.defaultView, document.getElementById(`${start}-form`), "submit");
};

module.exports = [
  ["Tasks 1, 2 and 9: the values are really in storage", (document, window) =>
    window.localStorage.getItem("greeting") === "Hello from localStorage!" &&
    JSON.parse(window.localStorage.getItem("favouriteBook")).pages === 420 &&
    window.localStorage.getItem("city") === "Pune" &&
    window.sessionStorage.getItem("city") === "Pune"],

  ["Tasks 4 and 8: the removed items are gone", (document, window) =>
    window.localStorage.getItem("colour") === null && window.sessionStorage.getItem("searchWord") === null],

  ["Task 3: submitting the form saves to localStorage, without reloading the page", (document, window) => {
    const notStopped = fillForm(document, "local", "Asha", "asha@example.com");
    const saved = JSON.parse(window.localStorage.getItem("localUser"));
    return notStopped === false && saved.name === "Asha" && saved.email === "asha@example.com" &&
      document.getElementById("local-saved").textContent === "Saved: Asha (asha@example.com)";
  }],

  ["Task 3: after a reload, and in a new tab, the form is filled in again", (document, window, lines, reload) => {
    const sameTab = reload(window).document;
    const newTab = reload(window, { newTab: true }).document;
    return [sameTab, newTab].every((page) =>
      page.getElementById("local-name").value === "Asha" &&
      page.getElementById("local-saved").textContent === "Saved: Asha (asha@example.com)");
  }],

  ["Task 7: the sessionStorage form survives a reload, but not a new tab", (document, window, lines, reload) => {
    fillForm(document, "session", "Ravi", "ravi@example.com");
    const sameTab = reload(window).document;
    const newTab = reload(window, { newTab: true }).document;
    return sameTab.getElementById("session-name").value === "Ravi" &&
      sameTab.getElementById("session-saved").textContent === "Saved for this tab: Ravi (ravi@example.com)" &&
      newTab.getElementById("session-name").value === "" &&
      newTab.getElementById("session-saved").textContent === "Nothing saved yet.";
  }],

  ["Task 11: the dark theme is saved and still on after a reload", (document, window, lines, reload) => {
    document.getElementById("theme-button").click();
    const dark = document.body.className === "dark" && window.localStorage.getItem("theme") === "dark" &&
      document.getElementById("theme-button").textContent === "Switch to light";
    const reloaded = reload(window).document;
    return dark && reloaded.body.className === "dark";
  }],

  ["Task 11: 'Forget my theme' removes it and goes back to light", (document, window) => {
    document.getElementById("forget-theme").click();
    return window.localStorage.getItem("theme") === null && document.body.className === "light" &&
      document.getElementById("theme-button").textContent === "Switch to dark";
  }],

  ["Task 12: the draft is kept on reload, gone in a new tab, and Send logs and removes it", (document, window, lines, reload) => {
    typeInto(window, document.getElementById("draft"), "See you soon");
    const sameTab = reload(window).document;
    const newTab = reload(window, { newTab: true }).document;
    const start = lines.length;
    document.getElementById("send-draft").click();
    return sameTab.getElementById("draft").value === "See you soon" &&
      newTab.getElementById("draft").value === "" &&
      logsSince(lines, start).join("|") === "Sent: See you soon" &&
      window.sessionStorage.getItem("draft") === null &&
      document.getElementById("draft").value === "";
  }],

  ["Task 13: a reload counts up both, a new tab starts 'this tab' again", (document, window, lines, reload) => {
    const second = reload(window);
    const third = reload(second.window);
    const newTab = reload(third.window, { newTab: true }).document;
    return document.getElementById("visits").textContent === "Visits ever: 1. Visits in this tab: 1." &&
      third.document.getElementById("visits").textContent === "Visits ever: 3. Visits in this tab: 3." &&
      newTab.getElementById("visits").textContent === "Visits ever: 4. Visits in this tab: 1.";
  }],

  ["Tasks 10 and 14: 'Clear everything' empties both storages and resets the page", (document, window, lines) => {
    document.getElementById("theme-button").click(); // save something first, so there's something to clear
    const start = lines.length;
    document.getElementById("clear-all").click();
    return window.localStorage.length === 0 && window.sessionStorage.length === 0 &&
      logsSince(lines, start).join("|") ===
        "Task 10: items left in localStorage: 0|Task 10: items left in sessionStorage: 0" &&
      document.getElementById("clear-status").textContent === "Both storages are empty." &&
      document.getElementById("local-saved").textContent === "Nothing saved yet." &&
      document.getElementById("local-name").value === "" &&
      document.body.className === "light";
  }],
];
