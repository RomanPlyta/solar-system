'use client';

import {
  loadPlanets,
  selectPlanets,
  selectStatus,
  useAppDispatch,
  useAppSelector,
} from '@solar/store';
import { copy } from '@solar/ui';
import { useEffect } from 'react';
import { SolarSystem } from './SolarSystem';

export function SolarSystemPage() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectStatus);
  const planets = useAppSelector(selectPlanets);
  const refresh = () => void dispatch(loadPlanets());

  useEffect(() => {
    void dispatch(loadPlanets());
  }, [dispatch]);

  return (
    <main className="flex min-h-dvh flex-col items-center gap-4 p-4 lg:flex-row lg:items-start lg:justify-center">
      <SolarSystem />

      <aside className="flex w-full max-w-sm flex-col gap-4 lg:w-56 lg:shrink-0">
        <button
          type="button"
          onClick={refresh}
          disabled={status === 'loading'}
          className="rounded bg-foreground px-4 py-2 font-semibold text-background disabled:opacity-50"
        >
          {copy.refresh}
        </button>

        {status === 'loading' && <p className="opacity-60">{copy.loading}</p>}
        {status === 'failed' && <p className="opacity-60">{copy.error}</p>}

        <h2 className="font-semibold">{copy.planets}</h2>
        <ul className="divide-y divide-line">
          {planets.map((planet) => (
            <li key={planet.id} className="flex justify-between py-1">
              <span>{planet.name}</span>
              <span className="opacity-60">{planet.longitude.toFixed(1)}°</span>
            </li>
          ))}
        </ul>
      </aside>
    </main>
  );
}
