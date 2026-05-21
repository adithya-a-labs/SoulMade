import { useState } from "react";

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  skeletonClassName?: string;
  eager?: boolean;
}

/**
 * Drop-in <img> with:
 * - lazy loading (native, skips network until in view)
 * - async decoding (doesn't block main thread)
 * - skeleton placeholder (prevents layout shift)
 * - blur-up reveal: starts blurred + slightly zoomed, sharpens on load
 * - graceful fade-in once decoded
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
        className={`
          transition-all duration-700 ease-out
          ${loaded
            ? "opacity-100 blur-0 scale-100"
            : "opacity-0 blur-[6px] scale-[1.03]"
          }
          ${className}
        `}
        style={{ willChange: loaded ? "auto" : "opacity, filter, transform" }}
      />
    </>
  );
}
