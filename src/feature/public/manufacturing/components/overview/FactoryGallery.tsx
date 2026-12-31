import {
  ManufacturingBlock,
  ManufacturingHeading,
} from "../shared/ManufacturingUi";
import FactoryGalleryCard from "./FactoryGalleryCard";
import type { CopyProps, GalleryImage } from "../../types/manufacturing.types";
export default function FactoryGallery({
  copy,
  images,
}: CopyProps & { images: GalleryImage[] }) {
  if (!images.length) return null;
  return (
    <ManufacturingBlock id="factory-photos">
      <ManufacturingHeading {...copy.gallery} />
      <div className="mf-reel">
        {images.map((image, index) => {
          const caption = copy.photos.galleryCaptions[index] ?? image.caption;
          return (
            <FactoryGalleryCard
              key={image.src}
              image={{ ...image, alt: image.alt || caption, caption }}
            />
          );
        })}
      </div>
    </ManufacturingBlock>
  );
}
