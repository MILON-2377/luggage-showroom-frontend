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

type PublicRoute = {
    /** Path segments. ":param" matches exactly one non-empty segment. */
    segments: readonly string[];
    /** When true, any additional trailing segments are also accepted. */
    prefix?: boolean;
    methods: readonly HttpMethod[];
    /**
     * Query params forwarded to the backend (everything else is dropped),
     * or "all" to forward the query string unchanged.
     */
    query: readonly string[] | "all";
    /** Upstream timeout in milliseconds for this route. */
    timeoutMs: number;
    /** Maps the incoming path to the upstream path. Defaults to identity. */
    rewrite?: (path: string[]) => string[];
};

const READ_TIMEOUT_MS = 10_000;
const WRITE_TIMEOUT_MS = 15_000;
const CHAT_TIMEOUT_MS = 60_000;

/**
 * Registry of every public endpoint the browser may reach through this proxy.
 * Anything not listed here returns 404 without contacting the backend.
 *
 * Entries with query: "all" and prefix: true keep the behavior of the
 * previous per-resource route files. Tighten them to exact segments and a
 * query allowlist once their backend endpoints are confirmed.
 *
 * The timeout values are starting points. Adjust them to your backend.
 */
const PUBLIC_ROUTES: readonly PublicRoute[] = [
    // products
    {
        segments: ["products"],
        methods: ["GET", "HEAD"],
        query: [
            "limit",
            "cursor",
            "q",
            "category_id",
            "include_subcategories",
            "is_featured",
            "min_price",
            "max_price",
            "currency",
            "sort",
        ],
        timeoutMs: READ_TIMEOUT_MS,
    },
    {
        segments: ["products", ":id"],
        methods: ["GET", "HEAD"],
        query: [],
        timeoutMs: READ_TIMEOUT_MS,
    },

    // categories
    {
        segments: ["categories"],
        methods: ["GET", "HEAD"],
        query: ["page", "page_size"],
        timeoutMs: READ_TIMEOUT_MS,
    },

    // chat
    {
        segments: ["chat"],
        prefix: true,
        methods: ["POST", "OPTIONS"],
        query: "all",
        timeoutMs: CHAT_TIMEOUT_MS,
    },

    // faqs
    {
        segments: ["faqs"],
        prefix: true,
        methods: ["GET", "HEAD", "OPTIONS"],
        query: "all",
        timeoutMs: READ_TIMEOUT_MS,
    },

    // home (home/featured-products/* is served by the products backend)
    {
        segments: ["home"],
        prefix: true,
        methods: ["GET", "HEAD"],
        query: "all",
        timeoutMs: READ_TIMEOUT_MS,
        rewrite: (path) => {
            const [, resource, ...rest] = path;

            return resource === "featured-products"
                ? ["products", ...rest]
                : path;
        },
    },

    // inquiries
    {
        segments: ["inquiries"],
        prefix: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD"],
        query: "all",
        timeoutMs: WRITE_TIMEOUT_MS,
    },

    // quotations
    {
        segments: ["quotations"],
        prefix: true,
        methods: ["GET", "HEAD", "POST"],
        query: "all",
        timeoutMs: WRITE_TIMEOUT_MS,
    },

    // reviews
    {
        segments: ["reviews"],
        prefix: true,
        methods: ["GET", "HEAD", "POST", "OPTIONS"],
        query: "all",
        timeoutMs: WRITE_TIMEOUT_MS,
    },

    // visitors
    {
        segments: ["visitors", "page-views"],
        methods: ["POST"],
        query: [],
        timeoutMs: WRITE_TIMEOUT_MS,
    },

];

const ERROR_HEADERS = {
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
} as const;

const BODYLESS_METHODS = new Set(["GET", "HEAD"]);

type ProxyHandler = ReturnType<typeof createProxyHandler>;

// One handler per route so each route gets its own timeout.
const HANDLERS = new Map<PublicRoute, ProxyHandler>(
    PUBLIC_ROUTES.map((route) => [
        route,
        createProxyHandler("PUBLIC", { timeoutMs: route.timeoutMs }),
    ]),
);

function matchesPath(route: PublicRoute, path: string[]): boolean {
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

function createFilteredRequest(
    request: Request,
    allowedQuery: readonly string[],
): Request {
    const url = new URL(request.url);
    const filtered = new URLSearchParams();

    for (const key of allowedQuery) {
        // Take only the first value so repeated params cannot be smuggled through.
        const value = url.searchParams.get(key);

        if (value !== null && value !== "") {
            filtered.set(key, value);
        }
    }

    url.search = filtered.toString();

    const method = request.method.toUpperCase();

    const init: RequestInit & { duplex?: "half" } = {
        method,
        headers: request.headers,
        signal: request.signal,
    };

    if (!BODYLESS_METHODS.has(method) && request.body !== null) {
        init.body = request.body;
        init.duplex = "half";
    }

    return new Request(url, init);
}

async function handleRequest(
    request: Request,
    { params }: RouteContext,
): Promise<Response> {
    const { path = [] } = await params;
    const method = request.method.toUpperCase() as HttpMethod;

    const pathMatches = PUBLIC_ROUTES.filter((route) =>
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

    const upstreamRequest =
        route.query === "all"
            ? request
            : createFilteredRequest(request, route.query);

    return handler(upstreamRequest, {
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