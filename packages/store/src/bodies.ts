export type BodyId =
  'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'pluto';

export interface BodyDefinition {
  id: BodyId;
  name: string;
  orbit: number;
  size: number;
  source: string;
  offset: number;
}

export const BODIES: readonly BodyDefinition[] = [
  { id: 'mercury', name: 'Меркурій', orbit: 90, size: 16, source: 'mercury', offset: 0 },
  { id: 'venus', name: 'Венера', orbit: 135, size: 24, source: 'venus', offset: 0 },
  { id: 'earth', name: 'Земля', orbit: 180, size: 26, source: 'sun', offset: 180 },
  { id: 'mars', name: 'Марс', orbit: 225, size: 20, source: 'mars', offset: 0 },
  { id: 'jupiter', name: 'Юпітер', orbit: 270, size: 44, source: 'jupiter', offset: 0 },
  { id: 'saturn', name: 'Сатурн', orbit: 315, size: 38, source: 'saturn', offset: 0 },
  { id: 'uranus', name: 'Уран', orbit: 360, size: 30, source: 'uranus', offset: 0 },
  { id: 'neptune', name: 'Нептун', orbit: 405, size: 30, source: 'neptune', offset: 0 },
  { id: 'pluto', name: 'Плутон', orbit: 450, size: 14, source: 'pluto', offset: 0 },
];
