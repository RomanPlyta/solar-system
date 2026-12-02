import Image from 'next/image';
import type { CSSProperties, HTMLAttributes } from 'react';

interface CelestialBodyProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  image: string | null;
  style: CSSProperties;
}

export function CelestialBody({
  name,
  image,
  className = '',
  style,
  ...props
}: CelestialBodyProps) {
  return (
    <div
      title={name}
      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${image ? '' : className}`}
      style={style}
      {...props}
    >
      {image && (
        <Image
          src={image}
          alt={name}
          fill
          sizes="10vw"
          draggable={false}
          className="object-contain"
        />
      )}
    </div>
  );
}
