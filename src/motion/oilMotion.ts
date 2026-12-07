export const clamp = (val: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, val));

export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);
export const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const easeOutQuart = (t: number): number => 1 - Math.pow(1 - t, 4);

/**
 * Critically-damped spring-damper interpolator (Unity/Apple smoothDamp).
 * Frame-rate independent, zero overshoot unless requested.
 */
export function smoothDamp(
  current: number,
  target: number,
  velRef: { val: number },
  smoothTime: number,
  maxSpeed: number,
  deltaTime: number
): number {
  const safeTime = Math.max(0.0001, smoothTime);
  const omega = 2 / safeTime;
  const x = omega * deltaTime;
  const decay = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const originalTarget = target;
  const maxChange = maxSpeed * safeTime;
  const change = clamp(current - target, -maxChange, maxChange);
  const limitedTarget = current - change;
  const temp = (velRef.val + omega * change) * deltaTime;
  let nextVel = (velRef.val - omega * temp) * decay;
  let nextPos = limitedTarget + (change + temp) * decay;

  if ((originalTarget - current > 0) === (nextPos > originalTarget)) {
    nextPos = originalTarget;
    nextVel = 0;
  }
  velRef.val = nextVel;
  return nextPos;
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  );
}
