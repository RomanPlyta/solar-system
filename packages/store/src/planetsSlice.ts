import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchPlanetaryPositions } from '@solar/api';
import { BODIES, type BodyId } from './bodies';
import { normalizeAngle } from './geometry';

export type Status = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface PlanetsState {
  status: Status;
  longitudes: Partial<Record<BodyId, number>>;
}

const initialState: PlanetsState = {
  status: 'idle',
  longitudes: {},
};

export const loadPlanets = createAsyncThunk('planets/load', fetchPlanetaryPositions, {
  condition: (_, { getState }) =>
    (getState() as { planets: PlanetsState }).planets.status !== 'loading',
});

export const planetsSlice = createSlice({
  name: 'planets',
  initialState,
  reducers: {
    planetMoved(state, action: PayloadAction<{ id: BodyId; longitude: number }>) {
      state.longitudes[action.payload.id] = normalizeAngle(action.payload.longitude);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadPlanets.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(loadPlanets.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.longitudes = {};
        for (const body of BODIES) {
          const source = action.payload.bodies[body.source];
          if (source) state.longitudes[body.id] = normalizeAngle(source.longitude + body.offset);
        }
      })
      .addCase(loadPlanets.rejected, (state) => {
        state.status = 'failed';
      });
  },
});

export const { planetMoved } = planetsSlice.actions;
