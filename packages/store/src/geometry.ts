export interface Point {
  x: number;
  y: number;
}

export const SYSTEM_SIZE = 1000;
export const SUN_SIZE = 70;

const CENTER = SYSTEM_SIZE / 2;
const DEG = Math.PI / 180;

export function normalizeAngle(degrees: number): number {
  return ((degrees % 360) + 360) % 360;
}

export function longitudeToPoint(longitude: number, radius: number): Point {
  return {
    x: CENTER - radius * Math.cos(longitude * DEG),
    y: CENTER + radius * Math.sin(longitude * DEG),
  };
}

export function pointToLongitude(point: Point): number {
  return normalizeAngle(Math.atan2(point.y - CENTER, CENTER - point.x) / DEG);
}
