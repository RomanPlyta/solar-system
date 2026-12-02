'use client';

import { selectPlanets, useAppSelector } from '@solar/store';
import { copy } from '@solar/ui';

export function PlanetList() {
  const planets = useAppSelector(selectPlanets);

  return (
    <section className="flex flex-col gap-2 md:w-56">
      <h2 className="font-semibold">{copy.planets}</h2>
      <ul className="flex flex-col divide-y divide-border">
        {planets.map((planet) => (
          <li key={planet.id} className="flex justify-between py-1">
            <span>{planet.name}</span>
            <span className="tabular-nums text-muted">{planet.longitude.toFixed(1)}°</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
