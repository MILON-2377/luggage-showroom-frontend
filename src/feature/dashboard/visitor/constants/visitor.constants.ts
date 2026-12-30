import type { DeviceType, StatsInterval } from "../types/visitor.types";

export const VISITOR_STATS_INTERVALS = [
    "hour",
    "day",
    "week",
    "month",
] as const satisfies readonly StatsInterval[];

export const VISITOR_STATS_INTERVAL_LABELS: Partial<Record<StatsInterval, string>> & {
    hour: string;
    day: string;
    week: string;
    month: string;
} = {
    hour: "Hourly",
    day: "Daily",
    week: "Weekly",
    month: "Monthly",
};

export const VISITOR_DEVICE_TYPES = [
    "desktop",
    "mobile",
    "tablet",
    "unknown",
] as const satisfies readonly DeviceType[];

export const VISITOR_DEVICE_TYPE_LABELS: Record<DeviceType, string> = {
    desktop: "Desktop",
    mobile: "Mobile",
    tablet: "Tablet",
    unknown: "Unknown",
};

export const VISITOR_REALTIME_WINDOW_DEFAULT = 5;
export const VISITOR_REALTIME_WINDOW_MIN = 1;
export const VISITOR_REALTIME_WINDOW_MAX = 60;

export const VISITOR_TOP_LIMIT_DEFAULT = 10;
export const VISITOR_SESSIONS_PAGE_SIZE_DEFAULT = 20;