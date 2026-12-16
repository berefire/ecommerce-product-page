import { MAX_QUANTITY } from "./constants.js"; // wherever MAX_QUANTITY lives

export function sanitizeQuantity(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) return 0;

  const whole = Math.trunc(number);
  return Math.min(Math.max(whole, 0), MAX_QUANTITY);
}