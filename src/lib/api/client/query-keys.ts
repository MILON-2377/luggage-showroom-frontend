import type {
    DashboardActivityParams,
    DashboardFinancialParams,
    DashboardPerformanceParams,
    DashboardPeriod,
    DashboardProductPerformanceParams,
    DashboardRecentParams,
    DashboardOverviewParams,
    DashboardProductsParams,
} from "@/src/feature/dashboard/overview/types/dashboard-overview.types";

const root = ["api"] as const;
const publicRoot = [...root, "public"] as const;
const adminRoot = [...root, "admin"] as const;
const authRoot = [...root, "auth"] as const;

type QueryParams = Readonly<Record<string, string | number | boolean | null | undefined>>;

function normalizeParams(params?: QueryParams): QueryParams | undefined {
    if (!params) {
        return undefined;
    }

    const entries = Object.entries(params)
        .filter(([, value]) => value !== undefined)
        .sort(([a], [b]) => a.localeCompare(b));

    return entries.length > 0 ? Object.fromEntries(entries) : undefined;
}

function withParams<const TBase extends readonly unknown[]>(
    base: TBase,
    params?: QueryParams,
) {
    const normalized = normalizeParams(params);

    return normalized
        ? ([...base, { params: normalized }] as const)
        : base;
}

export const queryKeys = {
    all: root,

    public: {
        all: publicRoot,

        categories: () => [...publicRoot, "categories"] as const,

        categoryList: (params?: QueryParams) =>
            withParams([...publicRoot, "categories", "list"] as const, params),

        categoryTree: (params?: QueryParams) =>
            withParams([...publicRoot, "categories", "tree"] as const, params),

        category: (slugOrId: string) =>
            [...publicRoot, "categories", "detail", slugOrId] as const,

        products: () => [...publicRoot, "products"] as const,

        productList: (params?: QueryParams) =>
            withParams([...publicRoot, "products", "list"] as const, params),

        product: (id: string) => [...publicRoot, "products", "detail", id] as const,
    },

    admin: {
        all: adminRoot,

        dashboard: () => [...adminRoot, "dashboard"] as const,

        dashboardPerformance: (params?: DashboardPerformanceParams) =>
            [...adminRoot, "dashboard", "performance", params] as const,

        dashboardAttention: (params?: DashboardActivityParams) =>
            [...adminRoot, "dashboard", "attention", params] as const,

        dashboardPipeline: (params?: DashboardPeriod) =>
            [...adminRoot, "dashboard", "pipeline", params] as const,

        dashboardRecent: (params?: DashboardRecentParams) =>
            [...adminRoot, "dashboard", "recent", params] as const,

        dashboardFinancial: (params?: DashboardFinancialParams) =>
            [...adminRoot, "dashboard", "financial", params] as const,

        dashboardProductPerformance: (params?: DashboardProductPerformanceParams) =>
            [...adminRoot, "dashboard", "productPerformance", params] as const,

        dashboardBusinessActivity: (params?: DashboardActivityParams) =>
            [...adminRoot, "dashboard", "businessActivity", params] as const,

        dashboardOverview: (params?: DashboardOverviewParams) =>
            [...adminRoot, "dashboard", "overview", params] as const,

        dashboardProducts: (params?: DashboardProductsParams) =>
            [...adminRoot, "dashboard", "products", params] as const,

        dashboardActivity: (params?: DashboardActivityParams) =>
            [...adminRoot, "dashboard", "activity", params] as const,

        products: () => [...adminRoot, "products"] as const,

        productList: (params?: QueryParams) =>
            withParams([...adminRoot, "products", "list"] as const, params),

        product: (id: string) => [...adminRoot, "products", "detail", id] as const,

        inquiries: () => [...adminRoot, "inquiries"] as const,

        inquiryList: (params?: QueryParams) =>
            withParams([...adminRoot, "inquiries", "list"] as const, params),

        inquiry: (id: string) => [...adminRoot, "inquiries", "detail", id] as const,

        faqs: () => [...adminRoot, "faqs"] as const,

        faqList: (params?: QueryParams) =>
            withParams([...adminRoot, "faqs", "list"] as const, params),

        faqCategories: (params?: QueryParams) =>
            withParams([...adminRoot, "faqs", "categories"] as const, params),

        faq: (id: string) => [...adminRoot, "faqs", "detail", id] as const,

        catalogOverview: () => [...adminRoot, "catalog", "overview"] as const,

        notifications: () => [...adminRoot, "notifications"] as const,

        notificationList: (params?: QueryParams) =>
            withParams([...adminRoot, "notifications", "list"] as const, params),

        notificationStats: () =>
            [...adminRoot, "notifications", "stats"] as const,

        notification: (id: string) =>
            [...adminRoot, "notifications", "detail", id] as const,

        notificationRecipients: (id: string, params?: QueryParams) =>
            withParams(
                [...adminRoot, "notifications", "detail", id, "recipients"] as const,
                params,
            ),

        notificationRecipientStats: (id: string) =>
            [...adminRoot, "notifications", "detail", id, "recipients", "stats"] as const,

        emailOutbox: () =>
            [...adminRoot, "notifications", "email-outbox"] as const,

        emailOutboxList: (params?: QueryParams) =>
            withParams(
                [...adminRoot, "notifications", "email-outbox", "list"] as const,
                params,
            ),

        emailOutboxStats: () =>
            [...adminRoot, "notifications", "email-outbox", "stats"] as const,

        emailOutboxDetail: (id: string) =>
            [...adminRoot, "notifications", "email-outbox", "detail", id] as const,


        visitors: () => [...adminRoot, "visitors"] as const,

        visitorOverview: (params?: QueryParams) =>
            withParams([...adminRoot, "visitors", "overview"] as const, params),

        visitorTimeseries: (params?: QueryParams) =>
            withParams([...adminRoot, "visitors", "timeseries"] as const, params),

        visitorTopPages: (params?: QueryParams) =>
            withParams([...adminRoot, "visitors", "top-pages"] as const, params),

        visitorReferrers: (params?: QueryParams) =>
            withParams([...adminRoot, "visitors", "referrers"] as const, params),

        visitorCountries: (params?: QueryParams) =>
            withParams([...adminRoot, "visitors", "countries"] as const, params),

        visitorDevices: (params?: QueryParams) =>
            withParams([...adminRoot, "visitors", "devices"] as const, params),

        visitorTopProducts: (params?: QueryParams) =>
            withParams([...adminRoot, "visitors", "top-products"] as const, params),

        visitorRealtime: (params?: QueryParams) =>
            withParams([...adminRoot, "visitors", "realtime"] as const, params),

        visitorSessions: () => [...adminRoot, "visitors", "sessions"] as const,

        visitorSessionList: (params?: QueryParams) =>
            withParams([...adminRoot, "visitors", "sessions", "list"] as const, params),

        visitorSessionDetail: (sessionId: string) =>
            [...adminRoot, "visitors", "sessions", "detail", sessionId] as const,


        adminAccounts: () => [...adminRoot, "admin-accounts"] as const,
        adminRoles: () => [...adminRoot, "roles"] as const,
        adminRole: (roleId: string) => [...adminRoot, "roles", roleId] as const,
        availablePermissions: () => [...adminRoot, "permissions"] as const,
        auditLogs: (params?: QueryParams) => withParams([...adminRoot, "audit-logs"] as const, params),

        adminAccountList: (params?: QueryParams) =>
            withParams([...adminRoot, "admin-accounts", "list"] as const, params),

        adminAccount: (adminUserId: string) =>
            [...adminRoot, "admin-accounts", "detail", adminUserId] as const,
    },

    auth: {
        all: authRoot,

        me: () => [...authRoot, "me"] as const,
        ownProfile: () => [...authRoot, "own-profile"] as const,
        ownAvatar: () => [...authRoot, "own-avatar"] as const,

        passkeys: () => [...authRoot, "passkeys"] as const,
        sessions: () => [...authRoot, "sessions"] as const,

        passkeyList: (params?: QueryParams) =>
            withParams([...authRoot, "passkeys", "list"] as const, params),

        passkey: (credentialId: string) =>
            [...authRoot, "passkeys", "detail", credentialId] as const,

        stepUp: () => [...authRoot, "step-up"] as const,

        stepUpOptions: (params?: QueryParams) =>
            withParams([...authRoot, "step-up", "options"] as const, params),

        passwordReset: () => [...authRoot, "password-reset"] as const,

        passwordResetStepUpOptions: (params?: QueryParams) =>
            withParams(
                [...authRoot, "password-reset", "step-up", "options"] as const,
                params,
            ),

        passwordResetVerify: (params?: QueryParams) =>
            withParams(
                [...authRoot, "password-reset", "verify"] as const,
                params,
            ),

        passwordChange: () => [...authRoot, "password", "change"] as const,
    },
} as const;
