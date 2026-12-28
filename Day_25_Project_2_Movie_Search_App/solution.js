// Day 25: Project 2 - Movie Search App
// Open index.html in your browser. Press F12 → Console to see the data as it arrives.
// The shows come from TVMaze (https://www.tvmaze.com/api), which is free and needs no API key.
// It has TV shows rather than films, but searching works exactly the same way.

// Step 2: search TVMaze

const searchApi = "https://api.tvmaze.com/search/shows";
const showApi = "https://api.tvmaze.com/shows";

// Fetches a web address and hands back its JSON, or throws if the server says no (as on Day 24)
async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`TVMaze answered with status ${response.status}`);
  }
  return response.json();
}

// Task 3: every show whose name matches the search
async function searchShows(query) {
  const data = await getJson(`${searchApi}?q=${encodeURIComponent(query)}`);
  console.log("Search results:", data);
  // TVMaze wraps each one as { score, show }, and we only need the show
  return data.map((result) => result.show);
}

// Step 3: the results grid

const resultsGrid = document.getElementById("results");

// "2005-03-26" becomes "2005". A few shows have no date at all.
function yearOf(show) {
  return show.premiered ? show.premiered.slice(0, 4) : "Year unknown";
}

// Task 4: one card with a poster, a title and a year
function makeCard(show) {
  const card = document.createElement("li");
  card.className = "card";

  if (show.image) {
    const poster = document.createElement("img");
    poster.src = show.image.medium;
    poster.alt = `Poster for ${show.name}`;
    card.append(poster);
  } else {
    // Some shows have no poster, so we put a grey box with a note in its place
    const noPoster = document.createElement("div");
    noPoster.className = "no-poster";
    noPoster.textContent = "No poster";
    card.append(noPoster);
  }

  const title = document.createElement("h3");
  title.textContent = show.name;
  const year = document.createElement("p");
  year.textContent = yearOf(show);
  const moreInfo = document.createElement("button");
  moreInfo.textContent = "More info";
  card.append(title, year, moreInfo);

  // Task 7: clicking the card (or its button) opens the details. openDetails comes in Step 5.
  // The arrow function remembers which show this card is for: a closure, from Day 15.
  card.addEventListener("click", () => openDetails(show));
  return card;
}

function showResults(shows) {
  resultsGrid.textContent = ""; // clear out the last search
  for (const show of shows) {
    resultsGrid.append(makeCard(show));
  }
}

// Step 4: search, loading and errors

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const message = document.getElementById("message");

// Shows a message above the grid, or hides it when the text is empty
function showMessage(text) {
  message.textContent = text;
  if (text === "") {
    message.classList.add("hidden");
  } else {
    message.classList.remove("hidden");
  }
}

// Task 6: search, then show the cards, or explain what went wrong
async function runSearch(query) {
  showMessage(`Searching for "${query}"...`);
  resultsGrid.textContent = "";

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

searchForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stay on the page
  const query = searchInput.value.trim();
  if (query === "") {
    showMessage("Type the name of a show first.");
    return;
  }
  runSearch(query);
});

// Step 5: the details view

const detailsView = document.getElementById("details");
const backButton = document.getElementById("back-button");
const detailsPoster = document.getElementById("details-poster");
const detailsTitle = document.getElementById("details-title");
const detailsFacts = document.getElementById("details-facts");
const detailsGenres = document.getElementById("details-genres");
const detailsSummary = document.getElementById("details-summary");
const detailsCast = document.getElementById("details-cast");

let openShowId = null; // which show the details view is showing right now

// Summaries arrive as HTML, like "<p><b>Doctor Who</b> is...</p>".
// This regex (Day 19) finds every <tag> and replaces it with nothing.
function plainText(html) {
  return html ? html.replace(/<[^>]*>/g, "") : "No summary yet.";
}

// Task 8: swap the grid for the details of one show
function openDetails(show) {
  openShowId = show.id;
  resultsGrid.classList.add("hidden");
  detailsView.classList.remove("hidden");

  const rating = show.rating.average === null ? "No rating yet" : `★ ${show.rating.average} / 10`;
  detailsTitle.textContent = show.name;
  detailsFacts.textContent = `${yearOf(show)} · ${rating}`;
  detailsGenres.textContent = show.genres.length > 0 ? show.genres.join(", ") : "No genres listed";
  detailsSummary.textContent = plainText(show.summary);

  if (show.image) {
    detailsPoster.src = show.image.medium;
    detailsPoster.alt = `Poster for ${show.name}`;
    detailsPoster.classList.remove("hidden");
  } else {
    detailsPoster.classList.add("hidden");
  }
  loadCast(show);
}

// Task 7: the search results don't include the actors, so we fetch them separately
async function loadCast(show) {
  detailsCast.textContent = "Loading the cast...";
  try {
    const data = await getJson(`${showApi}/${show.id}?embed=cast`);
    if (openShowId !== show.id) return; // they've moved on to another show while we waited
    const actors = data._embedded.cast.slice(0, 5).map((member) => member.person.name);
    detailsCast.textContent = actors.length > 0 ? `Starring ${actors.join(", ")}` : "No cast listed.";
  } catch (error) {
    console.log("Couldn't load the cast:", error.message);
    detailsCast.textContent = "Sorry, we couldn't load the cast.";
  }
}

function closeDetails() {
  openShowId = null;
  detailsView.classList.add("hidden");
  resultsGrid.classList.remove("hidden"); // the old results are still there, so no new search needed
}

backButton.addEventListener("click", closeDetails);
searchForm.addEventListener("submit", closeDetails); // a new search goes back to the grid too
