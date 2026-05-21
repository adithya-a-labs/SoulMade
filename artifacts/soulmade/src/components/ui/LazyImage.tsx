import { useState } from "react";

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  skeletonClassName?: string;
  eager?: boolean;
}

/**
 * Simple lazy-loading image with:
 * - Native lazy loading (skips network until near viewport)
 * - Pulse skeleton placeholder while loading
 * - Opacity fade-in once the image has loaded and decoded
 * - No blur/scale transforms that could fight external CSS transitions
 */
export function LazyImage({
  src,
  alt,
  className = "",
  skeletonClassName = "",
  eager = false,
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && (
        <div
          aria-hidden
          className={`absolute inset-0 bg-border/20 animate-pulse ${skeletonClassName}`}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="auto"
        onLoad={() => {
          console.log("[LazyImage] loaded:", src.slice(0, 60));
          setLoaded(true);
        }}
        onError={(e) => {
          console.error("[LazyImage] failed to load:", src.slice(0, 80), e);
        }}
        style={{
          opacity: loaded ? 1 : 0,
          transition: loaded ? "opacity 0.5s ease-out" : "none",
        }}
        className={className}
      />
    </>
  );
}
