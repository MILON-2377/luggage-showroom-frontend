import { getPublicProduct } from "@/src/feature/public/products/api/product.api";

// Read-only presentation cache. Basket state and API payloads never contain this data.
const photos = new Map<string, Promise<string | null>>();
export function getInquiryProductPhoto(productId: string): Promise<string | null> {
  const cached = photos.get(productId);
  if (cached) return cached;
  const request = getPublicProduct(productId).then(product => {
    const media = [...product.media].sort((a, b) => a.display_order - b.display_order);
    return (media.find(item => item.media_role === "primary") || media[0])?.url || null;
  }).catch(() => {
    photos.delete(productId);
    return null;
  });
  // Bound memory use when browsing a large catalog. This does not affect basket storage.
  if (photos.size >= 100) photos.delete(photos.keys().next().value!);
  photos.set(productId, request);
  return request;
}
