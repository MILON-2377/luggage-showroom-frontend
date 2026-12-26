import type { AttributeDataType } from "./attribute.types";
import type { CategoryStatus } from "./category.types";
import type { RecordStatus } from "./product.types";

export type ProductOverviewStatusCount = {
  status: RecordStatus;
  count: number;
};

export type ProductOverviewSummary = {
  total_products: number;
  published_products: number;
  draft_products: number;
  featured_products: number;
  status_counts: ProductOverviewStatusCount[];
};

export type CategoryOverviewStatusCount = {
  status: CategoryStatus | string;
  count: number;
};

export type CategoryOverviewSummary = {
  total_categories: number;
  active_categories: number;
  draft_categories: number;
  archived_categories: number;
  parent_categories: number;
  subcategories: number;
  status_counts: CategoryOverviewStatusCount[];
};

export type AttributeOverviewDataTypeCount = {
  data_type: AttributeDataType;
  count: number;
};

export type AttributeOverviewSummary = {
  total_attributes: number;
  custom_allowed_attributes: number;
  data_type_counts: AttributeOverviewDataTypeCount[];
};

export type RecentProductCategory = {
  category_id: string;
  name: string;
};

export type RecentProductItem = {
  product_id: string;
  product_code: string;
  name: string;
  status: RecordStatus;
  category: RecentProductCategory;
  created_at: string;
};

export type CatalogOverviewResponse = {
  products: ProductOverviewSummary;
  categories: CategoryOverviewSummary;
  attributes: AttributeOverviewSummary;
  recent_products: RecentProductItem[];
};