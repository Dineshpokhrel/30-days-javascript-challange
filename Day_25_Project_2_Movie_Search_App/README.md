# Day 25: Project 2 - Movie Search App

Run: Open index.html in your browser (double-click it), and press F12 → Console to see the logs. The app needs the internet, because the shows come from a real database.

## What we're building

A page where you search for a show, see the results as a grid of posters, and click one to read all about it.

```text
┌─────────────────────────────────────────────┐
│                 Show Finder                 │
│   [ Search for a show...      ] [Search]    │
│ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ │
│ │ poster │ │   No   │ │ poster │ │ poster │ │
│ │        │ │ poster │ │        │ │        │ │
│ │ Title  │ │ Title  │ │ Title  │ │ Title  │ │
│ │ 2005   │ │ 2019   │ │ 2015   │ │ 1963   │ │
│ │[More..]│ │[More..]│ │[More..]│ │[More..]│ │
│ └────────┘ └────────┘ └────────┘ └────────┘ │
└─────────────────────────────────────────────┘
```

Clicking a card swaps the grid for its details: poster, year, rating, genres, summary, cast and a Back button. The data comes from [TVMaze](https://www.tvmaze.com/api): free, with no API key or sign-up. It has TV shows rather than films, but searching works exactly the same way.

New tools today: `text.replace(/<[^>]*>/g, "")` replaces every match of a regex (Day 19), here with nothing. In CSS, `grid-template-columns: repeat(auto-fill, minmax(150px, 1fr))` fits as many 150px columns as there's room for, and `object-fit: cover` crops a picture to fill its box without stretching it.

## Step 1: the page

Make a folder with `index.html`, `style.css` and `solution.js`. Below the search form (the same as Day 24), the HTML has a message, an empty grid for the results, and a hidden details section:

```html
<!-- index.html -->
    <p id="message" class="message">Search for a TV show to get started.</p>

    <ul id="results" class="grid"></ul>

    <section id="details" class="details hidden">
      <button id="back-button" class="back">← Back to results</button>
<!-- ... -->
          <h2 id="details-title"></h2>
```

The CSS makes a dark page, and turns `.grid` into a CSS grid with the `repeat(auto-fill, ...)` line above. Full code in [index.html](index.html) and [style.css](style.css). **You should now see** a dark page with a search box and the hint "Search for a TV show to get started."

## Step 2: search TVMaze

`getJson` is the same as Day 24: it fetches an address and checks `response.ok`. TVMaze wraps each result as `{ score, show }`, so `map` (Day 06) keeps just the shows:

```js
// solution.js
async function searchShows(query) {
  const data = await getJson(`${searchApi}?q=${encodeURIComponent(query)}`);
  console.log("Search results:", data);
  // TVMaze wraps each one as { score, show }, and we only need the show
  return data.map((result) => result.show);
}
```

Full code in [solution.js](solution.js). **You should now see** a list of shows in the Console when you type `await searchShows("doctor")`.

## Step 3: the results grid

Each show becomes a card made with `createElement` (Day 09). Some shows have no poster, so they get a grey box instead. Each card's click listener remembers its own show, which is a closure (Day 15):

```js
// solution.js
  if (show.image) {
    const poster = document.createElement("img");
    poster.src = show.image.medium;
    poster.alt = `Poster for ${show.name}`;
    card.append(poster);
  } else {
// ...
    const noPoster = document.createElement("div");
    noPoster.className = "no-poster";
    noPoster.textContent = "No poster";
    card.append(noPoster);
  }
// ...
  card.addEventListener("click", () => openDetails(show));
```

Full code in [solution.js](solution.js). **You should now see** the grid fill up when you paste `showResults(await searchShows("doctor"))` into the Console. Clicking a card won't work until Step 5.

## Step 4: search, loading and errors

`runSearch` shows a loading message, then either the cards, a "no results" message, or a friendly error from `catch` (Day 12). A `submit` listener (Day 10) calls it with the trimmed search text:

```js
// solution.js
async function runSearch(query) {
  showMessage(`Searching for "${query}"...`);
// ...
  try {
    const shows = await searchShows(query);
    if (shows.length === 0) {
      showMessage(`No shows found for "${query}". Try another title.`);
      return;
    }
    showMessage("");
    showResults(shows);
  } catch (error) {
    console.log("Something went wrong:", error.message);
    showMessage("Sorry, we couldn't reach the show database. Check your internet connection and try again.");
  }
}
```

Full code in [solution.js](solution.js). **You should now see** "Searching..." and then a grid of posters when you search for "doctor". Try "zzzz" for the no-results message, and a search with your Wi-Fi off for the error.

## Step 5: the details view

`openDetails` hides the grid and fills in the details section. The summary arrives as HTML, so a regex strips out the tags. The search results don't include the actors, so `loadCast` fetches them separately. Back just swaps the views again, with no new search needed:

```js
// solution.js
function plainText(html) {
  return html ? html.replace(/<[^>]*>/g, "") : "No summary yet.";
}
// ...
  resultsGrid.classList.add("hidden");
  detailsView.classList.remove("hidden");

  const rating = show.rating.average === null ? "No rating yet" : `★ ${show.rating.average} / 10`;
// ...
    const data = await getJson(`${showApi}/${show.id}?embed=cast`);
    if (openShowId !== show.id) return; // they've moved on to another show while we waited
    const actors = data._embedded.cast.slice(0, 5).map((member) => member.person.name);
// ...
backButton.addEventListener("click", closeDetails);
```

Full code in [solution.js](solution.js). **You should now see** a show's poster, year, rating, genres, summary and cast when you click its card, and the same grid again when you click Back.

## Step 6: a little movement

Cards fade in when they appear, and lift up when you hover over them:

```css
/* style.css */
.card {
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  transform: translateY(-6px) scale(1.03);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.5);
}
```

Full code in [style.css](style.css). **You should now see** the cards and the details slide in, and a card lift up under your mouse.

## Tasks (and the step that builds each one)

1. Set up a project folder with the basic HTML for the app. *(Step 1)*
2. Add a CSS file, with a container for the search results. *(Step 1)*
3. Use `fetch` to get data from a public API (we use TVMaze), and log it. *(Step 2)*
4. Show each result's title, poster and year on the page. *(Step 3)*
5. Add a search input and button, and style them. *(Step 1)*
6. Get and show the results for the text in the search box, logging any errors. *(Step 4)*
7. Give each result a "More info" button that fetches and shows more details, like the plot and actors. *(Steps 3 and 5)*
8. Show the details in a modal or a separate section of the page. *(Step 5)*
9. Use CSS to improve the layout of the results and the details. *(Step 1)*
10. Add CSS animations or transitions to make the app more lively. *(Step 6)*
11. **Data fetching script:** fetch shows from a public API and show their title, poster and year. *(Steps 2 and 3)*
12. **Search functionality script:** search by title and show the results. *(Step 4)*
13. **Detailed information script:** fetch and show more about a chosen show, like the plot and actors. *(Step 5)*
14. **UI enhancement script:** improve the layout with CSS, and add animations. *(Steps 1 and 6)*

Answers: [index.html](index.html), [style.css](style.css) and [solution.js](solution.js).

## Ideas to try next

- Close the details view with the Escape key, using a `keydown` listener (Day 10).
- Add a ♥ button that saves favourite shows in `localStorage` (Day 20), with a "My favourites" list.
- Sort the results by rating, highest first, with `sort` (Day 18).

## Quiz

1. Why does the app need a placeholder for the poster?
2. How does each card's click listener know which show to open?
3. Why does Back not need to search again?

<details><summary>Answers</summary>

1. Some shows have `image: null`. Without a check, `show.image.medium` would throw a `TypeError` and the whole grid would break.
2. The arrow function `() => openDetails(show)` is a closure: it remembers the `show` from the moment the card was made.
3. The grid is only hidden, not emptied, so the old cards are still there to show again.

</details>

## Next

[Day 26: Project 3: Chat Application](../Day_26_Project_3_Chat_Application/)
