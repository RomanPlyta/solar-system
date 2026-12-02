import {
  BODIES,
  selectPlanets,
  SUN_SIZE,
  SYSTEM_SIZE,
  useAppSelector,
  type Point,
} from '@solar/store';
import { useRef, useState, type ComponentRef } from 'react';
import { ImageBackground, View } from 'react-native';
import { backgroundImage, sunImage } from '../config/images';
import { CelestialBody } from './CelestialBody';
import { DraggablePlanet } from './DraggablePlanet';

export function SolarSystem({ size }: { size: number }) {
  const planets = useAppSelector(selectPlanets);
  const containerRef = useRef<ComponentRef<typeof View>>(null);
  const [origin, setOrigin] = useState<Point>({ x: 0, y: 0 });
  const scale = size / SYSTEM_SIZE;
  const center = size / 2;

  const measure = () => {
    containerRef.current?.measureInWindow((x, y) => setOrigin({ x, y }));
  };

  return (
    <View ref={containerRef} onLayout={measure} style={{ width: size, height: size }}>
      <ImageBackground
        source={backgroundImage ?? undefined}
        resizeMode="cover"
        style={{ width: size, height: size }}
      >
        {BODIES.map((body) => (
          <View
            key={body.id}
            className="absolute rounded-full border border-orbit"
            style={{
              width: body.orbit * 2 * scale,
              height: body.orbit * 2 * scale,
              left: center - body.orbit * scale,
              top: center - body.orbit * scale,
            }}
          />
        ))}

        <View
          className="absolute"
          style={{ left: center - (SUN_SIZE * scale) / 2, top: center - (SUN_SIZE * scale) / 2 }}
        >
          <CelestialBody size={SUN_SIZE * scale} image={sunImage} className="bg-sun" />
        </View>

        {planets.map((planet) => (
          <DraggablePlanet key={planet.id} planet={planet} scale={scale} origin={origin} />
        ))}
      </ImageBackground>
    </View>
  );
}
