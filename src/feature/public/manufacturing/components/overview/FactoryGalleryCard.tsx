import Image from "next/image";
import ManufacturingSurface from "../shared/ManufacturingSurface";
import type { GalleryImage } from "../../types/manufacturing.types";
export default function FactoryGalleryCard({
  image,
  index,
}: {
  image: GalleryImage;
  index: number;
}) {
  return (
    <ManufacturingSurface className="atelier-frame group overflow-hidden">
      <figure>
        <div className="atelier-shot">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width:640px) 95vw,55vw"
            className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"
          />
        </div>
        <figcaption className="font-serif">
          <i aria-hidden="true">0{index + 1}</i>
          {image.caption}
        </figcaption>
      </figure>
    </ManufacturingSurface>
  );
}
