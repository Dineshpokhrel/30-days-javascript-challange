// kitchen.mjs
export const ovenTemperature = 220;

export function bake(food) {
  return `Baking ${food} at ${ovenTemperature} degrees`;
}

export default function serve(food) {
  return `Here's your ${food}!`;
}
