export interface RecordPageViewRequest {
    anonymous_id: string;
    path: string;
    referrer_url?: string | null;
    utm_source?: string | null;
    utm_medium?: string | null;
    utm_campaign?: string | null;
    utm_term?: string | null;
    utm_content?: string | null;
    language?: string | null;
    product_slug?: string | null;
    category_slug?: string | null;
}