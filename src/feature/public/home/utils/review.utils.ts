import type { HomeReviewItem } from "../types/client-reviews.types";

export const FALLBACK_HOME_REVIEWS: HomeReviewItem[] = [
  {
    review_id: "fallback-1",
    reviewer_name: "Michael Anderson",
    title: "Wholesale Distributor",
    company_name: "Global Travel Supplies",
    country: "United States",
    avatar_media_id: null,
    rating: 5,
    message:
      "The quality of the luggage exceeded our expectations. The finishing, material selection, and attention to detail were impressive. Their team also made the customization process very smooth.",
    is_featured: true,
    created_at: "",
  },
  {
    review_id: "fallback-2",
    reviewer_name: "Sarah Williams",
    title: "Purchasing Manager",
    company_name: "Elite Fashion Trading",
    country: "United Kingdom",
    avatar_media_id: null,
    rating: 5,
    message:
      "We were looking for a reliable manufacturing partner for our handbag collection. The product quality, communication, and customization options made the experience excellent.",
    is_featured: true,
    created_at: "",
  },
  {
    review_id: "fallback-3",
    reviewer_name: "David Chen",
    title: "Import Manager",
    company_name: "Pacific Commercial Group",
    country: "Australia",
    avatar_media_id: null,
    rating: 5,
    message:
      "From product development to final packaging, the entire process was professionally managed. We particularly appreciate the consistency and attention to quality.",
    is_featured: true,
    created_at: "",
  },
  {
    review_id: "fallback-4",
    reviewer_name: "James Mitchell",
    title: "Retail Business Owner",
    company_name: "Urban Travel Store",
    country: "Canada",
    avatar_media_id: null,
    rating: 5,
    message:
      "The luggage collection offers excellent design and practical features. We also appreciated the flexibility to customize colors, branding, and packaging for our business.",
    is_featured: true,
    created_at: "",
  },
];

export function getReviewerInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}