# Day 26: Project 3 - Chat Application

Run: Open index.html in your browser (double-click it), and press F12 → Console to see the logs. To chat, open the same file in a second tab, pick a different name there, and send messages back and forth.

## What we're building

A chat page where you pick a name, send messages, and see them pop up in your other tab straight away.

```text
┌──────────────────────────────────────────┐
│ Chatting as Asha  [Change name] [Clear]  │
├──────────────────────────────────────────┤
│ Ravi 9:04                                │
│ ( Hi Asha! )                             │
│                                Asha 9:05 │
│                             ( Hi Ravi! ) │
├──────────────────────────────────────────┤
│ [ Type a message and press Enter ][Send] │
└──────────────────────────────────────────┘
```

Your messages sit on the right, everyone else's on the left. There's no server: the messages are saved in `localStorage` (Day 20), so they survive a reload, and the tabs hear about each other's messages through the `storage` event (Step 5).

New tools today: `Date.now()` gives the time right now as a number, and `new Date(time).getHours()` and `getMinutes()` turn it back into a clock time. `list.scrollTop = list.scrollHeight` scrolls a box to the bottom. The `storage` event fires in your other tabs whenever one tab changes `localStorage`.

## Step 1: the page

Make a folder with `index.html`, `style.css` and `solution.js`. The page has two screens: a form to pick a name, and the chat itself, hidden until you join:

```html
<!-- index.html -->
    <form id="join-form" class="join">
<!-- ... -->
    <section id="chat" class="chat hidden">
<!-- ... -->
      <ul id="messages" class="messages"></ul>

      <form id="message-form" class="message-form">
        <input id="message-input" placeholder="Type a message and press Enter" autocomplete="off">
```

In the CSS, every `.message` is a grey bubble on the left (`align-self: flex-start`), and `.message.mine` moves your own messages to the right (`align-self: flex-end`) in blue. Full code in [index.html](index.html) and [style.css](style.css). **You should now see** a white card asking for your name.

## Step 2: pick a name

Joining saves the name, swaps the screens, and logs who joined:

```js
// solution.js
function joinChat(name) {
  username = name;
  sessionStorage.setItem("chatUsername", name); // sessionStorage, so every tab can be someone else
// ...
  console.log(`${name} joined the chat`); // Task 4: log when someone connects
}

joinForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (name === "") return; // you need a name to join
  joinChat(name);
});
```

The name goes in `sessionStorage` (Day 20), not `localStorage`: every tab gets its own, so your second tab asks for a name of its own, and a reload keeps the one this tab picked. At the start, if `sessionStorage` already has a name, we call `joinChat` with it straight away. The "Change name" button shows the form again. Full code in [solution.js](solution.js). **You should now see** "Chatting as Asha" after joining as Asha, the chat again straight away after a reload, and the name form in a new tab.

## Step 3: show the messages

All messages live in one JSON list under `chatMessages`, each one as `{ name, text, time }`. `loadMessages()` reads it back, or gives `[]` when nothing's saved yet. `showMessages` draws them all, then scrolls to the newest:

```js
// solution.js
  // Task 10: your own messages get the "mine" class, which puts them on the right
  item.className = message.name === username ? "message mine" : "message";
// ...
  text.textContent = message.text; // textContent, so nobody can sneak HTML into the page
// ...
  for (const message of messages) {
    messageList.append(makeMessage(message));
  }
  messageList.scrollTop = messageList.scrollHeight; // scroll down to the newest message
}
```

`formatTime` turns the saved time into something like "9:05". Full code in [solution.js](solution.js). **You should now see** "No messages yet. Say hi!" in the chat.

## Step 4: send and clear

A form's `submit` event fires for the Send button *and* the Enter key, so one listener covers both:

```js
// solution.js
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
```

The "Clear chat" button calls `localStorage.removeItem("chatMessages")`, then `showMessages()`. Full code in [solution.js](solution.js). **You should now see** your message on the right with your name and the time, still there after a reload. "Clear chat" empties the list.

## Step 5: chat between tabs

When one tab changes `localStorage`, the browser fires a `storage` event in every *other* tab of the same page. So `localStorage` plays the part of a server: one tab saves a message, and the others hear about it at once.

```js
// solution.js
window.addEventListener("storage", (event) => {
  // event.key is the item that changed, or null when a tab cleared all of localStorage
  if (event.key !== "chatMessages" && event.key !== null) return;
  showMessages();
// ...
  const messages = JSON.parse(event.newValue);
  const newest = messages[messages.length - 1];
  console.log(`New message from ${newest.name}: ${newest.text}`); // Task 6: log received messages
});
```

Full code in [solution.js](solution.js). **You should now see** a message from your second tab (as Ravi) appear on the left in the first tab, with "New message from Ravi: ..." in its Console.

### How a real chat works

Our trick only works between tabs of one browser on one computer. To chat with a friend somewhere else, a real app keeps a **WebSocket** open to a server: a line that stays connected, so the server can send messages down it at any time. Here's the idea with Node.js and the `ws` library. You don't need to run it today:

```js
// not run: needs Node.js, the ws library and a running server (node server.mjs)
import { WebSocketServer } from "ws";

const server = new WebSocketServer({ port: 8080 });
server.on("connection", (socket) => {
  console.log("Someone connected");
  socket.on("message", (data) => {
    for (const client of server.clients) {
      client.send(data.toString()); // pass it on to everyone, the sender too
    }
  });
  socket.on("close", () => console.log("Someone left"));
});
```

The page would connect with `new WebSocket("ws://localhost:8080")`, send each message with `socket.send(JSON.stringify(message))` instead of saving it, and listen for `message` events instead of `storage` events.

## Step 6: a little movement

New messages pop in, and buttons shrink a little when you press them:

```css
/* style.css */
.message {
  animation: pop-in 0.25s ease-out;
}

@keyframes pop-in {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.95);
  }
/* ... */
}
```

Full code in [style.css](style.css). **You should now see** each new message slide up into place.

## Tasks (and the step that builds each one)

1. Set up a project folder with the basic HTML for the chat. *(Step 1)*
2. Add a CSS file with a chat window and an input area. *(Step 1)*
3. Set up a WebSocket server with Node.js and the `ws` library. Our version has no server: `localStorage` and the `storage` event do its job. *(Step 5, and "How a real chat works")*
4. Log when someone connects and leaves. We log "Asha joined the chat" and "Asha left the chat". *(Step 2)*
5. Connect the page to the server. Our tabs connect through the `storage` event. *(Step 5)*
6. Write functions to send and receive messages, and log the messages you receive. *(Steps 4 and 5)*
7. Build and style the chat window and the input area. *(Step 1)*
8. Show messages in the chat window, and send on Enter or the Send button. *(Steps 3 and 4)*
9. Ask for a username before joining, and show it with each message. *(Steps 2 and 3)*
10. Use CSS to tell your messages apart from other people's, and add animations or transitions. *(Steps 1 and 6)*
11. **WebSocket server script:** set up a server that handles connections and logs messages. *(Step 5 and "How a real chat works")*
12. **WebSocket connection script:** connect from the page, and send and receive messages. *(Step 5)*
13. **Chat interface script:** show received messages and send from the input area. *(Steps 3 and 4)*
14. **User authentication script:** pick a username and show it with each message. *(Step 2)*
15. **UI enhancement script:** style the chat and animate it, with different colours for different people. *(Steps 1 and 6)*

Answers: [index.html](index.html), [style.css](style.css) and [solution.js](solution.js).

## Ideas to try next

- Show "(3 new)" in the tab's title with `document.title` when messages arrive while you're looking at another tab.
- Keep only the newest 50 messages with `slice` (Day 16), so `localStorage` doesn't fill up.
- Show "Ravi is typing..." by saving a `typing` item on every `input` event (Day 10).

## Quiz

1. Why doesn't the tab that sends a message need the `storage` event?
2. Why does each message save the sender's name, and not `mine: true`?
3. Why can't two people on different computers chat with this version?

<details><summary>Answers</summary>

1. The `storage` event only fires in the *other* tabs. The sending tab already called `showMessages()` itself.
2. "Mine" depends on who's looking. Each tab compares the name with its own `username`, so Ravi's message is on the right for Ravi and on the left for Asha.
3. `localStorage` lives inside one browser on one computer. Talking between computers needs a server, like the WebSocket one above.

</details>

## Next

[Day 27: Project 4: Task Management App](../Day_27_Project_4_Task_Management_App/)
