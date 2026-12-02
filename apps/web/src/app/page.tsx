import { SolarSystemPage } from '@/components/SolarSystemPage';
import { StoreProvider } from '@/components/StoreProvider';

export default function HomePage() {
  return (
    <StoreProvider>
      <SolarSystemPage />
    </StoreProvider>
  );
}
