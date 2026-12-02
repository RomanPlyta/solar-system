import {
  planetMoved,
  pointToLongitude,
  useAppDispatch,
  type Planet,
  type Point,
} from '@solar/store';
import { useMemo } from 'react';
import { PanResponder, View } from 'react-native';
import { planetImages } from '../config/images';
import { CelestialBody } from './CelestialBody';

const MIN_TOUCH_SIZE = 44;

interface DraggablePlanetProps {
  planet: Planet;
  scale: number;
  origin: Point;
}

export function DraggablePlanet({ planet, scale, origin }: DraggablePlanetProps) {
  const dispatch = useAppDispatch();
  const size = planet.size * scale;
  const touchSize = Math.max(size, MIN_TOUCH_SIZE);

  const responder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderTerminationRequest: () => false,
        onPanResponderMove: (event) => {
          const point = {
            x: (event.nativeEvent.pageX - origin.x) / scale,
            y: (event.nativeEvent.pageY - origin.y) / scale,
          };
          dispatch(planetMoved({ id: planet.id, longitude: pointToLongitude(point) }));
        },
      }),
    [dispatch, planet.id, origin, scale],
  );

  return (
    <View
      {...responder.panHandlers}
      className="absolute items-center justify-center"
      style={{
        width: touchSize,
        height: touchSize,
        left: planet.position.x * scale - touchSize / 2,
        top: planet.position.y * scale - touchSize / 2,
      }}
    >
      <CelestialBody size={size} image={planetImages[planet.id] ?? null} className="bg-planet" />
    </View>
  );
}
