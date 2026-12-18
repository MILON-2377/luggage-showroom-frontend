import "server-only";

import { createProxyHandler } from "@/src/lib/api/server/create-proxy-handler";

function isInquiryAttachmentDownloadPath(path: string[]): boolean {
    return (
        path.length === 5 &&
        path[0] === "inquiries" &&
        path[2] === "attachments" &&
        path[4] === "download"
    );
}

const proxyHandler = createProxyHandler("ADMIN", {
    allowRedirect: isInquiryAttachmentDownloadPath,
});

type RouteContext = {
    params: Promise<{
        path?: string[];
    }>;
};

async function handleRequest(
    request: Request,
    { params }: RouteContext,
): Promise<Response> {
    return proxyHandler(request, {
        params: params.then(({ path = [] }) => ({
            path: ["inquiries", ...path],
        })),
    });
}

export const GET = handleRequest;
export const POST = handleRequest;
export const PUT = handleRequest;
export const PATCH = handleRequest;
export const DELETE = handleRequest;
export const HEAD = handleRequest;