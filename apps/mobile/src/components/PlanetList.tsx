import { selectPlanets, useAppSelector } from '@solar/store';
import { copy } from '@solar/ui';
import { ScrollView, Text, View } from 'react-native';

export function PlanetList() {
  const planets = useAppSelector(selectPlanets);

  return (
    <View className="flex-1 gap-2">
      <Text className="text-body font-semibold text-foreground">{copy.planets}</Text>
      <ScrollView>
        {planets.map((planet) => (
          <View key={planet.id} className="flex-row justify-between border-b border-border py-1">
            <Text className="text-body text-foreground">{planet.name}</Text>
            <Text className="text-body text-muted">{planet.longitude.toFixed(1)}°</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
