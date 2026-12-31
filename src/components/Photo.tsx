import Image from "next/image";
import type { CSSProperties } from "react";
import type { ContentImage } from "@/content/types";

type PhotoProps = {
  image: ContentImage;
  sizes: string;
  className?: string;
  style?: CSSProperties;
};

// Real photos (desaturated at build time) with a dark gradient so they sit
// into the canvas rather than glare off it. The caller sets the aspect ratio.
export function Photo({ image, sizes, className = "", style }: PhotoProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-sm bg-surface ${className}`}
      style={style}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className="object-cover"
        style={image.position ? { objectPosition: image.position } : undefined}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-canvas/70 via-canvas/10 to-transparent"
      />
    </div>
  );
}
