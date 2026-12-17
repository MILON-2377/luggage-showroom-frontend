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
  const { path = [] } = await params;
  const [resource, ...rest] = path;

  // Map home feature resource requests to their upstream PUBLIC paths
  const upstreamPath =
    resource === "featured-products"
      ? ["products", ...rest]
      : ["home", ...path];

  return proxyHandler(request, {
    params: Promise.resolve({
      path: upstreamPath,
    }),
  });
}

export const GET = handleRequest;
export const HEAD = handleRequest;