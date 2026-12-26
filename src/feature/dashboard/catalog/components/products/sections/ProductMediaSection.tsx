"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import {
  FormSelect,
  MediaUploader,
  type SelectOption,
} from "@/src/feature/common/components";
import type { UploadedMediaItem } from "@/src/feature/common/components";
import type { MediaType } from "@/src/feature/common/types/media.types";

import { createRowKey, type MediaDraftRow } from "../product-form.types";
import type { ProductMediaRole } from "../../../types/product.types";

type ProductMediaSectionProps = {
  rows: MediaDraftRow[];
  onChangeRows: (rows: MediaDraftRow[]) => void;
  onAddRow: () => void;
  onUpdateRow: (
    key: string,
    patch: Partial<Omit<MediaDraftRow, "key">>,
  ) => void;
  onRemoveRow: (key: string) => void;
};

const MEDIA_ROLE_OPTIONS: readonly SelectOption[] = [
  { label: "Primary", value: "primary" },
  { label: "Gallery", value: "gallery" },
  { label: "Document", value: "document" },
  { label: "Video", value: "video" },
];

export function ProductMediaSection({
  rows,
  onChangeRows,
  onAddRow,
  onUpdateRow,
  onRemoveRow,
}: ProductMediaSectionProps) {
  const [uploadType, setUploadType] = useState<MediaType>("image");
  const acceptByType: Record<MediaType, string> = { image: "image/*", video: "video/*", document: ".pdf,.doc,.docx,.xls,.xlsx,.txt,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" };
  const uploadedItems: UploadedMediaItem[] = rows
    .filter((row) => row.media_asset_id.trim().length > 0)
    .map((row) => ({
      media_asset_id: row.media_asset_id.trim(),
      url: "",
      media_type: row.media_role === "video" ? "video" : row.media_role === "document" ? "document" : "image",
      mime_type: row.media_role === "video" ? "video/*" : row.media_role === "document" ? "application/octet-stream" : "image/*",
      file_size: 0,
      original_filename: row.media_asset_id.trim(),
    }));

  function handleUploaderChange(
    nextValue: UploadedMediaItem | UploadedMediaItem[] | null,
  ) {
    const items = Array.isArray(nextValue)
      ? nextValue
      : nextValue
        ? [nextValue]
        : [];

    const existingByAssetId = new Map(
      rows.map((r) => [r.media_asset_id.trim(), r]),
    );

    const nextRows: MediaDraftRow[] = items.map((item, index) => {
      const existing = existingByAssetId.get(item.media_asset_id);
      if (existing) {
        return {
          ...existing,
          display_order: String(index),
        };
      }
      return {
        key: createRowKey(),
        media_asset_id: item.media_asset_id,
        media_role: item.media_type === "video" ? "video" : item.media_type === "document" ? "document" : index === 0 ? "primary" : "gallery",
        display_order: String(index),
      };
    });

    onChangeRows(nextRows);
  }

  return (
    <section
      id="product-section-media"
      className="space-y-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-[var(--foreground)]">
            Media Assets
          </h2>
          <p className="text-xs text-[var(--muted-foreground)]">
            Upload files via MediaUploader or link existing media asset UUIDs.
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={onAddRow}>
          <Plus className="mr-1.5 size-3.5" aria-hidden="true" />
          Add Manual Row
        </Button>
      </div>

      <div className="max-w-48 space-y-1"><Label htmlFor="product-upload-type">Upload type</Label><FormSelect id="product-upload-type" value={uploadType} onChange={(value) => setUploadType(value as MediaType)} options={[{ label: "Image", value: "image" }, { label: "Video", value: "video" }, { label: "Document", value: "document" }]} aria-label="Product media upload type" /></div>
      <MediaUploader
        value={uploadedItems}
        multiple
        mediaType={uploadType}
        accept={acceptByType[uploadType]}
        label={`Drop product ${uploadType}s or click to upload`}
        hint="Uploaded assets automatically populate media asset rows below."
        onChange={handleUploaderChange}
      />

      {rows.length === 0 ? (
        <p className="text-xs text-[var(--muted-foreground)]">
          No media items attached yet.
        </p>
      ) : (
        <div className="space-y-3">
          {rows.map((row, index) => (
            <div
              key={row.key}
              className="grid items-end gap-3 rounded-lg border border-[var(--border)] bg-black/15 p-4 sm:grid-cols-4"
            >
              <div className="space-y-1 sm:col-span-2">
                <Label>Media Asset ID</Label>
                <Input
                  value={row.media_asset_id}
                  onChange={(e) =>
                    onUpdateRow(row.key, {
                      media_asset_id: e.target.value,
                    })
                  }
                  placeholder="Media Asset UUID"
                />
              </div>
              <div className="space-y-1">
                <Label>Role</Label>
                <FormSelect
                  value={row.media_role}
                  onChange={(val) =>
                    onUpdateRow(row.key, { media_role: val as ProductMediaRole })
                  }
                  options={MEDIA_ROLE_OPTIONS}
                  aria-label="Media role"
                />
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 space-y-1">
                  <Label>Order</Label>
                  <Input
                    type="number"
                    min={0}
                    value={row.display_order}
                    onChange={(e) =>
                      onUpdateRow(row.key, {
                        display_order: e.target.value,
                      })
                    }
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => onRemoveRow(row.key)}
                  aria-label={`Remove media ${index + 1}`}
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
