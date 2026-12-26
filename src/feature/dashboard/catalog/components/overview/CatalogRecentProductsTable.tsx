"use client";

import type { RecentProductItem } from "../../types/catalog-overview.types";

type CatalogRecentProductsTableProps = {
  items: RecentProductItem[];
};

export function CatalogRecentProductsTable({
  items,
}: CatalogRecentProductsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <h3 className="text-sm font-semibold">Recent Products</h3>
      </div>

      {items.length === 0 ? (
        <p className="p-6 text-center text-sm text-muted-foreground">
          No recent products.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-border bg-muted/40 text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5">Code</th>
                <th className="px-4 py-2.5">Name</th>
                <th className="px-4 py-2.5">Category</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {items.map((item) => (
                <tr key={item.product_id}>
                  <td className="px-4 py-2.5 font-mono text-xs">
                    {item.product_code}
                  </td>
                  <td className="px-4 py-2.5 font-medium">{item.name}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">
                    {item.category.name}
                  </td>
                  <td className="px-4 py-2.5 capitalize">{item.status}</td>
                  <td className="px-4 py-2.5 text-right font-mono text-xs text-muted-foreground">
                    {new Date(item.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}