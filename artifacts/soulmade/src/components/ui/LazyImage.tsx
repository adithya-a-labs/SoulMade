import { useState } from "react";

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  skeletonClassName?: string;
  eager?: boolean;
}

/**
 * Drop-in replacement for <img> with:
 * - lazy loading (below-fold images skip network until visible)
 * - async decoding (doesn't block main thread)
 * - skeleton placeholder (prevents layout shift)
 * - smooth fade-in once fully loaded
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
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
      />
    </>
  );
}
