'use client';

import Image, { type ImageProps } from 'next/image';
import sizes from '@/lib/portfolio-image-sizes.json';
import generatedImages from '@/lib/portfolio-images.generated.json';

const images: Record<string, { key: string; width: number; color?: string }> = generatedImages;

export default function PortfolioImage({ alt, ...props }: ImageProps) {
  const image = typeof props.src === 'string' ? images[props.src] : undefined;
  if (!image) return <Image {...props} alt={alt} />;

  return (
    <Image
      {...props}
      alt={alt}
      // A flat colour from the image itself until it arrives, instead of an empty box.
      // Not for letterboxed images, where the colour would show around the picture.
      style={image.color && !props.className?.includes('object-contain') ? { backgroundColor: image.color, ...props.style } : props.style}
      loader={({ width }) => {
        const size = Math.min(image.width, Math.max(sizes.imageSizes[0], width));
        return `/portfolio-images/${image.key}/${size}.webp`;
      }}
    />
  );
}
