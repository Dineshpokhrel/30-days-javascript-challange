# Day 29: Project 6 - Social Media Dashboard

Run: Open index.html in your browser (double-click it), and press F12 → Console to see the logs.

## What we're building

Hive: a tiny social network where you log in with a name, write posts, like and comment, and see your own stats.

```text
┌────────────────────────────────────────────────┐
│ Hive                        Hi, Asha [Log out] │
├────────────────────────────────────────────────┤
│ [ 2 Your posts ] [ 3 Likes ] [ 1 Comments ]    │
│ ┌────────────────────────────────────────────┐ │
│ │ What's on your mind?                       │ │
│ │ 12 / 280                            [Post] │ │
│ └────────────────────────────────────────────┘ │
│ ┌────────────────────────────────────────────┐ │
│ │ (A) Asha  just now                [Delete] │ │
│ │ Hello Hive!                                │ │
│ │ [♥ 2]  1 comment                           │ │
│ │   Ravi: Welcome, Asha!                     │ │
│ │ [ Write a comment...      ] [Comment]      │ │
│ └────────────────────────────────────────────┘ │
└────────────────────────────────────────────────┘
```

Your own posts get a yellow edge and a Delete button. Everything is saved in `localStorage` (Day 20), and the first visit starts with a few posts from made-up people, so the feed isn't empty.

New tools today: nothing brand new! This project puts together `Date.now()` (Day 26), `unshift` (Day 06), `includes` (Day 05), `confirm()` (Day 27) and closures (Day 15).

## Step 1: the page

Make a folder with `index.html`, `style.css` and `solution.js`. There are two screens: a login form with one name box, and the dashboard below, with the stats, the post form and the feed:

```html
<!-- index.html -->
    <section id="dashboard" class="hidden">
<!-- ... -->
      <form id="post-form" class="card post-form">
        <textarea id="post-input" placeholder="What's on your mind?" maxlength="280" rows="3"></textarea>
        <div class="post-form-row">
          <span id="char-count" class="char-count">0 / 280</span>
          <button>Post</button>
        </div>
      </form>

      <ul id="feed" class="feed"></ul>
```

`maxlength="280"` stops the box at 280 characters. The CSS gives `.post.mine` a yellow edge, and puts the three stats side by side with a grid. Full code in [index.html](index.html) and [style.css](style.css). **You should now see** the login form.

## Step 2: log in

A real site checks your password on its server. We have no server, so our login just remembers a name:

```js
// solution.js
function logIn(name) {
  username = name;
  localStorage.setItem("hiveUser", name);
  currentUser.textContent = name;
// ...
  showPosts(); // draw again, because "your posts" depends on who you are
  console.log(`Logged in as ${name}`);
}
```

The login form ignores empty names, and "Log out" removes `hiveUser` again. At the very end of the file, if `hiveUser` is already saved, we call `logIn` with it straight away. Full code in [solution.js](solution.js). **You should now see** "Hi, Asha" in the header after logging in as Asha, even after a reload.

## Step 3: the feed

Every post is `{ author, text, time, likes, comments }`, and the list is kept newest first. If nothing is saved yet, we start with the starter posts:

```js
// solution.js
let posts = JSON.parse(localStorage.getItem("posts"));
if (posts === null) {
  posts = starterPosts; // first visit
  savePosts();
}
// ...
function timeAgo(time) {
  const minutes = Math.floor((Date.now() - time) / minute);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
// ...
}
// ...
  item.className = post.author === username ? "post mine" : "post";
// ...
  text.textContent = post.text; // textContent, so HTML in a post stays plain text
```

`makePost` builds each post: a round avatar with the first letter (its colour picked by the name's length), the name and the time, the text, a like button, the comments and a small comment form. Only your own posts get a Delete button. The buttons call Step 5's functions. Full code in [solution.js](solution.js). **You should now see** posts from Meera, Ravi and Kabir, with "5 min ago", "2 h ago" and "1 day ago".

## Step 4: write a post

The counter updates on every key and turns red when 20 characters are left. A new post goes to the front of the list with `unshift`, so it shows on top:

```js
// solution.js
function updateCounter() {
  const length = postInput.value.length;
  charCount.textContent = `${length} / ${maxLength}`;
// ...
}
// ...
postForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = postInput.value.trim();
  if (text === "") return; // nothing to say, nothing to post
  if (text.length > maxLength) return; // maxlength stops typing past 280, this catches the rest

  posts.unshift({ author: username, text, time: Date.now(), likes: [], comments: [] }); // newest first
  savePosts();
```

Full code in [solution.js](solution.js). **You should now see** your post on top of the feed, marked "just now", with the counter back at "0 / 280".

## Step 5: likes, comments, delete and stats

A like is your name in the post's `likes` list, so the count is just `likes.length`, and nobody can like a post twice:

```js
// solution.js
function toggleLike(post) {
  if (post.likes.includes(username)) {
    post.likes = post.likes.filter((name) => name !== username);
// ...
  } else {
    post.likes.push(username);
// ...
}
// ...
function deletePost(post) {
  if (post.author !== username) return; // only your own
  if (!confirm("Delete this post? This can't be undone.")) return;
  posts = posts.filter((other) => other !== post);
```

`addComment` trims the comment, ignores it if it's empty, and pushes `{ author, text }`. `showStats` loops through your posts and adds up the likes and comments they've got. Every change saves and draws the feed again. Full code in [solution.js](solution.js). **You should now see** "♥ 3" when you like Meera's post, and your stats go up when someone likes yours.

## Step 6: a bit of life

The feed is drawn again after every click, so animating every post would make it jump. Only a brand new post gets the `new` class and slides in:

```css
/* style.css */
.like:active {
  transform: scale(1.2);
}

/* Only a brand new post slides in, not the whole feed every time it's drawn */
.post.new {
  animation: slide-in 0.4s ease-out;
}
```

Full code in [style.css](style.css). **You should now see** your new post slide in, and the like button pop when you press it.

## Tasks (and the step that builds each one)

1. Set up a project folder with the basic HTML for the dashboard. *(Step 1)*
2. Add a CSS file with a container for posts and a form for new posts. *(Step 1)*
3. Make a styled login form for a username and password. We skip the password, because there's no server to check it. *(Steps 1 and 2)*
4. Handle the login and keep the user's name in `localStorage`. *(Step 2)*
5. Add a styled form for the post details. We keep posts to text, and adding a picture is an idea below. *(Steps 1 and 4)*
6. Handle the form: make a post object, add it to the list of posts, and show it. *(Step 4)*
7. Write a function that shows every post with its text, username and time. *(Step 3)*
8. Style the feed so it looks good. *(Step 1)*
9. Add Like and Comment buttons, and the functions behind them. *(Step 5)*
10. Show how many likes and comments each post has, updated after every click. *(Steps 3 and 5)*
11. Make posts by different people look different, and your own posts stand out. *(Steps 1 and 3)*
12. Add CSS animations or transitions. *(Step 6)*
13. **User authentication script:** log in and remember the user. *(Step 2)*
14. **Post creation script:** create posts from the form and show them. *(Step 4)*
15. **Post display script:** show every post with its details and styling. *(Step 3)*
16. **Post interaction script:** like and comment, and update the counts. *(Step 5)*
17. **UI enhancement script:** different styles for different people, and animations. *(Steps 3 and 6)*

Answers: [index.html](index.html), [style.css](style.css) and [solution.js](solution.js).

## Ideas to try next

- Add a picture box to the post form that takes an image address, and show it under the text.
- Let people edit their own posts, the way Day 27 edits tasks.
- Add a "Just mine" button that shows only your own posts, with `filter`.

## Quiz

1. Why are likes kept as a list of names and not just a number?
2. Why does `deletePost` check the author again, when only your own posts have a Delete button?
3. What would go wrong if the starter posts were added on every visit, not just the first?

<details><summary>Answers</summary>

1. With names we know who liked a post, so the same person can't like it twice, and unliking takes away the right like. The count is just `likes.length`.
2. Anyone can call `deletePost` from the Console. Hiding a button isn't enough on its own, so the function checks too.
3. Every reload would add three more copies, and posts you deleted would keep coming back.

</details>

## Next

[Day 30: Final Project: Social Media Dashboard with Full Features](../Day_30_Final_Project_Social_Media_Dashboard_with_Full_Features/)
