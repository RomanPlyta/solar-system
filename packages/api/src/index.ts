import type { PlanetaryPositionsResponse } from './types';

export type { ApiBody, PlanetaryPositionsResponse } from './types';

export const API_URL = 'https://freehoroscopeapi.com/api/v1/planetary-positions?zodiac=tropical';

export async function fetchPlanetaryPositions(): Promise<PlanetaryPositionsResponse> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return (await response.json()) as PlanetaryPositionsResponse;
}
