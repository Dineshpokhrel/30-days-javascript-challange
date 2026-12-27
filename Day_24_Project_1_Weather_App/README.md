# Day 24: Project 1 - Weather App

Run: Open index.html in your browser (double-click it), and press F12 → Console to see the logs. The app needs the internet, because the weather comes from a real weather service.

## What we're building

A page where you type a city and see its weather right now, plus the next 5 days.

```text
┌──────────────────────────────────────┐
│               Weather                │
│ [ Search for a city...   ] [Search]  │
│ ┌──────────────────────────────────┐ │
│ │  London, United Kingdom    ☁️    │ │
│ │  8°C   Cloudy · Wind 14 km/h     │ │
│ └──────────────────────────────────┘ │
│ [Today] [Tue] [Wed] [Thu] [Fri]      │
└──────────────────────────────────────┘
```

The weather comes from [Open-Meteo](https://open-meteo.com): free, with no API key or sign-up. Its **geocoding** API turns a city name into a latitude and longitude, and its **forecast** API gives the weather at that spot.

New tools today: `Math.round(7.6)` gives `8`, `"  Paris ".trim()` gives `"Paris"`, `encodeURIComponent("New York")` makes text safe for a web address, and `new Date("2026-12-15").toLocaleDateString("en", { weekday: "short", timeZone: "UTC" })` gives `"Tue"`.

## Step 1: the page

Make a folder with `index.html`, `style.css` and `solution.js`. The HTML has a search form, a box for messages, a card for today and an empty list for the forecast:

```html
<!-- index.html -->
    <form id="search-form" class="search">
      <input id="search-input" placeholder="Search for a city..." autocomplete="off">
      <button>Search</button>
    </form>

    <p id="message" class="message hidden"></p>
<!-- ... -->
      <ul id="forecast" class="forecast"></ul>
```

The CSS gives white rounded cards on a soft blue background, plus a `.hidden { display: none; }` class that our JavaScript adds and removes. Full code in [index.html](index.html) and [style.css](style.css). **You should now see** the title, a search box and an empty white card.

## Step 2: get the data

`getJson` fetches an address (Day 11) and checks `response.ok` (Day 12). `findCity` turns a name into a place, and throws our own `CityNotFoundError` when Open-Meteo finds nothing. Then we ask for the weather at that place's latitude and longitude:

```js
// solution.js
async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`The weather service answered with status ${response.status}`);
  }
  return response.json();
}
// ...
async function findCity(cityName) {
  const data = await getJson(`${cityApi}?name=${encodeURIComponent(cityName)}&count=1`);
  if (data.results === undefined) {
// ...
async function getCurrentWeather(city) {
  const url = `${weatherApi}?latitude=${city.latitude}&longitude=${city.longitude}` +
    "&current=temperature_2m,weather_code,wind_speed_10m";
```

`getCurrentWeather` logs what comes back, and `getForecast` is the same but asks for `daily=...&forecast_days=5`. Full code in [solution.js](solution.js). **You should now see** the data in the Console when you type `await findCity("Paris")`.

## Step 3: words and icons

Open-Meteo sends the weather as a number, like `61` for rain. A function full of `if`s (Day 03) turns it into words and an emoji:

```js
// solution.js
function describeWeather(code) {
  if (code === 0) return { text: "Clear sky", icon: "☀️" };
  if (code <= 2) return { text: "Partly cloudy", icon: "⛅" };
  if (code === 3) return { text: "Cloudy", icon: "☁️" };
// ...
  return { text: "Thunderstorm", icon: "⛈️" };
}
```

**You should now see** `{ text: 'Rain', icon: '🌧️' }` when you type `describeWeather(61)` in the Console.

## Step 4: show it on the page

Put the current weather into the card, and make one `<li>` per forecast day with `createElement` (Day 09):

```js
// solution.js
function showCurrentWeather(city, current) {
  const sky = describeWeather(current.weather_code);
  cityHeading.textContent = `${city.name}, ${city.country}`;
  currentIcon.textContent = sky.icon;
  currentTemperature.textContent = `${Math.round(current.temperature_2m)}°C`;
  currentDetails.textContent = `${sky.text} · Wind ${Math.round(current.wind_speed_10m)} km/h`;
}
// ...
  for (let i = 0; i < daily.time.length; i++) {
    const sky = describeWeather(daily.weather_code[i]);
    const high = Math.round(daily.temperature_2m_max[i]);
    const low = Math.round(daily.temperature_2m_min[i]);
// ...
    day.append(dayLabel, icon, temperatures);
    forecastList.append(day);
  }
```

Full code in [solution.js](solution.js). **You should now see** the card fill in when you paste this into the Console: `const paris = await findCity("Paris"); showCurrentWeather(paris, await getCurrentWeather(paris));`

## Step 5: search, loading and errors

`searchWeather` shows a loading message, gets both kinds of weather at once with `Promise.all` (Day 11), and shows them. If anything fails, `catch` (Day 12) logs it and shows a friendly message:

```js
// solution.js
async function searchWeather(cityName) {
  showMessage(`Loading the weather for ${cityName}...`);
  results.classList.add("hidden");

  try {
    const place = await findCity(cityName);
// ...
    const [current, daily] = await Promise.all([getCurrentWeather(place), getForecast(place)]);
    showCurrentWeather(place, current);
    showForecast(daily);
// ...
  } catch (error) {
    console.log("Something went wrong:", error.message);
    if (error instanceof CityNotFoundError) {
      showMessage(error.message);
// ...
```

A `submit` listener (Day 10) calls it with the typed city, and `searchWeather("London")` runs once at the start. Full code in [solution.js](solution.js). **You should now see** London's weather after a quick "Loading..." message. Search for "Tokyo", then "Atlantis", then try a search with your Wi-Fi off.

## Step 6: a little movement

CSS animations and transitions make the page feel alive, with no JavaScript at all:

```css
/* style.css */
.card,
.day {
  animation: fade-in 0.4s ease-out;
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
```

Full code in [style.css](style.css). **You should now see** the cards slide in after every search, the big icon float, and the Search button darken when you hover over it (that part is in the full file).

## Tasks (and the step that builds each one)

1. Set up a project folder with the basic HTML for the weather app. *(Step 1)*
2. Add a CSS file that styles the app, with a container for the weather. *(Step 1)*
3. Use `fetch` to get the current weather from a public API (we use Open-Meteo), and log it. *(Step 2)*
4. Show the current temperature, weather condition and city name on the page. *(Step 4)*
5. Add a search input and button, and style them. *(Step 1)*
6. Get and show the weather for the city in the search box, logging any errors. *(Step 5)*
7. Use `fetch` to get a 5-day forecast, and log it. *(Step 2)*
8. Show the temperature and condition for each forecast day. *(Step 4)*
9. Add icons for different kinds of weather, like sunny, rainy and cloudy. *(Step 3)*
10. Add CSS animations or transitions to make the app more lively. *(Step 6)*
11. **Weather data fetching script:** fetch and show the current weather for a city. *(Steps 2 and 4)*
12. **Search functionality script:** search for the weather by city name. *(Step 5)*
13. **5-day forecast script:** fetch and show a 5-day forecast. *(Steps 2 and 4)*
14. **UI enhancement script:** add weather icons and CSS animations or transitions. *(Steps 3 and 6)*

Answers: [index.html](index.html), [style.css](style.css) and [solution.js](solution.js).

## Ideas to try next

- Remember the last city searched with `localStorage` (Day 20), and show it when the page opens.
- Add a °C / °F button. Open-Meteo sends Fahrenheit if you add `&temperature_unit=fahrenheit`.
- Change the background colour to match the weather: sunny yellow, rainy grey, snowy white.

## Quiz

1. Why does the app call two different Open-Meteo APIs?
2. Why does `getJson` check `response.ok` when there's a `try`/`catch` anyway?
3. Why use `Promise.all` for the current weather and the forecast?

<details><summary>Answers</summary>

1. The forecast API only understands latitude and longitude, so the geocoding API turns the city name into those first.
2. `fetch` only rejects when it can't reach the server. A server error, like a 500, still counts as an answer, so without the check the app would carry on with bad data.
3. Neither one needs the other, so they can be fetched at the same time. That's quicker than one after the other.

</details>

## Next

[Day 25: Project 2: Movie Search App](../Day_25_Project_2_Movie_Search_App/)
