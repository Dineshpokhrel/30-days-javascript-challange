// greetings.mjs
// Tasks 9 and 10: one default export plus two named exports in the same file.
export const languages = ["English", "Nepali", "Spanish"];

export function sayHello(name) {
  return `Hello, ${name}!`;
}

export default function greetEveryone(names) {
  return names.map((name) => sayHello(name)).join(" ");
}
