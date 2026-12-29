// Day 26: Project 3 - Chat Application
// Open index.html in two browser tabs, pick a different name in each, and chat between them.
// There's no server: messages live in localStorage (Day 20), and the "storage" event tells
// the other tabs when something changes. The README shows how a real chat server would do it.

// Step 2: pick a name

const joinForm = document.getElementById("join-form");
const nameInput = document.getElementById("name-input");
const chat = document.getElementById("chat");
const currentName = document.getElementById("current-name");
const changeName = document.getElementById("change-name");

// The name this tab chats as, null until you join
let username = null;

// Task 9: swap the join form for the chat
function joinChat(name) {
  username = name;
  sessionStorage.setItem("chatUsername", name); // sessionStorage, so every tab can be someone else
  currentName.textContent = name;
  joinForm.classList.add("hidden");
  chat.classList.remove("hidden");
  console.log(`${name} joined the chat`); // Task 4: log when someone connects
}

joinForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (name === "") return; // you need a name to join
  joinChat(name);
});

changeName.addEventListener("click", () => {
  console.log(`${username} left the chat`); // Task 4: ...and when they leave
  chat.classList.add("hidden");
  joinForm.classList.remove("hidden");
  nameInput.value = username;
});

// Joined in this tab before a reload? Skip the form and go straight in.
const savedName = sessionStorage.getItem("chatUsername");
if (savedName !== null) {
  joinChat(savedName);
}

// Step 3: show the messages

const messageList = document.getElementById("messages");

// Every message is saved as { name, text, time } in one JSON list (Day 20)
function loadMessages() {
  return JSON.parse(localStorage.getItem("chatMessages")) || []; // nothing saved yet means no messages
}

// A time saved with Date.now() becomes something like "9:05"
function formatTime(time) {
  const date = new Date(time);
  const minutes = date.getMinutes();
  return `${date.getHours()}:${minutes < 10 ? "0" + minutes : minutes}`;
}

// Task 8: one bubble with the name, the time and the text
function makeMessage(message) {
  const item = document.createElement("li");
  // Task 10: your own messages get the "mine" class, which puts them on the right
  item.className = message.name === username ? "message mine" : "message";

  const nameTag = document.createElement("span");
  nameTag.className = "name";
  nameTag.textContent = message.name;
  const time = document.createElement("span");
  time.className = "time";
  time.textContent = formatTime(message.time);
  const text = document.createElement("p");
  text.className = "text";
  text.textContent = message.text; // textContent, so nobody can sneak HTML into the page

  item.append(nameTag, time, text);
  return item;
}

function showMessages() {
  const messages = loadMessages();
  messageList.textContent = "";

  if (messages.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No messages yet. Say hi!";
    messageList.append(empty);
  }
  for (const message of messages) {
    messageList.append(makeMessage(message));
  }
  messageList.scrollTop = messageList.scrollHeight; // scroll down to the newest message
}

// Draw again after joining, because a new name changes which messages are "mine"
joinForm.addEventListener("submit", showMessages);
showMessages();

// Step 4: send and clear

const messageForm = document.getElementById("message-form");
const messageInput = document.getElementById("message-input");
const clearChat = document.getElementById("clear-chat");

// Task 8: a form's submit event fires for both the Send button and the Enter key
messageForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();
  if (text === "") return; // ignore empty messages

  const messages = loadMessages();
  messages.push({ name: username, text, time: Date.now() });
  localStorage.setItem("chatMessages", JSON.stringify(messages));
  messageInput.value = "";
  showMessages();
});

clearChat.addEventListener("click", () => {
  localStorage.removeItem("chatMessages");
  showMessages();
  console.log("You cleared the chat");
});

// Step 5: chat between tabs

// Tasks 3 to 6, without a server. When one tab changes localStorage, the browser fires a
// "storage" event in every OTHER tab open on the same page. So localStorage acts as our
// pretend server: one tab saves a message, and the others hear about it straight away.
window.addEventListener("storage", (event) => {
  // event.key is the item that changed, or null when a tab cleared all of localStorage
  if (event.key !== "chatMessages" && event.key !== null) return;
  showMessages();

  if (event.newValue === null) {
    console.log("Another tab cleared the chat");
    return;
  }
  const messages = JSON.parse(event.newValue);
  const newest = messages[messages.length - 1];
  console.log(`New message from ${newest.name}: ${newest.text}`); // Task 6: log received messages
});
