export interface ApiBody {
  longitude: number;
}

export interface PlanetaryPositionsResponse {
  datetime: string;
  bodies: Partial<Record<string, ApiBody>>;
}
