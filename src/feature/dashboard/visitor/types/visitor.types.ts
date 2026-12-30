export type StatsInterval = "hour" | "day" | "week" | "month";
export type DeviceType = "desktop" | "mobile" | "tablet" | "unknown";

export type VisitorOverviewMetricsResponse = {
    unique_visitors: number;
    new_visitors: number;
    returning_visitors: number;
    sessions: number;
    page_views: number;
    bounced_sessions: number;
    bounce_rate: number;
    avg_pages_per_session: number;
    avg_session_duration_seconds: number;
};

export type VisitorOverviewResponse = {
    date_from: string;
    date_to: string;
    current: VisitorOverviewMetricsResponse;
    previous: VisitorOverviewMetricsResponse;
};

export type VisitorTimeseriesPointResponse = {
    bucket_start: string;
    unique_visitors: number;
    sessions: number;
    page_views: number;
};

export type VisitorTimeseriesResponse = {
    interval: StatsInterval;
    items: VisitorTimeseriesPointResponse[];
};

export type VisitorTopPageItemResponse = {
    path: string;
    page_views: number;
    unique_visitors: number;
};

export type VisitorTopPagesResponse = {
    items: VisitorTopPageItemResponse[];
};

export type VisitorReferrerItemResponse = {
    referrer_host: string;
    sessions: number;
    unique_visitors: number;
};

export type VisitorCampaignItemResponse = {
    utm_source: string | null;
    utm_medium: string | null;
    utm_campaign: string | null;
    sessions: number;
    unique_visitors: number;
};

export type VisitorReferrersResponse = {
    referrers: VisitorReferrerItemResponse[];
    campaigns: VisitorCampaignItemResponse[];
};

export type VisitorCountryItemResponse = {
    country_code: string;
    sessions: number;
    unique_visitors: number;
};

export type VisitorCountriesResponse = {
    items: VisitorCountryItemResponse[];
};

export type VisitorDeviceBreakdownItemResponse = {
    name: string;
    sessions: number;
    unique_visitors: number;
};

export type VisitorDevicesResponse = {
    device_types: VisitorDeviceBreakdownItemResponse[];
    browsers: VisitorDeviceBreakdownItemResponse[];
    operating_systems: VisitorDeviceBreakdownItemResponse[];
};

export type VisitorTopProductItemResponse = {
    product_id: string;
    name: string;
    slug: string;
    page_views: number;
    unique_visitors: number;
};

export type VisitorTopCategoryItemResponse = {
    category_id: string;
    name: string;
    slug: string;
    page_views: number;
    unique_visitors: number;
};

export type VisitorTopProductsResponse = {
    products: VisitorTopProductItemResponse[];
    categories: VisitorTopCategoryItemResponse[];
};

export type VisitorActivePageItemResponse = {
    path: string;
    active_visitors: number;
};

export type VisitorRealtimeResponse = {
    window_minutes: number;
    active_visitors: number;
    active_sessions: number;
    active_pages: VisitorActivePageItemResponse[];
};

export type VisitorSessionListItemResponse = {
    session_id: string;
    visitor_id: string;
    started_at: string;
    last_activity_at: string;
    duration_seconds: number;
    entry_path: string;
    exit_path: string;
    page_view_count: number;
    referrer_host: string | null;
    utm_source: string | null;
    utm_campaign: string | null;
    country_code: string | null;
    device_type: DeviceType;
    browser: string | null;
    os: string | null;
};

export type VisitorSessionListResponse = {
    items: VisitorSessionListItemResponse[];
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
    has_previous: boolean;
    has_next: boolean;
};

export type VisitorSessionPageViewItemResponse = {
    id: string;
    path: string;
    viewed_at: string;
    product_id: string | null;
    product_name: string | null;
    category_id: string | null;
    category_name: string | null;
};

export type VisitorSessionDetailResponse = {
    session_id: string;
    visitor_id: string;
    visitor_first_seen_at: string;
    visitor_total_sessions: number;
    started_at: string;
    last_activity_at: string;
    duration_seconds: number;
    entry_path: string;
    exit_path: string;
    page_view_count: number;
    referrer_url: string | null;
    referrer_host: string | null;
    utm_source: string | null;
    utm_medium: string | null;
    utm_campaign: string | null;
    utm_term: string | null;
    utm_content: string | null;
    country_code: string | null;
    language: string | null;
    device_type: DeviceType;
    browser: string | null;
    os: string | null;
    user_agent: string | null;
    page_views: VisitorSessionPageViewItemResponse[];
};

export type VisitorDateRangeParams = {
    date_from: string;
    date_to: string;
};

export type VisitorTimeseriesParams = VisitorDateRangeParams & {
    interval?: StatsInterval;
};

export type VisitorLimitParams = VisitorDateRangeParams & {
    limit?: number;
};

export type VisitorSessionsParams = {
    page?: number;
    page_size?: number;
    date_from?: string | null;
    date_to?: string | null;
    country_code?: string | null;
    device_type?: DeviceType | null;
    referrer_host?: string | null;
};