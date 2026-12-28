// Page checks for Day 25. setup() swaps fetch for a pretend TVMaze with a few made-up shows,
// so the checker never goes online. See installFakeFetch in helpers.js for the switches
// (offline, status, hold) the checks use.

const { fire, installFakeFetch, settle } = require("./helpers");

const doctorWho = {
  id: 210,
  name: "Doctor Who",
  premiered: "2005-03-26",
  image: { medium: "https://static.tvmaze.com/doctor-who-medium.jpg", original: "https://static.tvmaze.com/doctor-who.jpg" },
  rating: { average: 8.3 },
  genres: ["Drama", "Adventure", "Science-Fiction"],
  summary: "<p>Adventures across <b>time and space</b> with a time travelling alien.</p>",
};

// A show with nothing but a name: no date, poster, rating, genres or summary
const behindTheSofa = {
  id: 9001,
  name: "Doctor Who: Behind the Sofa",
  premiered: null,
  image: null,
  rating: { average: null },
  genres: [],
  summary: null,
};

const doctorFoster = {
  id: 3001,
  name: "Doctor Foster",
  premiered: "2015-09-09",
  image: { medium: "https://static.tvmaze.com/doctor-foster-medium.jpg", original: "https://static.tvmaze.com/doctor-foster.jpg" },
  rating: { average: 7.4 },
  genres: ["Drama"],
  summary: "<p>A GP suspects her husband of having an affair.</p>",
};

const castOf = {
  210: ["Matt Smith", "David Tennant", "Jodie Whittaker", "Peter Capaldi", "Karen Gillan", "Jenna Coleman"],
  9001: [],
  3001: ["Suranne Jones", "Bertie Carvel"],
};

// What TVMaze would answer for this address
function fakeAnswer(url) {
  const address = new URL(url);
  if (address.pathname === "/search/shows") {
    const query = address.searchParams.get("q").toLowerCase();
    return [doctorWho, behindTheSofa, doctorFoster]
      .filter((show) => show.name.toLowerCase().includes(query))
      .map((show, index) => ({ score: 1 - index / 10, show })); // TVMaze wraps each show like this
  }
  const showPage = address.pathname.match(/^\/shows\/(\d+)$/);
  if (showPage && address.searchParams.get("embed") === "cast") {
    const id = Number(showPage[1]);
    const show = [doctorWho, behindTheSofa, doctorFoster].find((one) => one.id === id);
    const cast = castOf[id].map((name) => ({ person: { name }, character: { name: "Someone" } }));
    return { ...show, _embedded: { cast } };
  }
  throw new Error("The app asked for an address we don't fake: " + url);
}

function setup(window) {
  installFakeFetch(window, fakeAnswer);
}

const text = (document, id) => document.getElementById(id).textContent;
const isHidden = (document, id) => document.getElementById(id).classList.contains("hidden");
const cards = (document) => [...document.querySelectorAll("#results .card")];

function search(document, query) {
  document.getElementById("search-input").value = query;
  return fire(document.defaultView, document.getElementById("search-form"), "submit");
}

const checks = [
  ["Before any search: a hint, no cards, no details, and nothing fetched", (document, window) =>
    text(document, "message") === "Search for a TV show to get started." &&
    cards(document).length === 0 && isHidden(document, "details") &&
    window.fakeNetwork.requests.length === 0],

  ["Tasks 5 and 6: searching shows a loading message until the results arrive", async (document, window) => {
    window.fakeNetwork.hold = true;
    const notStopped = search(document, "  doctor ");
    await settle();
    const loading = text(document, "message") === "Searching for \"doctor\"..." &&
      !isHidden(document, "message") && cards(document).length === 0;
    window.fakeNetwork.hold = false;
    window.fakeNetwork.release();
    await settle();
    return notStopped === false && loading && isHidden(document, "message") &&
      window.fakeNetwork.requests[0] === "https://api.tvmaze.com/search/shows?q=doctor";
  }],

  ["Task 3: the search results are logged", (document, window, lines) =>
    lines.some((line) => line.startsWith("Search results:"))],

  ["Task 4: one card per show, with poster, title, year and a More info button", (document) => {
    const [first] = cards(document);
    const poster = first.querySelector("img");
    return cards(document).length === 3 &&
      poster.src === "https://static.tvmaze.com/doctor-who-medium.jpg" &&
      poster.alt === "Poster for Doctor Who" &&
      first.querySelector("h3").textContent === "Doctor Who" &&
      first.querySelector("p").textContent === "2005" &&
      first.querySelector("button").textContent === "More info";
  }],

  ["Task 4: a show with no poster gets a placeholder, and no date says so", (document) => {
    const second = cards(document)[1];
    return second.querySelector("img") === null &&
      second.querySelector(".no-poster").textContent === "No poster" &&
      second.querySelector("p").textContent === "Year unknown";
  }],

  ["Tasks 7 and 8: clicking a card opens its details, and the cast loads separately", async (document, window) => {
    window.fakeNetwork.hold = true;
    cards(document)[0].click();
    const opened = !isHidden(document, "details") && isHidden(document, "results") &&
      text(document, "details-title") === "Doctor Who" &&
      text(document, "details-facts") === "2005 · ★ 8.3 / 10" &&
      text(document, "details-genres") === "Drama, Adventure, Science-Fiction" &&
      text(document, "details-summary") === "Adventures across time and space with a time travelling alien." &&
      document.getElementById("details-poster").src === "https://static.tvmaze.com/doctor-who-medium.jpg" &&
      text(document, "details-cast") === "Loading the cast...";
    window.fakeNetwork.hold = false;
    window.fakeNetwork.release();
    await settle();
    return opened &&
      window.fakeNetwork.requests.includes("https://api.tvmaze.com/shows/210?embed=cast") &&
      text(document, "details-cast") === "Starring Matt Smith, David Tennant, Jodie Whittaker, Peter Capaldi, Karen Gillan";
  }],

  ["Back goes back to the same results, without searching again", (document, window) => {
    const before = window.fakeNetwork.requests.length;
    document.getElementById("back-button").click();
    return isHidden(document, "details") && !isHidden(document, "results") &&
      cards(document).length === 3 && window.fakeNetwork.requests.length === before;
  }],

  ["Task 7: the More info button opens the details too, even for a show with nothing filled in", async (document) => {
    cards(document)[1].querySelector("button").click();
    await settle();
    return !isHidden(document, "details") &&
      text(document, "details-title") === "Doctor Who: Behind the Sofa" &&
      text(document, "details-facts") === "Year unknown · No rating yet" &&
      text(document, "details-genres") === "No genres listed" &&
      text(document, "details-summary") === "No summary yet." &&
      text(document, "details-cast") === "No cast listed." &&
      isHidden(document, "details-poster");
  }],

  ["A new search from the details view goes back to the grid", async (document) => {
    search(document, "foster");
    await settle();
    return isHidden(document, "details") && !isHidden(document, "results") &&
      cards(document).length === 1 && cards(document)[0].querySelector("h3").textContent === "Doctor Foster";
  }],

  ["No results gets a friendly message", async (document) => {
    search(document, "zzzz");
    await settle();
    return text(document, "message") === "No shows found for \"zzzz\". Try another title." &&
      !isHidden(document, "message") && cards(document).length === 0;
  }],

  ["Task 6: no internet gets a friendly message, and the error is logged", async (document, window, lines) => {
    const start = lines.length;
    window.fakeNetwork.offline = true;
    search(document, "doctor");
    await settle();
    window.fakeNetwork.offline = false;
    return text(document, "message") ===
        "Sorry, we couldn't reach the show database. Check your internet connection and try again." &&
      cards(document).length === 0 &&
      lines.slice(start).some((line) => line.startsWith("Something went wrong:"));
  }],

  ["Task 6: a server error (status 500) gets the same friendly message", async (document, window) => {
    window.fakeNetwork.status = 500;
    search(document, "doctor");
    await settle();
    window.fakeNetwork.status = 200;
    return text(document, "message").startsWith("Sorry, we couldn't reach the show database.");
  }],

  ["If the cast can't load, the details still show, with a friendly note", async (document, window) => {
    search(document, "foster");
    await settle();
    window.fakeNetwork.offline = true;
    cards(document)[0].click();
    await settle();
    window.fakeNetwork.offline = false;
    return text(document, "details-title") === "Doctor Foster" &&
      text(document, "details-cast") === "Sorry, we couldn't load the cast.";
  }],

  ["An empty search asks for a name and doesn't fetch anything", async (document, window) => {
    const before = window.fakeNetwork.requests.length;
    search(document, "   ");
    await settle();
    return text(document, "message") === "Type the name of a show first." &&
      window.fakeNetwork.requests.length === before;
  }],
];

module.exports = { setup, checks };
