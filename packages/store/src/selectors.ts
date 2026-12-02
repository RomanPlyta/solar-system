import { createSelector } from '@reduxjs/toolkit';
import { BODIES, type BodyDefinition } from './bodies';
import { longitudeToPoint, type Point } from './geometry';
import type { RootState } from './store';

export interface Planet extends BodyDefinition {
  longitude: number;
  position: Point;
}

export const selectStatus = (state: RootState) => state.planets.status;

export const selectPlanets = createSelector(
  (state: RootState) => state.planets.longitudes,
  (longitudes): Planet[] =>
    BODIES.flatMap((body) => {
      const longitude = longitudes[body.id];
      if (longitude === undefined) return [];
      return [{ ...body, longitude, position: longitudeToPoint(longitude, body.orbit) }];
    }),
);
