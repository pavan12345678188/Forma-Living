import { useEffect, useState } from 'react';
import type { Product } from '../data/products';
import { requestSnapshot } from './three/snapshot';

export default function ProductVisual({
  product,
  finishIndex = 0,
  frameIndex = 0,
  prefer3DSnapshot = false,
  className = '',
}: {
  product: Product;
  finishIndex?: number;
  frameIndex?: number;
  prefer3DSnapshot?: boolean;
  className?: string;
}) {
  const finish = product.finishes[finishIndex] ?? product.finishes[0];
  const frame = product.frameFinishes[frameIndex] ?? product.frameFinishes[0];
  const usePhoto = Boolean(product.image) && finishIndex === 0 && !prefer3DSnapshot;
  const [snapUrl, setSnapUrl] = useState<string | null>(null);

  useEffect(() => {
    if (usePhoto) return;
    let alive = true;
    requestSnapshot(
      product.kind,
      finish.color,
      finish.materialType,
      frame.color,
      frame.materialType
    ).then((url) => {
      if (alive && url) setSnapUrl(url);
    });
    return () => {
      alive = false;
    };
  }, [usePhoto, product.kind, finish.color, finish.materialType, frame.color, frame.materialType]);

  if (usePhoto) {
    return (
      <img
        src={product.image}
        alt={product.name}
        className={`pv-photo ${className}`}
        loading="lazy"
      />
    );
  }

  return snapUrl ? (
    <img
      src={snapUrl}
      alt={`${product.name} in ${finish.name}`}
      className={`pv-snap ${className}`}
    />
  ) : (
    <div className="pv-loading" aria-hidden="true">
      <div className="pv-pulse" />
    </div>
  );
}
