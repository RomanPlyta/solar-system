export interface Point {
  x: number;
  y: number;
}

const DEG = Math.PI / 180;

export const normalizeAngle = (degrees: number) => ((degrees % 360) + 360) % 360;

export const longitudeToPoint = (longitude: number, radius: number): Point => ({
  x: 50 - radius * Math.cos(longitude * DEG),
  y: 50 + radius * Math.sin(longitude * DEG),
});

export const pointToLongitude = ({ x, y }: Point) =>
  normalizeAngle(Math.atan2(y - 50, 50 - x) / DEG);
