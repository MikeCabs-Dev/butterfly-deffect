// Small maths helpers used in several places.

export const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

// Turns an angle a fraction (amount, 0..1) of the way towards a target angle, always the short way round.
export function turnTowards(current: number, target: number, amount: number) {
  const turn = Math.atan2(Math.sin(target - current), Math.cos(target - current));
  return current + turn * amount;
}
