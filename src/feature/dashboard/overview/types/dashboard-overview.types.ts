import type { InquiryStatus } from "@/src/feature/dashboard/inquiry/types/inquiry.types";
import type { QuotationStatus } from "@/src/feature/dashboard/quotation/types/quotation.types";

export type Currency = "USD" | "CNY";
export type Interval = "day" | "week" | "month";
export type ProductSort = "page_views" | "unique_visitors" | "inquiries" | "quotations" | "accepted_quotations";
export type StageName = "inquiries" | "quoted" | "accepted" | "payment_received";
export type Priority = "critical" | "high" | "medium";

// FastAPI serializes Pydantic decimals as strings.
export type Decimal = string;

export interface DashboardPeriod {
    date_from?: string;
    date_to?: string;
}

export interface DashboardFinancialParams extends DashboardPeriod {
    currency?: Currency;
}

export interface DashboardPerformanceParams extends DashboardFinancialParams {
    interval?: Interval;
}

export interface DashboardProductPerformanceParams extends DashboardPeriod {
    sort_by?: ProductSort;
    limit?: number;
}

export interface DashboardRecentParams {
    inquiry_limit?: number;
    quotation_limit?: number;
}

export interface CountComparison {
    current: number;
    previous: number;
    change_percent: number | null;
}

export interface MoneyComparison {
    current: Decimal;
    previous: Decimal;
    change_percent: number | null;
    currency: Currency;
}

export interface Metrics {
    unique_visitors: CountComparison | null;
    new_inquiries: CountComparison | null;
    quotations_created: CountComparison | null;
    accepted_quotations: CountComparison | null;
    net_payments: MoneyComparison | null;
}

export interface CatalogCounts {
    total_products: number;
    published_products: number;
    draft_products: number;
}

export type DashboardActivityArea =
    | "products"
    | "inquiries"
    | "quotation"
    | "reviews";

export type DashboardActivityAction =
    | "created"
    | "updated";

export interface DashboardProductCard {
    id: string;
    title: string;
    reference: string;
    src: string;
    href: string;
}

export interface DashboardActivityRow {
    id: string;
    time: string;
    area: DashboardActivityArea;
    action: DashboardActivityAction;
    status: string;
}

export interface DashboardOverviewResponse {
    date_from: string;
    date_to: string;
    generated_at: string;
    metrics: Metrics;
    catalog: CatalogCounts | null;
    products: DashboardProductCard[];
    activity: DashboardActivityRow[];
}

export interface DashboardOverviewParams extends DashboardFinancialParams {
    product_limit?: number;
    activity_limit?: number;
}

export interface DashboardProductsParams {
    limit?: number;
}

export interface DashboardActivityParams {
    limit?: number;
}

export interface PerformancePoint {
    date: string;
    visitors: number | null;
    inquiries: number | null;
    quotations_created: number | null;
    quotations_accepted: number | null;
    payments_collected: Decimal | null;
}

export interface PerformanceResponse {
    interval: Interval;
    currency: Currency;
    items: PerformancePoint[];
}

export interface PipelineStage {
    stage: StageName;
    count: number;
    conversion_percent: number | null;
}

export interface PipelineResponse {
    stages: PipelineStage[];
    overall_conversion_percent: number | null;
}

export interface FinancialResponse {
    currency: Currency;
    payments_collected: Decimal;
    refunded_amount: Decimal;
    net_payments: Decimal;
    outstanding_amount: Decimal;
    overdue_amount: Decimal;
    pending_requests: number;
    paid_requests: number;
    failed_requests: number;
    requires_review: number;
}

export interface RecentInquiry {
    id: string;
    inquiry_number: string;
    company_name: string | null;
    country: string | null;
    status: InquiryStatus;
    is_assigned: boolean;
    created_at: string;
}

export interface RecentQuotation {
    id: string;
    quotation_number: string;
    company_name: string | null;
    status: QuotationStatus;
    total_amount: Decimal | null;
    currency: Currency | null;
    valid_until: string | null;
    created_at: string;
}

export interface RecentResponse {
    inquiries: RecentInquiry[] | null;
    quotations: RecentQuotation[] | null;
}

export interface ProductPerformance {
    product_id: string;
    product_code: string;
    name: string;
    image_url: string | null;
    page_views: number | null;
    unique_visitors: number | null;
    inquiry_count: number | null;
    quotation_count: number | null;
    accepted_quotation_count: number | null;
}

export interface ProductPerformanceResponse {
    items: ProductPerformance[];
}

export interface AttentionSummary {
    unassigned_inquiries: number | null;
    stale_inquiries: number | null;
    expiring_quotations: number | null;
    open_quotation_change_requests: number | null;
    overdue_payments: number | null;
    payments_requiring_review: number | null;
    pending_reviews: number | null;
    failed_emails: number | null;
}

export interface AttentionItem {
    id: string;
    type: string;
    priority: Priority;
    reference: string | null;
    resource_type: string;
    resource_id: string;
    due_at: string | null;
    created_at: string;
}

export interface AttentionResponse {
    summary: AttentionSummary;
    items: AttentionItem[];
}

export interface BusinessEvent {
    id: string;
    event: string;
    resource_type: string;
    resource_id: string;
    reference: string | null;
    occurred_at: string;
}

export interface BusinessActivityResponse {
    items: BusinessEvent[];
}
