export type ContentImage = {
  /** /photos/<file>, where <file> is in assets/photos. */
  src: string;
  alt: string;
  /** Pixel size of the source file, so the page never jumps while loading. */
  width: number;
  height: number;
  /** CSS object-position, for photos that get cropped. */
  position?: string;
};
