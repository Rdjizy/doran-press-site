import React, { useState } from 'react';
import type { Product } from '../data/catalog';
import { EditorialBookCover } from './EditorialBookCover';

interface PreviewImageProps {
  src?: string;
  alt: string;
  fallbackProduct: Pick<Product, 'coverVariant' | 'seriesCode' | 'title' | 'subtitle'>;
  fit?: 'cover' | 'contain';
  compact?: boolean;
  book3d?: boolean;
  showPageEdges?: boolean;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export const PreviewImage: React.FC<PreviewImageProps> = ({
  src,
  alt,
  fallbackProduct,
  fit = 'cover',
  compact = false,
  book3d = false,
  showPageEdges = false,
  className = '',
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <EditorialBookCover
        variant={fallbackProduct.coverVariant}
        seriesCode={fallbackProduct.seriesCode}
        title={fallbackProduct.title}
        subtitle={fallbackProduct.subtitle}
        compact={compact}
        className={className}
      />
    );
  }

  const imgEl = (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={
        fit === 'contain'
          ? `max-h-full max-w-full w-auto h-auto object-contain ${className}`
          : `h-full w-full object-cover object-top ${className}`
      }
    />
  );

  if (!book3d) {
    return imgEl;
  }

  return (
    <div
      className={`relative inline-flex max-h-full max-w-full items-center justify-center ${
        showPageEdges ? 'book-page-edges' : ''
      } ${fit === 'cover' ? 'h-full w-full' : ''}`}
    >
      <div
        className={`book-spine-crease book-3d-shadow relative z-10 overflow-hidden rounded-[3px] ${
          fit === 'cover' ? 'h-full w-full' : 'max-h-full max-w-full flex'
        }`}
      >
        {imgEl}
      </div>
    </div>
  );
};
