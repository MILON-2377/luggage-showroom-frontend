import "server-only";

import { createProxyHandler } from "@/src/lib/api/server/create-proxy-handler";

const proxyHandler = createProxyHandler("PUBLIC");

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
      path: ["quotations", ...path],
    })),
  });
}

export const GET = handleRequest;
export const HEAD = handleRequest;
export const POST = handleRequest;