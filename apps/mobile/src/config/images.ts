import type { BodyId } from '@solar/store';
import type { ImageSourcePropType } from 'react-native';

export const planetImages: Partial<Record<BodyId, ImageSourcePropType>> = {};

export const sunImage: ImageSourcePropType | null = null;

export const backgroundImage: ImageSourcePropType | null = null;
