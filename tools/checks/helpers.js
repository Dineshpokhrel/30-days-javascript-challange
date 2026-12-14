// Small helpers for page checks: they pretend to be a user clicking, hovering and typing.

// Fires an event on an element, the way a real browser would.
// Returns false if a listener called event.preventDefault().
function fire(window, element, type, options = {}) {
  let EventType = window.MouseEvent;
  if (type.startsWith("key")) EventType = window.KeyboardEvent;
  if (type === "submit" || type === "change" || type === "input") EventType = window.Event;
  return element.dispatchEvent(new EventType(type, { bubbles: true, cancelable: true, ...options }));
}

// Types text into an input one key at a time: keydown, the letter appears, keyup.
function typeInto(window, input, text) {
  for (const key of text) {
    fire(window, input, "keydown", { key });
    input.value += key;
    fire(window, input, "input");
    fire(window, input, "keyup", { key });
  }
}

// Picks an option in a <select>, then fires change like the browser does.
function choose(window, select, value) {
  select.value = value;
  fire(window, select, "change");
}

// Everything logged since a given point, for checks like "clicking logged X".
function logsSince(consoleLines, start) {
  return consoleLines.slice(start);
}

// A pretend internet for project days. fetch(url) answers with fakeAnswer(url), so the
// checker never goes online. window.fakeNetwork lets a check change how it behaves:
//   offline: true   fetch fails, like it does with no internet
//   status: 500     the server answers, but with an error
//   hold: true      answers wait until the check calls release(), to catch loading messages
//   requests        every address the page asked for
function installFakeFetch(window, fakeAnswer) {
  const network = { offline: false, status: 200, hold: false, waiting: [], requests: [] };
  network.release = () => network.waiting.splice(0).forEach((answer) => answer());
  window.fakeNetwork = network;

  window.fetch = (url) => {
    network.requests.push(url);
    if (network.offline) return Promise.reject(new TypeError("Failed to fetch"));
    const respond = () => ({
      ok: network.status === 200,
      status: network.status,
      json: () => Promise.resolve(JSON.parse(JSON.stringify(fakeAnswer(url)))), // a fresh copy every time
    });
    if (network.hold) return new Promise((resolve) => network.waiting.push(() => resolve(respond())));
    return Promise.resolve(respond());
  };
}

// Lets every pending fetch and await finish
const settle = () => new Promise((resolve) => setTimeout(resolve, 10));

module.exports = { fire, typeInto, choose, logsSince, installFakeFetch, settle };
