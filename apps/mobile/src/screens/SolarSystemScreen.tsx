import {
  loadPlanets,
  selectPlanets,
  selectStatus,
  useAppDispatch,
  useAppSelector,
} from '@solar/store';
import { copy } from '@solar/ui';
import { useEffect } from 'react';
import {
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SolarSystem } from '../components/SolarSystem';

const background = require('../../assets/images/background/space-mob.webp');

export function SolarSystemScreen() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectStatus);
  const planets = useAppSelector(selectPlanets);
  const { width } = useWindowDimensions();

  useEffect(() => {
    void dispatch(loadPlanets());
  }, [dispatch]);

  return (
    <ImageBackground
      source={background}
      resizeMode="cover"
      imageStyle={{ width: '100%', height: '100%' }}
      className="flex-1 bg-background"
    >
      <SafeAreaView className="flex-1">
        <View className="gap-2 p-4">
          <Pressable
            onPress={() => void dispatch(loadPlanets())}
            disabled={status === 'loading'}
            className={`items-center rounded bg-foreground py-2 ${status === 'loading' ? 'opacity-50' : ''}`}
          >
            <Text className="text-sm font-semibold text-background">{copy.refresh}</Text>
          </Pressable>
          {status === 'loading' && (
            <Text className="text-sm text-foreground opacity-60">{copy.loading}</Text>
          )}
          {status === 'failed' && (
            <Text className="text-sm text-foreground opacity-60">{copy.error}</Text>
          )}
        </View>

        <SolarSystem size={width} />

        <ScrollView className="flex-1" contentContainerClassName="p-4">
          <Text className="mb-2 text-sm font-semibold text-foreground">{copy.planets}</Text>
          {planets.map((planet) => (
            <View key={planet.id} className="flex-row justify-between border-b border-line py-1">
              <Text className="text-sm text-foreground">{planet.name}</Text>
              <Text className="text-sm text-foreground opacity-60">
                {planet.longitude.toFixed(1)}°
              </Text>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}
