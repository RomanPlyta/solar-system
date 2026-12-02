import './global.css';
import { makeStore, StoreProvider } from '@solar/store';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SolarSystemScreen } from './src/screens/SolarSystemScreen';

export default function App() {
  const [store] = useState(makeStore);

  return (
    <SafeAreaProvider>
      <StoreProvider store={store}>
        <StatusBar style="light" />
        <SolarSystemScreen />
      </StoreProvider>
    </SafeAreaProvider>
  );
}
