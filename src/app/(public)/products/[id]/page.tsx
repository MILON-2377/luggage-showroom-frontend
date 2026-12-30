import ProductDetailsSection from "@/src/feature/public/products/components/details/ProductDetailsSection";

export const instant = false;

interface ProductDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { id } = await params;

  return <ProductDetailsSection productId={decodeURIComponent(id)} />;
}