// Page checks for Day 24. The real app talks to Open-Meteo over the internet, so setup()
// swaps fetch for a fake one that answers with made-up weather. The checker never goes online.
// See installFakeFetch in helpers.js for the switches (offline, status, hold) checks can use.

const { fire, installFakeFetch, settle } = require("./helpers");

const cities = {
  london: { name: "London", country: "United Kingdom", latitude: 51.50853, longitude: -0.12574 },
  paris: { name: "Paris", country: "France", latitude: 48.85341, longitude: 2.3488 },
};

const weather = {
  // keyed by latitude, the way the real API tells cities apart
  51.50853: {
    current: { time: "2026-12-14T12:00", temperature_2m: 7.6, weather_code: 3, wind_speed_10m: 14.2 },
    daily: {
      time: ["2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17", "2026-12-18"],
      weather_code: [3, 61, 0, 2, 71],
      temperature_2m_max: [8.1, 9.4, 6.2, 5.5, 1.9],
      temperature_2m_min: [3.2, 4.8, 0.6, -1.4, -3.1],
    },
  },
  48.85341: {
    current: { time: "2026-12-14T12:00", temperature_2m: 11.4, weather_code: 0, wind_speed_10m: 8.8 },
    daily: {
      time: ["2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17", "2026-12-18"],
      weather_code: [0, 0, 1, 95, 45],
      temperature_2m_max: [12.3, 13.1, 10.6, 9.9, 8.4],
      temperature_2m_min: [5.5, 6.2, 4.1, 3.3, 2.7],
    },
  },
};

// What Open-Meteo would answer for this address
function fakeAnswer(url) {
  const address = new URL(url);
  if (address.hostname === "geocoding-api.open-meteo.com") {
    const city = cities[address.searchParams.get("name").toLowerCase()];
    return city ? { results: [city], generationtime_ms: 0.4 } : { generationtime_ms: 0.4 }; // no "results" when nothing matches
  }
  if (address.hostname === "api.open-meteo.com") {
    const place = weather[address.searchParams.get("latitude")];
    const answer = {};
    if (address.searchParams.get("current")) answer.current = place.current;
    if (address.searchParams.get("daily")) answer.daily = place.daily;
    return answer;
  }
  throw new Error("The weather app asked for an address we don't fake: " + url);
}

function setup(window) {
  installFakeFetch(window, fakeAnswer);
}

const text = (document, id) => document.getElementById(id).textContent;
const isHidden = (document, id) => document.getElementById(id).classList.contains("hidden");

function search(document, cityName) {
  document.getElementById("search-input").value = cityName;
  return fire(document.defaultView, document.getElementById("search-form"), "submit");
}

const forecastDays = (document) => [...document.querySelectorAll("#forecast .day")]
  .map((day) => [...day.children].map((part) => part.textContent).join(" "));

const checks = [
  ["Tasks 3 and 4: on load, London's current weather is shown", async (document) => {
    await settle();
    return text(document, "city-name") === "London, United Kingdom" &&
      text(document, "current-icon") === "☁️" &&
      text(document, "current-temperature") === "8°C" &&
      text(document, "current-details") === "Cloudy · Wind 14 km/h" &&
      !isHidden(document, "results") && isHidden(document, "message");
  }],

  ["Tasks 3 and 7: the current weather and the forecast are logged", (document, window, lines) =>
    lines.some((line) => line.startsWith("Current weather:")) &&
    lines.some((line) => line.startsWith("Forecast:"))],

  ["Tasks 3 and 7: it asks Open-Meteo for the city, the current weather and 5 days", (document, window) => {
    const requests = window.fakeNetwork.requests;
    return requests.some((url) => url.startsWith("https://geocoding-api.open-meteo.com/v1/search?name=London")) &&
      requests.some((url) => url.includes("current=temperature_2m,weather_code,wind_speed_10m")) &&
      requests.some((url) => url.includes("forecast_days=5"));
  }],

  ["Tasks 8 and 9: the forecast shows 5 days with names, icons and temperatures", (document) =>
    JSON.stringify(forecastDays(document)) === JSON.stringify([
      "Today ☁️ 8° / 3°", "Tue 🌧️ 9° / 5°", "Wed ☀️ 6° / 1°", "Thu ⛅ 6° / -1°", "Fri ❄️ 2° / -3°",
    ])],

  ["Tasks 5 and 6: searching shows a loading message until the data arrives, then Paris", async (document, window) => {
    window.fakeNetwork.hold = true;
    const notStopped = search(document, "  Paris ");
    await settle();
    const loading = text(document, "message") === "Loading the weather for Paris..." &&
      !isHidden(document, "message") && isHidden(document, "results");

    window.fakeNetwork.hold = false;
    window.fakeNetwork.release(); // the city arrives...
    await settle();
    window.fakeNetwork.release(); // ...then both weather answers
    await settle();
    return notStopped === false && loading &&
      text(document, "city-name") === "Paris, France" &&
      text(document, "current-temperature") === "11°C" &&
      forecastDays(document).length === 5 && forecastDays(document)[3] === "Thu ⛈️ 10° / 3°" &&
      isHidden(document, "message") && !isHidden(document, "results");
  }],

  ["Task 6: a city that doesn't exist gets a friendly message, and the error is logged", async (document, window, lines) => {
    const start = lines.length;
    search(document, "Atlantis");
    await settle();
    return text(document, "message") ===
        "We couldn't find a city called \"Atlantis\". Check the spelling and try again." &&
      !isHidden(document, "message") && isHidden(document, "results") &&
      lines.slice(start).some((line) => line.startsWith("Something went wrong:"));
  }],

  ["Task 6: no internet gets a friendly message too", async (document, window) => {
    window.fakeNetwork.offline = true;
    search(document, "London");
    await settle();
    window.fakeNetwork.offline = false;
    return text(document, "message") ===
      "Sorry, we couldn't get the weather right now. Check your internet connection and try again.";
  }],

  ["Task 6: a server error (status 500) gets the same friendly message", async (document, window) => {
    window.fakeNetwork.status = 500;
    search(document, "London");
    await settle();
    window.fakeNetwork.status = 200;
    return text(document, "message").startsWith("Sorry, we couldn't get the weather right now.");
  }],

  ["Task 6: an empty search asks for a city and doesn't fetch anything", async (document, window) => {
    const before = window.fakeNetwork.requests.length;
    search(document, "   ");
    await settle();
    return text(document, "message") === "Type a city name first." &&
      window.fakeNetwork.requests.length === before;
  }],

  ["After an error, searching again works", async (document) => {
    search(document, "London");
    await settle();
    return text(document, "city-name") === "London, United Kingdom" &&
      isHidden(document, "message") && !isHidden(document, "results");
  }],
];

module.exports = { setup, checks };
