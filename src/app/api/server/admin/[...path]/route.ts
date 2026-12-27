import "server-only";

import { createProxyHandler } from "@/src/lib/api/server/create-proxy-handler";

type RouteContext = {
    params: Promise<{
        path?: string[];
    }>;
};

type HttpMethod =
    | "GET"
    | "HEAD"
    | "POST"
    | "PUT"
    | "PATCH"
    | "DELETE"
    | "OPTIONS";

type AdminRoute = {
    /** Path segments. ":param" matches exactly one non-empty segment. */
    segments: readonly string[];
    /** When true, any additional trailing segments are also accepted. */
    prefix?: boolean;
    methods: readonly HttpMethod[];
    /** Maps the incoming path to the upstream path. Defaults to identity. */
    rewrite?: (path: string[]) => string[];
    /** Receives the upstream path (after rewrite). */
    allowRedirect?: (path: string[]) => boolean;
};

const ALL_METHODS: readonly HttpMethod[] = [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "HEAD",
];

function isInquiryAttachmentDownloadPath(path: string[]): boolean {
    return (
        path.length === 5 &&
        path[0] === "inquiries" &&
        path[2] === "attachments" &&
        path[4] === "download"
    );
}

/**
 * Registry of every admin endpoint the browser may reach through this proxy.
 * Anything not listed here returns 404 without contacting the backend.
 * Methods match the previous per-resource route files.
 */
const ADMIN_ROUTES: readonly AdminRoute[] = [
    // admin-setup/* -> auth/* (POST only)
    {
        segments: ["admin-setup", ":action"],
        prefix: true,
        methods: ["POST"],
        rewrite: (path) => ["auth", ...path.slice(1)],
    },

    // auth
    {
        segments: ["auth", "me"],
        methods: ["GET", "HEAD"],
    },
    {
        segments: ["auth", "me", "profile"],
        methods: ["GET", "PATCH"],
    },
    {
        segments: ["auth", "me", "avatar"],
        methods: ["GET", "PUT", "DELETE"],
    },
    {
        segments: ["auth", "roles"],
        prefix: true,
        methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
    },
    {
        segments: ["auth", "permissions"],
        methods: ["GET"],
    },
    {
        segments: ["auth", "audit-logs"],
        methods: ["GET"],
    },
    {
        segments: ["auth", "sessions"],
        prefix: true,
        methods: ["GET", "POST", "DELETE"],
    },
    {
        segments: ["auth", "recovery-codes", "regenerate"],
        methods: ["POST"],
    },
    {
        segments: ["auth", "passkeys"],
        prefix: true,
        methods: ["GET", "POST", "PATCH"],
    },
    {
        segments: ["auth"],
        prefix: true,
        methods: ["POST"],
    },

    // admin invitations under auth/admin
    {
        segments: ["auth", "invitation"],
        prefix: true,
        methods: ["POST"],
    },

    // admin-accounts (nested under auth upstream)
    {
        segments: ["auth", "admin-accounts"],
        prefix: true,
        methods: ["GET", "POST", "PUT"],
    },

    // dashboard
    { segments: ["dashboard", "performance"], methods: ["GET"] },
    { segments: ["dashboard", "attention"], methods: ["GET"] },
    { segments: ["dashboard", "pipeline"], methods: ["GET"] },
    { segments: ["dashboard", "recent"], methods: ["GET"] },
    { segments: ["dashboard", "financial"], methods: ["GET"] },
    { segments: ["dashboard", "products"], methods: ["GET"] },
    { segments: ["dashboard", "activity"], methods: ["GET"] },
    { segments: ["dashboard", "overview"], methods: ["GET"] },
    { segments: ["dashboard", "overview", "products"], methods: ["GET"] },
    { segments: ["dashboard", "overview", "activity"], methods: ["GET"] },

    // catalog
    {
        segments: ["catalog"],
        prefix: true,
        methods: ALL_METHODS,
    },

    // inquiries
    {
        segments: ["inquiries"],
        prefix: true,
        methods: ALL_METHODS,
        allowRedirect: isInquiryAttachmentDownloadPath,
    },

    // media
    {
        segments: ["media"],
        prefix: true,
        methods: ["GET", "POST", "DELETE"],
    },

    // quotations
    {
        segments: ["quotations"],
        prefix: true,
        methods: ALL_METHODS,
    },

    // reviews
    {
        segments: ["reviews"],
        prefix: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    },

    // faqs
    {
        segments: ["faqs"],
        prefix: true,
        methods: ALL_METHODS,
    },

    // notifications
    {
        segments: ["notifications"],
        prefix: true,
        methods: ["GET", "POST", "PATCH"],
    },

    // visitors
    {
        segments: ["visitors"],
        prefix: true,
        methods: ["GET", "HEAD"],
    },


];

const ERROR_HEADERS = {
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
} as const;

type ProxyHandler = ReturnType<typeof createProxyHandler>;


const HANDLERS = new Map<AdminRoute, ProxyHandler>(
    ADMIN_ROUTES.map((route) => [
        route,
        createProxyHandler("ADMIN", { allowRedirect: route.allowRedirect }),
    ]),
);

function matchesPath(route: AdminRoute, path: string[]): boolean {
    if (route.prefix) {
        if (path.length < route.segments.length) {
            return false;
        }
    } else if (path.length !== route.segments.length) {
        return false;
    }

    return route.segments.every((expected, index) => {
        const actual = path[index];

        if (!actual) {
            return false;
        }

        return expected.startsWith(":") || expected === actual;
    });
}

async function handleRequest(
    request: Request,
    { params }: RouteContext,
): Promise<Response> {
    const { path = [] } = await params;
    const method = request.method.toUpperCase() as HttpMethod;

    const pathMatches = ADMIN_ROUTES.filter((route) =>
        matchesPath(route, path),
    );

    if (pathMatches.length === 0) {
        return Response.json(
            { detail: "Not found.", code: "NOT_FOUND" },
            { status: 404, headers: ERROR_HEADERS },
        );
    }

    const route = pathMatches.find((candidate) =>
        candidate.methods.includes(method),
    );

    if (!route) {
        const allowed = [
            ...new Set(pathMatches.flatMap((candidate) => candidate.methods)),
        ].join(", ");

        return Response.json(
            { detail: "Method not allowed.", code: "METHOD_NOT_ALLOWED" },
            {
                status: 405,
                headers: { ...ERROR_HEADERS, Allow: allowed },
            },
        );
    }

    const handler = HANDLERS.get(route);

    if (!handler) {
        return Response.json(
            { detail: "Not found.", code: "NOT_FOUND" },
            { status: 404, headers: ERROR_HEADERS },
        );
    }

    const upstreamPath = route.rewrite ? route.rewrite(path) : path;

    return handler(request, {
        params: Promise.resolve({ path: upstreamPath }),
    });
}

export const GET = handleRequest;
export const HEAD = handleRequest;
export const POST = handleRequest;
export const PUT = handleRequest;
export const PATCH = handleRequest;
export const DELETE = handleRequest;
export const OPTIONS = handleRequest;
