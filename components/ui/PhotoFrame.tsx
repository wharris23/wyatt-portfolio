"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";

/**
 * Renders the image at `src` if it exists in /public; otherwise shows a
 * glass placeholder with a dashed border. Dropping a file at the right
 * path in /public/photos/ swaps it in automatically — no code changes.
 */
export function PhotoFrame({
  src,
  alt,
  placeholderLabel,
  aspect = "aspect-[4/5]",
  className = "",
  sizes,
}: {
  src: string;
  alt: string;
  placeholderLabel: string;
  /** Tailwind aspect-ratio class, e.g. "aspect-[4/5]" or "aspect-[3/4]" */
  aspect?: string;
  className?: string;
  sizes?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl ${aspect} ${className}`}
    >
      {/* Placeholder layer (shown until the real photo loads) */}
      {!loaded && (
        <div className="glass absolute inset-0 flex flex-col items-center justify-center gap-3 border-dashed! p-6 text-center">
          <ImageIcon
            className="h-8 w-8 text-tertiary"
            strokeWidth={1.5}
            aria-hidden
          />
          <p className="font-mono text-xs leading-relaxed text-secondary">
            {placeholderLabel}
          </p>
        </div>
      )}

      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading="lazy"
          draggable={false}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
