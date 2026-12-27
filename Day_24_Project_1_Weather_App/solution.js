// Day 24: Project 1 - Weather App
// Open index.html in your browser. Press F12 → Console to see the data as it arrives.
// The weather comes from Open-Meteo (https://open-meteo.com), which is free and needs no API key.

// Step 2: get the data

const cityApi = "https://geocoding-api.open-meteo.com/v1/search";
const weatherApi = "https://api.open-meteo.com/v1/forecast";

// Our own kind of error (Day 12), so we can tell "no such city" apart from "no internet"
class CityNotFoundError extends Error {
  name = "CityNotFoundError";
}

// Fetches a web address and hands back its JSON, or throws if the server says no
async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`The weather service answered with status ${response.status}`);
  }
  return response.json();
}

// Turns a name like "Paris" into a place: { name, country, latitude, longitude, ... }
async function findCity(cityName) {
  const data = await getJson(`${cityApi}?name=${encodeURIComponent(cityName)}&count=1`);
  if (data.results === undefined) {
    // Open-Meteo leaves out "results" when nothing matches
    throw new CityNotFoundError(`We couldn't find a city called "${cityName}". Check the spelling and try again.`);
  }
  return data.results[0];
}

// Task 3: the weather right now
async function getCurrentWeather(city) {
  const url = `${weatherApi}?latitude=${city.latitude}&longitude=${city.longitude}` +
    "&current=temperature_2m,weather_code,wind_speed_10m";
  const data = await getJson(url);
  console.log("Current weather:", data.current);
  return data.current;
}

// Task 7: the next 5 days
async function getForecast(city) {
  const url = `${weatherApi}?latitude=${city.latitude}&longitude=${city.longitude}` +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto";
  const data = await getJson(url);
  console.log("Forecast:", data.daily);
  return data.daily;
}

// Step 3: words and icons

// Task 9: Open-Meteo describes the sky with a number called a weather code.
// This turns it into words and an emoji icon. The full list is in Open-Meteo's docs.
function describeWeather(code) {
  if (code === 0) return { text: "Clear sky", icon: "☀️" };
  if (code <= 2) return { text: "Partly cloudy", icon: "⛅" };
  if (code === 3) return { text: "Cloudy", icon: "☁️" };
  if (code <= 48) return { text: "Foggy", icon: "🌫️" };
  if (code <= 57) return { text: "Drizzle", icon: "🌦️" };
  if (code <= 67) return { text: "Rain", icon: "🌧️" };
  if (code <= 77) return { text: "Snow", icon: "❄️" };
  if (code <= 82) return { text: "Rain showers", icon: "🌦️" };
  if (code <= 86) return { text: "Snow showers", icon: "🌨️" };
  return { text: "Thunderstorm", icon: "⛈️" };
}

// Step 4: show it on the page

const cityHeading = document.getElementById("city-name");
const currentIcon = document.getElementById("current-icon");
const currentTemperature = document.getElementById("current-temperature");
const currentDetails = document.getElementById("current-details");
const forecastList = document.getElementById("forecast");

// Task 4: city name, temperature and what the sky is doing
function showCurrentWeather(city, current) {
  const sky = describeWeather(current.weather_code);
  cityHeading.textContent = `${city.name}, ${city.country}`;
  currentIcon.textContent = sky.icon;
  currentTemperature.textContent = `${Math.round(current.temperature_2m)}°C`;
  currentDetails.textContent = `${sky.text} · Wind ${Math.round(current.wind_speed_10m)} km/h`;
}

// "2026-12-15" becomes "Tue". timeZone: "UTC" stops it slipping to the day before in some countries.
function dayName(date) {
  return new Date(date).toLocaleDateString("en", { weekday: "short", timeZone: "UTC" });
}

// Task 8: one small card per day
function showForecast(daily) {
  forecastList.textContent = ""; // clear out the last city's days

  for (let i = 0; i < daily.time.length; i++) {
    const sky = describeWeather(daily.weather_code[i]);
    const high = Math.round(daily.temperature_2m_max[i]);
    const low = Math.round(daily.temperature_2m_min[i]);

    const day = document.createElement("li");
    day.className = "day";

    const dayLabel = document.createElement("p");
    dayLabel.textContent = i === 0 ? "Today" : dayName(daily.time[i]);
    const icon = document.createElement("p");
    icon.className = "day-icon";
    icon.textContent = sky.icon;
    icon.title = sky.text; // hover over the icon to see it in words
    const temperatures = document.createElement("p");
    temperatures.textContent = `${high}° / ${low}°`;

    day.append(dayLabel, icon, temperatures);
    forecastList.append(day);
  }
}

// Step 5: search, loading and errors

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const message = document.getElementById("message");
const results = document.getElementById("results");

// Shows a message above the results, or hides the box when the text is empty
function showMessage(text) {
  message.textContent = text;
  if (text === "") {
    message.classList.add("hidden");
  } else {
    message.classList.remove("hidden");
  }
}

// Task 6: find the city, get both kinds of weather, and show them
async function searchWeather(cityName) {
  showMessage(`Loading the weather for ${cityName}...`);
  results.classList.add("hidden");

  try {
    const place = await findCity(cityName);
    // Both requests at the same time, instead of one after the other (Promise.all, Day 11)
    const [current, daily] = await Promise.all([getCurrentWeather(place), getForecast(place)]);
    showCurrentWeather(place, current);
    showForecast(daily);
    showMessage("");
    results.classList.remove("hidden");
  } catch (error) {
    console.log("Something went wrong:", error.message);
    if (error instanceof CityNotFoundError) {
      showMessage(error.message);
    } else {
      showMessage("Sorry, we couldn't get the weather right now. Check your internet connection and try again.");
    }
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stay on the page
  const typed = searchInput.value.trim(); // trim drops spaces at the start and end
  if (typed === "") {
    showMessage("Type a city name first.");
    return;
  }
  searchWeather(typed);
});

// Show somewhere straight away, so the page isn't empty
searchWeather("London");
