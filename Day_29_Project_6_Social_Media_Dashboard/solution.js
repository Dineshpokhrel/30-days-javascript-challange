// Day 29: Project 6 - Social Media Dashboard
// Hive: a tiny social network that lives in your browser. There's no server, so the login
// is pretend and every post is saved in localStorage (Day 20).

// Step 2: log in

const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username-input");
const dashboard = document.getElementById("dashboard");
const userBox = document.getElementById("user-box");
const currentUser = document.getElementById("current-user");
const logoutButton = document.getElementById("logout-button");

let username = null; // who's logged in

// Task 4: remember who logged in, then swap the login form for the dashboard
function logIn(name) {
  username = name;
  localStorage.setItem("hiveUser", name);
  currentUser.textContent = name;
  loginForm.classList.add("hidden");
  dashboard.classList.remove("hidden");
  userBox.classList.remove("hidden");
  showPosts(); // draw again, because "your posts" depends on who you are
  console.log(`Logged in as ${name}`);
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = usernameInput.value.trim();
  if (name === "") return; // a name is all we ask for
  logIn(name);
});

logoutButton.addEventListener("click", () => {
  localStorage.removeItem("hiveUser");
  console.log(`${username} logged out`);
  username = null;
  usernameInput.value = "";
  dashboard.classList.add("hidden");
  userBox.classList.add("hidden");
  loginForm.classList.remove("hidden");
});

// Step 3: the feed

const feed = document.getElementById("feed");
const minute = 60 * 1000; // in milliseconds, like Date.now()

// A few posts from made-up people, so the feed isn't empty the first time
const starterPosts = [
  {
    author: "Meera",
    text: "Just finished my first JavaScript project! 🎉",
    time: Date.now() - 5 * minute,
    likes: ["Ravi", "Kabir"],
    comments: [{ author: "Ravi", text: "Well done!" }],
  },
  {
    author: "Ravi",
    text: "Does anyone else name their variables after snacks? 🍪",
    time: Date.now() - 2 * 60 * minute,
    likes: ["Meera"],
    comments: [],
  },
  {
    author: "Kabir",
    text: "Day 29 of 30. Almost there! 💪",
    time: Date.now() - 26 * 60 * minute,
    likes: [],
    comments: [],
  },
];

// Every post: { author, text, time, likes: [names], comments: [{ author, text }] }, newest first
let posts = JSON.parse(localStorage.getItem("posts"));
if (posts === null) {
  posts = starterPosts; // first visit
  savePosts();
}

function savePosts() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

// Turns a time from Date.now() into "just now", "5 min ago", "2 h ago" or "3 days ago"
function timeAgo(time) {
  const minutes = Math.floor((Date.now() - time) / minute);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.floor(hours / 24);
  return days === 1 ? "1 day ago" : `${days} days ago`;
}

// Task 11: everyone gets their own avatar colour, picked by the length of their name
const avatarColours = ["#f97316", "#8b5cf6", "#0ea5e9", "#10b981", "#ec4899"];

// Task 7: one post with its author, time, text, likes and comments
function makePost(post) {
  const item = document.createElement("li");
  item.className = post.author === username ? "post mine" : "post";

  const header = document.createElement("div");
  header.className = "post-header";
  const avatar = document.createElement("span");
  avatar.className = "avatar";
  avatar.textContent = post.author[0]; // the first letter, like the first item of an array
  avatar.style.background = avatarColours[post.author.length % avatarColours.length];
  const who = document.createElement("div");
  who.className = "who";
  const author = document.createElement("strong");
  author.className = "author";
  author.textContent = post.author;
  const time = document.createElement("span");
  time.className = "time";
  time.textContent = timeAgo(post.time);
  who.append(author, time);
  header.append(avatar, who);

  // Only your own posts get a Delete button
  if (post.author === username) {
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deletePost(post)); // Step 5
    header.append(deleteButton);
  }

  const text = document.createElement("p");
  text.className = "text";
  text.textContent = post.text; // textContent, so HTML in a post stays plain text

  // Task 10: the like and comment counts
  const actions = document.createElement("div");
  actions.className = "actions";
  const likeButton = document.createElement("button");
  const liked = post.likes.includes(username);
  likeButton.className = liked ? "like liked" : "like";
  likeButton.textContent = `${liked ? "♥" : "♡"} ${post.likes.length}`;
  likeButton.addEventListener("click", () => toggleLike(post)); // Step 5
  const commentCount = document.createElement("span");
  commentCount.className = "comment-count";
  commentCount.textContent = `💬 ${post.comments.length}`;
  actions.append(likeButton, commentCount);

  const comments = document.createElement("ul");
  comments.className = "comments";
  for (const comment of post.comments) {
    const line = document.createElement("li");
    const commentAuthor = document.createElement("strong");
    commentAuthor.textContent = comment.author;
    const commentText = document.createElement("span");
    commentText.textContent = comment.text;
    line.append(commentAuthor, commentText);
    comments.append(line);
  }

  const commentForm = document.createElement("form");
  commentForm.className = "comment-form";
  const commentInput = document.createElement("input");
  commentInput.placeholder = "Write a comment...";
  commentInput.setAttribute("maxlength", "140");
  const commentButton = document.createElement("button");
  commentButton.textContent = "Comment";
  commentForm.append(commentInput, commentButton);
  commentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addComment(post, commentInput.value); // Step 5
  });

  item.append(header, text, actions, comments, commentForm);
  return item;
}

function showPosts() {
  feed.textContent = "";
  if (posts.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No posts yet. Say something!";
    feed.append(empty);
  }
  for (const post of posts) {
    feed.append(makePost(post));
  }
  showStats(); // Step 5
}

// Step 4: write a post

const postForm = document.getElementById("post-form");
const postInput = document.getElementById("post-input");
const charCount = document.getElementById("char-count");
const maxLength = 280;

// Updates the "12 / 280" counter on every key
function updateCounter() {
  const length = postInput.value.length;
  charCount.textContent = `${length} / ${maxLength}`;
  if (maxLength - length <= 20) {
    charCount.classList.add("almost"); // red when you're nearly out of room
  } else {
    charCount.classList.remove("almost");
  }
}

postInput.addEventListener("input", updateCounter);

// Task 6: make a post object and put it at the top of the feed
postForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = postInput.value.trim();
  if (text === "") return; // nothing to say, nothing to post
  if (text.length > maxLength) return; // maxlength stops typing past 280, this catches the rest

  posts.unshift({ author: username, text, time: Date.now(), likes: [], comments: [] }); // newest first
  savePosts();
  postForm.reset();
  updateCounter();
  showPosts();
  feed.querySelector(".post").classList.add("new"); // Task 12: only the new post slides in
  console.log(`Posted: ${text}`);
});

// Step 5: likes, comments, delete and stats

// Task 9: a like is your name in the post's likes list, so clicking again takes it out
function toggleLike(post) {
  if (post.likes.includes(username)) {
    post.likes = post.likes.filter((name) => name !== username);
    console.log(`Unliked ${post.author}'s post`);
  } else {
    post.likes.push(username);
    console.log(`Liked ${post.author}'s post`);
  }
  savePosts();
  showPosts();
}

function addComment(post, typed) {
  const text = typed.trim();
  if (text === "") return; // empty comments don't count
  post.comments.push({ author: username, text });
  savePosts();
  showPosts();
  console.log(`${username} commented on ${post.author}'s post: ${text}`);
}

function deletePost(post) {
  if (post.author !== username) return; // only your own
  if (!confirm("Delete this post? This can't be undone.")) return;
  posts = posts.filter((other) => other !== post);
  savePosts();
  showPosts();
  console.log("Post deleted");
}

const statPosts = document.getElementById("stat-posts");
const statLikes = document.getElementById("stat-likes");
const statComments = document.getElementById("stat-comments");

// Adds up your posts, and all the likes and comments they've got
function showStats() {
  let myPosts = 0;
  let likes = 0;
  let comments = 0;
  for (const post of posts) {
    if (post.author === username) {
      myPosts += 1;
      likes += post.likes.length;
      comments += post.comments.length;
    }
  }
  statPosts.textContent = myPosts;
  statLikes.textContent = likes;
  statComments.textContent = comments;
}

// Logged in last time? Go straight to the feed.
const savedUser = localStorage.getItem("hiveUser");
if (savedUser !== null) {
  logIn(savedUser);
} else {
  showPosts();
}
