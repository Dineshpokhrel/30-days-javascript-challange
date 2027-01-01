// Page checks for Day 29. jsdom has no confirm() box, so setup() puts in a pretend one that
// remembers each question and answers with window.confirmAnswer (OK unless a check says no).

const { fire, logsSince } = require("./helpers");

function setup(window) {
  window.confirmAnswer = true;
  window.confirmQuestions = [];
  window.confirm = (question) => {
    window.confirmQuestions.push(question);
    return window.confirmAnswer;
  };
}

const posts = (document) => [...document.querySelectorAll("#feed .post")];
const authors = (document) => posts(document).map((post) => post.querySelector(".author").textContent).join(", ");
const postBy = (document, author, index = 0) =>
  posts(document).filter((post) => post.querySelector(".author").textContent === author)[index];
const postWith = (document, words) =>
  posts(document).filter((post) => post.querySelector(".text").textContent === words)[0];
const text = (document, id) => document.getElementById(id).textContent;
const isHidden = (document, id) => document.getElementById(id).classList.contains("hidden");
const saved = (window) => JSON.parse(window.localStorage.getItem("posts"));
const stats = (document) => ["stat-posts", "stat-likes", "stat-comments"].map((id) => text(document, id)).join(" ");

function logIn(document, name) {
  document.getElementById("username-input").value = name;
  return fire(document.defaultView, document.getElementById("login-form"), "submit");
}

function type(document, words) {
  const input = document.getElementById("post-input");
  input.value = words;
  fire(document.defaultView, input, "input");
}

function post(document, words) {
  type(document, words);
  return fire(document.defaultView, document.getElementById("post-form"), "submit");
}

function comment(document, postItem, words) {
  postItem.querySelector(".comment-form input").value = words;
  return fire(document.defaultView, postItem.querySelector(".comment-form"), "submit");
}

const checks = [
  ["At the start: only the login form, and nobody is logged in", (document, window) =>
    !isHidden(document, "login-form") && isHidden(document, "dashboard") && isHidden(document, "user-box") &&
    window.localStorage.getItem("hiveUser") === null],

  ["The first visit saves a few starter posts from other people", (document, window) =>
    authors(document) === "Meera, Ravi, Kabir" && saved(window).length === 3 &&
    saved(window)[0].text === "Just finished my first JavaScript project! 🎉"],

  ["An empty username doesn't log in", (document) =>
    logIn(document, "   ") === false && isHidden(document, "dashboard")],

  ["Tasks 3 and 4: logging in saves the name and shows the dashboard", (document, window, lines) => {
    const start = lines.length;
    const notStopped = logIn(document, "  Asha ");
    return notStopped === false && window.localStorage.getItem("hiveUser") === "Asha" &&
      text(document, "current-user") === "Asha" && isHidden(document, "login-form") &&
      !isHidden(document, "dashboard") && !isHidden(document, "user-box") &&
      logsSince(lines, start).includes("Logged in as Asha");
  }],

  ["Task 7: each starter post shows its author, time, text, likes and comments", (document) => {
    const meera = postBy(document, "Meera");
    return meera.querySelector(".avatar").textContent === "M" &&
      meera.querySelector(".time").textContent === "5 min ago" &&
      postBy(document, "Ravi").querySelector(".time").textContent === "2 h ago" &&
      postBy(document, "Kabir").querySelector(".time").textContent === "1 day ago" &&
      meera.querySelector(".like").textContent === "♡ 2" &&
      meera.querySelector(".comment-count").textContent === "💬 1" &&
      meera.querySelector(".comments li").textContent === "RaviWell done!" &&
      meera.querySelector(".comments strong").textContent === "Ravi";
  }],

  ["Other people's posts have no Delete button and no \"mine\" style", (document) =>
    posts(document).every((item) => item.querySelector(".delete") === null && !item.classList.contains("mine")) &&
    text(document, "stat-posts") === "0"],

  ["timeAgo gives minutes, hours and days", (document, window) => {
    const now = window.Date.now();
    return window.timeAgo(now) === "just now" && window.timeAgo(now - 59 * 60 * 1000) === "59 min ago" &&
      window.timeAgo(now - 23 * 60 * 60 * 1000) === "23 h ago" &&
      window.timeAgo(now - 3 * 24 * 60 * 60 * 1000) === "3 days ago";
  }],

  ["The counter follows your typing, turns red near the end, and the box stops at 280", (document) => {
    type(document, "Hello");
    const five = text(document, "char-count") === "5 / 280" &&
      !document.getElementById("char-count").classList.contains("almost");
    type(document, "a".repeat(265));
    const almost = text(document, "char-count") === "265 / 280" &&
      document.getElementById("char-count").classList.contains("almost");
    type(document, "");
    return five && almost && text(document, "char-count") === "0 / 280" &&
      document.getElementById("post-input").getAttribute("maxlength") === "280";
  }],

  ["Empty posts and posts over 280 characters are ignored", (document, window) =>
    post(document, "") === false && post(document, "   \n  ") === false && post(document, "b".repeat(281)) === false &&
    posts(document).length === 3 && saved(window).length === 3],

  ["Task 6: a new post goes on top with your name, \"just now\" and a Delete button", (document, window, lines) => {
    const start = lines.length;
    const notStopped = post(document, "  Hello Hive! 👋 ");
    const top = posts(document)[0];
    return notStopped === false && authors(document) === "Asha, Meera, Ravi, Kabir" &&
      top.querySelector(".text").textContent === "Hello Hive! 👋" &&
      top.querySelector(".time").textContent === "just now" &&
      top.classList.contains("mine") && top.classList.contains("new") && top.querySelector(".delete") !== null &&
      top.querySelector(".like").textContent === "♡ 0" &&
      saved(window)[0].author === "Asha" && saved(window).length === 4 &&
      document.getElementById("post-input").value === "" && text(document, "char-count") === "0 / 280" &&
      logsSince(lines, start).includes("Posted: Hello Hive! 👋");
  }],

  ["Newest first: a second post goes above the first", (document) => {
    post(document, "Second post, still learning.");
    return posts(document)[0].querySelector(".text").textContent === "Second post, still learning." &&
      posts(document)[1].querySelector(".text").textContent === "Hello Hive! 👋" && text(document, "stat-posts") === "2";
  }],

  ["HTML in a post shows as plain text", (document) => {
    post(document, "<img src=x> <b>bold?</b>");
    const top = posts(document)[0];
    return top.querySelector(".text").textContent === "<img src=x> <b>bold?</b>" &&
      top.querySelector(".text img") === null && top.querySelector(".text b") === null;
  }],

  ["Task 9: liking a post adds your like, and clicking again takes it back", (document, window, lines) => {
    const start = lines.length;
    postBy(document, "Meera").querySelector(".like").click();
    const liked = postBy(document, "Meera").querySelector(".like");
    const likedOk = liked.textContent === "♥ 3" && liked.classList.contains("liked") &&
      saved(window)[3].likes.includes("Asha");
    postBy(document, "Meera").querySelector(".like").click();
    const unliked = postBy(document, "Meera").querySelector(".like");
    return likedOk && unliked.textContent === "♡ 2" && !unliked.classList.contains("liked") &&
      !saved(window)[3].likes.includes("Asha") &&
      logsSince(lines, start).includes("Liked Meera's post") && logsSince(lines, start).includes("Unliked Meera's post");
  }],

  ["Task 10: commenting adds the comment and updates the count, and empty comments are ignored", (document, window, lines) => {
    const start = lines.length;
    const notStopped = comment(document, postBy(document, "Ravi"), "  Mine are all called cookie. ");
    const ravi = postBy(document, "Ravi");
    const lastComment = [...ravi.querySelectorAll(".comments li")].pop();
    const added = notStopped === false && ravi.querySelector(".comment-count").textContent === "💬 1" &&
      lastComment.querySelector("strong").textContent === "Asha" &&
      lastComment.querySelector("span").textContent === "Mine are all called cookie." &&
      saved(window)[4].comments.length === 1;
    comment(document, postBy(document, "Ravi"), "   ");
    return added && postBy(document, "Ravi").querySelector(".comment-count").textContent === "💬 1" &&
      logsSince(lines, start).includes("Asha commented on Ravi's post: Mine are all called cookie.");
  }],

  ["Stats: likes and comments on your posts, from you and from others", (document, window, lines, reload) => {
    const before = stats(document) === "3 0 0";
    postWith(document, "Hello Hive! 👋").querySelector(".like").click(); // liking your own post counts too
    const ownLike = stats(document) === "3 1 0";

    // Ravi logs in on the same computer, likes and comments, then Asha comes back
    document.getElementById("logout-button").click();
    logIn(document, "Ravi");
    const asRavi = postWith(document, "Hello Hive! 👋").querySelector(".delete") === null && stats(document) === "1 1 1";
    postWith(document, "Hello Hive! 👋").querySelector(".like").click();
    comment(document, postWith(document, "Hello Hive! 👋"), "Welcome, Asha!");
    document.getElementById("logout-button").click();
    logIn(document, "Asha");
    return before && ownLike && asRavi && stats(document) === "3 2 1" &&
      postWith(document, "Hello Hive! 👋").querySelector(".like").textContent === "♥ 2";
  }],

  ["Saying Cancel to the confirm box keeps the post", (document, window) => {
    window.confirmAnswer = false;
    postWith(document, "Second post, still learning.").querySelector(".delete").click();
    window.confirmAnswer = true;
    return window.confirmQuestions[window.confirmQuestions.length - 1] === "Delete this post? This can't be undone." &&
      posts(document).length === 6 && saved(window).length === 6;
  }],

  ["Saying OK deletes the post, saves, and updates the stats", (document, window, lines) => {
    const start = lines.length;
    postWith(document, "Second post, still learning.").querySelector(".delete").click();
    return posts(document).length === 5 && saved(window).length === 5 &&
      postWith(document, "Second post, still learning.") === undefined && stats(document) === "2 2 1" &&
      logsSince(lines, start).includes("Post deleted");
  }],

  ["Other people's posts can't be deleted, even by calling deletePost", (document, window) => {
    const asked = window.confirmQuestions.length;
    // A copy of Meera's post: enough to see deletePost refuses before it even asks
    window.deletePost(saved(window).filter((one) => one.author === "Meera")[0]);
    return posts(document).length === 5 && window.confirmQuestions.length === asked;
  }],

  ["After a reload you're still logged in, and every post, like and comment is back", (document, window, lines, reload) => {
    const page = reload(window, { newTab: true }).document;
    return !isHidden(page, "dashboard") && text(page, "current-user") === "Asha" &&
      authors(page) === "Asha, Asha, Meera, Ravi, Kabir" &&
      postWith(page, "Hello Hive! 👋").querySelector(".like").textContent === "♥ 2" &&
      postWith(page, "Hello Hive! 👋").classList.contains("mine") &&
      postBy(page, "Ravi").querySelector(".comment-count").textContent === "💬 1" &&
      stats(page) === "2 2 1" && page.querySelector("#feed .new") === null;
  }],

  ["Logging out goes back to the login form, and a reload stays logged out", (document, window, lines, reload) => {
    const start = lines.length;
    document.getElementById("logout-button").click();
    const out = !isHidden(document, "login-form") && isHidden(document, "dashboard") &&
      window.localStorage.getItem("hiveUser") === null && document.getElementById("username-input").value === "" &&
      logsSince(lines, start).includes("Asha logged out");
    const page = reload(window).document;
    logIn(document, "Asha");
    return out && !isHidden(page, "login-form") && isHidden(page, "dashboard");
  }],

  ["Deleting every post shows a message, and the starter posts don't come back", (document, window, lines, reload) => {
    logIn(document, "Meera"); // as Meera, so her starter post can go too
    postBy(document, "Meera").querySelector(".delete").click();
    document.getElementById("logout-button").click();
    window.localStorage.setItem("posts", "[]");
    const page = reload(window).document;
    return posts(page).length === 0 && text(page, "feed") === "No posts yet. Say something!";
  }],
];

module.exports = { setup, checks };
