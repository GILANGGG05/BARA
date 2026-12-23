import { BRAND } from '../data/coffeeData.js';

/**
 * Compute live open/closed status for overnight bar hours (e.g. 17:00 - 01:00).
 * Accepts `now` for deterministic testing.
 */
export function getBarStatus(now = new Date()) {
  const hour = now.getHours();
  const { openHour, closeHour } = BRAND;
  const isOpen =
    openHour > closeHour
      ? hour >= openHour || hour < closeHour
      : hour >= openHour && hour < closeHour;

  return {
    isOpen,
    label: isOpen ? 'Sedang buka malam ini' : 'Buka mulai pukul 17.00',
  };
}
