import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { fetchPlanetaryPositions } from '@solar/api';
import { BODIES, type BodyId } from './bodies';
import { normalizeAngle } from './geometry';

interface PlanetsState {
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  longitudes: Partial<Record<BodyId, number>>;
}

const initialState: PlanetsState = {
  status: 'idle',
  longitudes: {},
};

export const loadPlanets = createAsyncThunk('planets/load', fetchPlanetaryPositions);

export const planetsSlice = createSlice({
  name: 'planets',
  initialState,
  reducers: {
    planetMoved(state, action: PayloadAction<{ id: BodyId; longitude: number }>) {
      state.longitudes[action.payload.id] = action.payload.longitude;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadPlanets.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(loadPlanets.fulfilled, (state, { payload: { bodies } }) => {
        state.status = 'succeeded';
        for (const { id } of BODIES) {
          state.longitudes[id] =
            id === 'earth' ? normalizeAngle(bodies.sun.longitude + 180) : bodies[id].longitude;
        }
      })
      .addCase(loadPlanets.rejected, (state) => {
        state.status = 'failed';
      });
  },
});

export const { planetMoved } = planetsSlice.actions;
