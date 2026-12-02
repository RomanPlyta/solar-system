import {
  BODIES,
  planetMoved,
  pointToLongitude,
  selectPlanets,
  SUN_SIZE,
  useAppDispatch,
  useAppSelector,
  type BodyId,
  type Planet,
  type Point,
} from '@solar/store';
import { colors } from '@solar/ui';
import { useMemo, useRef, useState, type ComponentRef } from 'react';
import { Image, PanResponder, View, type ImageSourcePropType } from 'react-native';

const sunImage = require('../../assets/images/planets/sun.webp');

const planetImages: Record<BodyId, ImageSourcePropType> = {
  mercury: require('../../assets/images/planets/mercury.webp'),
  venus: require('../../assets/images/planets/venus.webp'),
  earth: require('../../assets/images/planets/earth.webp'),
  mars: require('../../assets/images/planets/mars.webp'),
  jupiter: require('../../assets/images/planets/jupiter.webp'),
  saturn: require('../../assets/images/planets/saturn.webp'),
  uranus: require('../../assets/images/planets/uranus.webp'),
  neptune: require('../../assets/images/planets/neptune.webp'),
  pluto: require('../../assets/images/planets/pluto.webp'),
};

const TOUCH_SIZE = 44;

const square = (x: number, y: number, size: number) => ({
  position: 'absolute' as const,
  left: x - size / 2,
  top: y - size / 2,
  width: size,
  height: size,
});

export function SolarSystem({ size }: { size: number }) {
  const planets = useAppSelector(selectPlanets);
  const ref = useRef<ComponentRef<typeof View>>(null);
  const [origin, setOrigin] = useState<Point>({ x: 0, y: 0 });
  const scale = size / 100;
  const center = size / 2;
  const sunSize = SUN_SIZE * scale;

  return (
    <View
      ref={ref}
      onLayout={() => ref.current?.measureInWindow((x, y) => setOrigin({ x, y }))}
      style={{ width: size, height: size }}
    >
      {BODIES.map((body) => (
        <View
          key={body.id}
          className="rounded-full border border-line"
          style={square(center, center, body.orbit * 2 * scale)}
        />
      ))}

      <View
        style={{
          ...square(center, center, sunSize * 0.7),
          borderRadius: sunSize,
          backgroundColor: colors['sun-glow'],
          boxShadow: `0 0 ${sunSize * 0.4}px ${sunSize * 0.1}px ${colors['sun-glow']}`,
        }}
      />
      <Image source={sunImage} style={square(center, center, sunSize)} />

      {planets.map((planet) => (
        <DraggablePlanet key={planet.id} planet={planet} scale={scale} origin={origin} />
      ))}
    </View>
  );
}

function DraggablePlanet({
  planet,
  scale,
  origin,
}: {
  planet: Planet;
  scale: number;
  origin: Point;
}) {
  const dispatch = useAppDispatch();
  const size = planet.size * scale;

  const responder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderTerminationRequest: () => false,
        onPanResponderMove: ({ nativeEvent }) => {
          const point = {
            x: (nativeEvent.pageX - origin.x) / scale,
            y: (nativeEvent.pageY - origin.y) / scale,
          };
          dispatch(planetMoved({ id: planet.id, longitude: pointToLongitude(point) }));
        },
      }),
    [dispatch, planet.id, origin, scale],
  );

  return (
    <View
      {...responder.panHandlers}
      className="items-center justify-center"
      style={square(planet.position.x * scale, planet.position.y * scale, TOUCH_SIZE)}
    >
      <Image
        source={planetImages[planet.id]}
        style={{ width: size, height: size }}
        resizeMode="contain"
      />
    </View>
  );
}
