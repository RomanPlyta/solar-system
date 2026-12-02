'use client';

import {
  BODIES,
  planetMoved,
  pointToLongitude,
  selectPlanets,
  SUN_SIZE,
  SYSTEM_SIZE,
  useAppDispatch,
  useAppSelector,
  type BodyId,
} from '@solar/store';
import { copy } from '@solar/ui';
import { useRef, useState, type PointerEvent } from 'react';
import { backgroundImage, planetImages, sunImage } from '@/config/images';
import { CelestialBody } from './CelestialBody';

const percent = (value: number) => `${(value / SYSTEM_SIZE) * 100}%`;

export function SolarSystem() {
  const dispatch = useAppDispatch();
  const planets = useAppSelector(selectPlanets);
  const containerRef = useRef<HTMLDivElement>(null);
  const [draggingId, setDraggingId] = useState<BodyId | null>(null);

  const startDrag = (id: BodyId) => (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDraggingId(id);
  };

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!draggingId || !rect) return;
    const point = {
      x: ((event.clientX - rect.left) / rect.width) * SYSTEM_SIZE,
      y: ((event.clientY - rect.top) / rect.height) * SYSTEM_SIZE,
    };
    dispatch(planetMoved({ id: draggingId, longitude: pointToLongitude(point) }));
  };

  const stopDrag = () => setDraggingId(null);

  return (
    <div
      ref={containerRef}
      className="relative aspect-square w-full max-w-[640px] touch-none select-none bg-cover bg-center"
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}
    >
      {BODIES.map((body) => (
        <div
          key={body.id}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-orbit"
          style={{ width: percent(body.orbit * 2), height: percent(body.orbit * 2) }}
        />
      ))}

      <CelestialBody
        name={copy.sun}
        image={sunImage}
        className="bg-sun"
        style={{ left: '50%', top: '50%', width: percent(SUN_SIZE), height: percent(SUN_SIZE) }}
      />

      {planets.map((planet) => (
        <CelestialBody
          key={planet.id}
          name={planet.name}
          image={planetImages[planet.id] ?? null}
          className={`bg-planet ${draggingId === planet.id ? 'cursor-grabbing' : 'cursor-grab'}`}
          style={{
            left: percent(planet.position.x),
            top: percent(planet.position.y),
            width: percent(planet.size),
            height: percent(planet.size),
          }}
          onPointerDown={startDrag(planet.id)}
          onPointerMove={drag}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
        />
      ))}
    </div>
  );
}
