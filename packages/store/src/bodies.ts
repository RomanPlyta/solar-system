export type BodyId =
  'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'pluto';

export interface Body {
  id: BodyId;
  name: string;
  orbit: number;
  size: number;
}

export const SUN_SIZE = 11;

export const BODIES: readonly Body[] = [
  { id: 'mercury', name: 'Меркурій', orbit: 9, size: 2.6 },
  { id: 'venus', name: 'Венера', orbit: 13.5, size: 3.8 },
  { id: 'earth', name: 'Земля', orbit: 18, size: 4 },
  { id: 'mars', name: 'Марс', orbit: 22.5, size: 3.2 },
  { id: 'jupiter', name: 'Юпітер', orbit: 27, size: 7.2 },
  { id: 'saturn', name: 'Сатурн', orbit: 31.5, size: 6.6 },
  { id: 'uranus', name: 'Уран', orbit: 36, size: 5 },
  { id: 'neptune', name: 'Нептун', orbit: 40.5, size: 5 },
  { id: 'pluto', name: 'Плутон', orbit: 45, size: 2.2 },
];
