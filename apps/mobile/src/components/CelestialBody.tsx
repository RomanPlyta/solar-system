import { Image, View, type ImageSourcePropType } from 'react-native';

interface CelestialBodyProps {
  size: number;
  image: ImageSourcePropType | null;
  className: string;
}

export function CelestialBody({ size, image, className }: CelestialBodyProps) {
  if (image) {
    return <Image source={image} style={{ width: size, height: size }} resizeMode="contain" />;
  }
  return <View className={`rounded-full ${className}`} style={{ width: size, height: size }} />;
}
