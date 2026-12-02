'use client';

import {
  BODIES,
  planetMoved,
  pointToLongitude,
  selectPlanets,
  SUN_SIZE,
  useAppDispatch,
  useAppSelector,
  type BodyId,
} from '@solar/store';
import { copy } from '@solar/ui';
import Image from 'next/image';
import type { PointerEvent } from 'react';
import { basePath } from '@/basePath';

const centered = 'absolute -translate-x-1/2 -translate-y-1/2';

export function SolarSystem() {
  const dispatch = useAppDispatch();
  const planets = useAppSelector(selectPlanets);

  const drag = (id: BodyId) => (event: PointerEvent<HTMLDivElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const rect = event.currentTarget.parentElement!.getBoundingClientRect();
    const point = {
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    };
    dispatch(planetMoved({ id, longitude: pointToLongitude(point) }));
  };

  return (
    <div className="relative aspect-square w-full max-w-[calc(100dvh-2rem)] touch-none select-none">
      {BODIES.map((body) => (
        <div
          key={body.id}
          className={`${centered} left-1/2 top-1/2 rounded-full border border-line`}
          style={{ width: `${body.orbit * 2}%`, height: `${body.orbit * 2}%` }}
        />
      ))}

      <div
        className={`${centered} left-1/2 top-1/2 drop-shadow-[0_0_2vmin_theme(colors.sun-glow)]`}
        style={{ width: `${SUN_SIZE}%`, height: `${SUN_SIZE}%` }}
      >
        <Image src={`${basePath}/images/planets/sun.webp`} alt={copy.sun} fill sizes="20vw" />
      </div>

      {planets.map((planet) => (
        <div
          key={planet.id}
          className={`${centered} cursor-grab active:cursor-grabbing`}
          style={{
            left: `${planet.position.x}%`,
            top: `${planet.position.y}%`,
            width: `${planet.size}%`,
            height: `${planet.size}%`,
          }}
          onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
          onPointerMove={drag(planet.id)}
        >
          <Image
            src={`${basePath}/images/planets/${planet.id}.webp`}
            alt={planet.name}
            fill
            sizes="10vw"
            draggable={false}
            className="object-contain"
          />
        </div>
      ))}
    </div>
  );
}
