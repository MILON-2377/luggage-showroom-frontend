import { adminFetch } from "@/src/lib/api/client";

import type {
  CreateProductRequest,
  CreateProductResponse,
  ListProductsParams,
  ProductDetailResponse,
  ProductListResponse,
  UpdateProductRequest,
  UpdateProductResponse,
} from "../types/product.types";

const CATALOG_PRODUCTS_ENDPOINT = "catalog/products";

function buildListProductsEndpoint(params: ListProductsParams = {}): string {
  const searchParams = new URLSearchParams();

  if (params.page !== undefined) {
    searchParams.set("page", String(params.page));
  }
  if (params.page_size !== undefined) {
    searchParams.set("page_size", String(params.page_size));
  }
  if (params.search && params.search.trim()) {
    searchParams.set("search", params.search.trim());
  }
  if (params.status) {
    searchParams.set("status", params.status);
  }
  if (params.category_id) {
    searchParams.set("category_id", params.category_id);
  }
  if (params.include_subcategories !== undefined) {
    searchParams.set(
      "include_subcategories",
      String(params.include_subcategories),
    );
  }
  if (params.is_featured !== undefined && params.is_featured !== null) {
    searchParams.set("is_featured", String(params.is_featured));
  }
  if (params.sort_by) {
    searchParams.set("sort_by", params.sort_by);
  }
  if (params.sort_direction) {
    searchParams.set("sort_direction", params.sort_direction);
  }

  const query = searchParams.toString();
  return query ? `${CATALOG_PRODUCTS_ENDPOINT}?${query}` : CATALOG_PRODUCTS_ENDPOINT;
}

export function listProducts(
  params: ListProductsParams = {},
  signal?: AbortSignal,
): Promise<ProductListResponse> {
  return adminFetch<ProductListResponse>(buildListProductsEndpoint(params), {
    method: "GET",
    signal,
  });
}

export function getProductById(
  productId: string,
  signal?: AbortSignal,
): Promise<ProductDetailResponse> {
  const encodedId = encodeURIComponent(productId);
  return adminFetch<ProductDetailResponse>(
    `${CATALOG_PRODUCTS_ENDPOINT}/${encodedId}`,
    {
      method: "GET",
      signal,
    },
  );
}

export function createProduct(
  payload: CreateProductRequest,
  signal?: AbortSignal,
): Promise<CreateProductResponse> {
  return adminFetch<CreateProductResponse>(CATALOG_PRODUCTS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal,
  });
}

export function updateProduct(
  productId: string,
  payload: UpdateProductRequest,
  signal?: AbortSignal,
): Promise<UpdateProductResponse> {
  const encodedId = encodeURIComponent(productId);
  return adminFetch<UpdateProductResponse>(
    `${CATALOG_PRODUCTS_ENDPOINT}/${encodedId}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal,
    },
  );
}