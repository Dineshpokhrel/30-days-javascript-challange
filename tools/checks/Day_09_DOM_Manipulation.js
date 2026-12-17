// Page checks for Day 09. tools/verify.js loads index.html, runs solution.js,
// then runs each check below against the page. A check returns true when it passes.
// Checks that click or hover run in order, on the same page.

const fs = require("fs");
const path = require("path");
const { fire } = require("./helpers");

const dayFolder = path.join(__dirname, "..", "..", "Day_09_DOM_Manipulation");
const hover = fire; // hover(window, element, "mouseover") reads nicely in the checks below

module.exports = [
  ["Task 1: the heading text changed", (document) =>
    document.getElementById("title").textContent === "Our Weekend Plans"],

  ["Task 2: the note has a light blue background", (document) =>
    document.querySelector(".note").style.backgroundColor === "lightblue"],

  ["Task 3: a new div was added to the body", (document) =>
    [...document.querySelectorAll("body > div")].some((div) => div.textContent === "Have a great weekend!")],

  ["Task 4: a third plan was added to the list", (document) => {
    const plans = [...document.querySelectorAll("#plans li")].map((item) => item.textContent);
    return plans.length === 3 && plans[2] === "Visit Grandma";
  }],

  ["Task 5: the old news paragraph is gone", (document) =>
    document.getElementById("old-news") === null],

  ["Task 6: the last packing item was removed", (document) => {
    const items = [...document.querySelectorAll("#packing li")].map((item) => item.textContent);
    return items.join(",") === "Tent,Snacks";
  }],

  ["Task 7: the photo points at a new image that really exists", (document) => {
    const src = document.getElementById("photo").getAttribute("src");
    return src === "../public/image/js2.png" && fs.existsSync(path.join(dayFolder, src));
  }],

  ["Task 8: the status line gained 'highlight' and lost 'faded'", (document) => {
    const classes = document.getElementById("status").classList;
    return classes.contains("highlight") && !classes.contains("faded");
  }],

  ["Task 9: clicking Like changes the message", (document) => {
    const before = document.getElementById("like-message").textContent;
    document.getElementById("like-button").click();
    const after = document.getElementById("like-message").textContent;
    return before === "Nobody has liked this yet." && after === "Thanks for the like!";
  }],

  ["Task 10: hovering turns the border red, leaving turns it black", (document, window) => {
    const box = document.getElementById("hover-box");
    hover(window, box, "mouseover");
    const red = box.style.borderColor === "red";
    hover(window, box, "mouseout");
    return red && box.style.borderColor === "black";
  }],

  ["Task 11: the page ends with a highlighted footer div", (document) => {
    const last = document.body.lastElementChild;
    return last.tagName === "DIV" && last.textContent === "Made with JavaScript" && last.classList.contains("highlight");
  }],

  ["Task 12: the ad is gone", (document) =>
    document.getElementById("ad") === null],

  ["Task 13: the help link points at MDN and opens in a new tab", (document) => {
    const link = document.getElementById("help-link");
    return link.getAttribute("href").startsWith("https://developer.mozilla.org/")
      && link.getAttribute("target") === "_blank"
      && link.textContent === "Read about the DOM";
  }],

  ["Task 14: the theme button switches dark mode on and off", (document) => {
    const button = document.getElementById("theme-button");
    button.click();
    const dark = document.body.style.backgroundColor !== "" && button.textContent === "Light mode";
    button.click();
    return dark && document.body.style.backgroundColor === "" && button.textContent === "Dark mode";
  }],

  ["Task 14: hovering over the heading turns it orange", (document, window) => {
    const title = document.getElementById("title");
    hover(window, title, "mouseover");
    return title.style.color === "darkorange";
  }],

  ["The playground box used by the Lesson is untouched", (document) =>
    document.getElementById("greeting").textContent === "Hi there"
    && document.querySelector(".tip").textContent === "Tip: drink some water"
    && document.getElementById("playground").children.length === 2],
];
