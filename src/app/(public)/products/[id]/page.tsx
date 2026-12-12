"use client";

import { use } from "react";

import ProductDetailsSection from "@/src/feature/public/products/components/details/ProductDetailsSection";

interface ProductDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { id } = use(params);

  return <ProductDetailsSection productId={decodeURIComponent(id)} />;
}