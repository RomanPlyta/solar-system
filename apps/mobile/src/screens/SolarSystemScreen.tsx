import { loadPlanets, selectStatus, useAppDispatch, useAppSelector } from '@solar/store';
import { copy } from '@solar/ui';
import { useEffect } from 'react';
import { Pressable, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PlanetList } from '../components/PlanetList';
import { SolarSystem } from '../components/SolarSystem';

const PADDING = 16;

export function SolarSystemScreen() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectStatus);
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const systemSize = isLandscape
    ? height - PADDING * 4
    : Math.min(width - PADDING * 2, height * 0.5);

  useEffect(() => {
    void dispatch(loadPlanets());
  }, [dispatch]);

  const header = (
    <View className="gap-2">
      <View className="flex-row items-center justify-between">
        <Text className="text-title font-semibold text-foreground">{copy.title}</Text>
        <Pressable
          onPress={() => void dispatch(loadPlanets())}
          disabled={status === 'loading'}
          className={`rounded bg-primary px-4 py-2 ${status === 'loading' ? 'opacity-50' : ''}`}
        >
          <Text className="text-body text-primary-foreground">{copy.refresh}</Text>
        </Pressable>
      </View>
      {status === 'loading' && <Text className="text-body text-muted">{copy.loading}</Text>}
      {status === 'failed' && <Text className="text-body text-muted">{copy.error}</Text>}
    </View>
  );

  if (isLandscape) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        <View className="flex-1 flex-row gap-4 p-screen">
          <SolarSystem size={systemSize} />
          <View className="flex-1 gap-4">
            {header}
            <PlanetList />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 gap-4 p-screen">
        {header}
        <SolarSystem size={systemSize} />
        <PlanetList />
      </View>
    </SafeAreaView>
  );
}
