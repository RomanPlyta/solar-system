'use client';

import { loadPlanets, selectStatus, useAppDispatch, useAppSelector } from '@solar/store';
import { copy } from '@solar/ui';
import { useEffect } from 'react';
import { PlanetList } from './PlanetList';
import { SolarSystem } from './SolarSystem';

export function SolarSystemPage() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectStatus);
  const refresh = () => void dispatch(loadPlanets());

  useEffect(() => {
    void dispatch(loadPlanets());
  }, [dispatch]);

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-4 p-screen">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-title font-semibold">{copy.title}</h1>
        <button
          type="button"
          onClick={refresh}
          disabled={status === 'loading'}
          className="rounded bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50"
        >
          {copy.refresh}
        </button>
      </header>

      {status === 'loading' && <p className="text-muted">{copy.loading}</p>}
      {status === 'failed' && <p className="text-muted">{copy.error}</p>}

      <div className="flex flex-col gap-4 md:flex-row md:items-start">
        <SolarSystem />
        <PlanetList />
      </div>
    </main>
  );
}
