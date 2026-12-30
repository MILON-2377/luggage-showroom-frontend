"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { useLanguage } from "@/src/providers";

import { MAX_SPECIFICATION_KEYS } from "../../schemas/inquiry.schema";


interface InquiryItemSpecEditorProps {
  specifications: Record<string, string>;
  onChange: (next: Record<string, string>) => void;
}

export default function InquiryItemSpecEditor({
  specifications,
  onChange,
}: InquiryItemSpecEditorProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  const [specKey, setSpecKey] = useState("");
  const [specValue, setSpecValue] = useState("");

  const entries = Object.entries(specifications);
  const canAddMore = entries.length < MAX_SPECIFICATION_KEYS;

  function handleAddSpec() {
    const cleanKey = specKey.trim();
    const cleanValue = specValue.trim();
    if (!cleanKey || !cleanValue) return;
    if (!canAddMore && !(cleanKey in specifications)) return;

    onChange({
      ...specifications,
      [cleanKey]: cleanValue,
    });
    setSpecKey("");
    setSpecValue("");
  }

  function handleRemoveSpec(keyToRemove: string) {
    const next = { ...specifications };
    delete next[keyToRemove];
    onChange(next);
  }

  return (
    <div className="space-y-2.5 border-t border-border/70 pt-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-secondary">
          {isZh ? "定制规格参数（可选）" : "Item Specifications (Optional)"}
        </span>
        <span className="font-mono text-[10px] text-secondary tabular-nums">
          {entries.length} / {MAX_SPECIFICATION_KEYS}
        </span>
      </div>

      {entries.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {entries.map(([key, value]) => (
            <span
              key={key}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] text-primary"
            >
              <span className="font-medium text-secondary">{key}:</span>
              <span>{value}</span>
              <button
                type="button"
                onClick={() => handleRemoveSpec(key)}
                aria-label={isZh ? `删除参数 ${key}` : `Remove ${key}`}
                className="text-secondary transition-colors hover:text-destructive"
              >
                <X className="size-3" aria-hidden="true" />
              </button>
            </span>
          ))}
        </div>
      )}

      {canAddMore && (
        <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
          <Input
            type="text"
            value={specKey}
            onChange={(e) => setSpecKey(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddSpec();
              }
            }}
            placeholder={isZh ? "参数名（如 颜色/Logo）" : "Key (e.g. Color, Logo)"}
            aria-label={isZh ? "规格参数名称" : "Specification key"}
            className="h-11 rounded-xl text-xs"
          />
          <Input
            type="text"
            value={specValue}
            onChange={(e) => setSpecValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddSpec();
              }
            }}
            placeholder={isZh ? "参数值（如 象牙白）" : "Value (e.g. Ivory)"}
            aria-label={isZh ? "规格参数值" : "Specification value"}
            className="h-11 rounded-xl text-xs"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleAddSpec}
            disabled={!specKey.trim() || !specValue.trim()}
            aria-label={isZh ? "添加规格参数" : "Add specification"}
            className="h-11 rounded-xl px-2.5 text-xs"
          >
            <Plus className="size-3.5" aria-hidden="true" />
          </Button>
        </div>
      )}
    </div>
  );
}