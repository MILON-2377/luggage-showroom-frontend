"use client";

import { useState } from "react";
import { PlusCircle } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { useLanguage } from "@/src/providers";

import { useInquiryBasket } from "../../hooks/useInquiryBasket";
import { MAX_INQUIRY_ITEMS } from "../../schemas/inquiry.schema";

export default function AddCustomItemCard() {
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  const { isFull, addCustomItem } = useInquiryBasket();

  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("10");
  const [targetPrice, setTargetPrice] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [error, setError] = useState<string | null>(null);

  function handleAdd() {
    const cleanName = productName.trim();
    if (!cleanName) {
      setError(
        isZh ? "请输入自定义商品名称。" : "Please enter a custom product name.",
      );
      return;
    }

    const parsedQty = Math.floor(Number(quantity));
    if (!Number.isFinite(parsedQty) || parsedQty < 1 || parsedQty > 1_000_000) {
      setError(
        isZh
          ? "采购数量需在 1 至 1,000,000 之间。"
          : "Quantity must be between 1 and 1,000,000.",
      );
      return;
    }

    const cleanPrice = targetPrice.trim();
    const cleanCurrency = currency.trim().toUpperCase();
    if (cleanPrice && !/^\d+(\.\d{1,2})?$/.test(cleanPrice)) {
      setError(
        isZh
          ? "目标单价格式无效（最多两位小数）。"
          : "Target price must be a valid non-negative number (up to 2 decimals).",
      );
      return;
    }

    if (cleanPrice && !/^[A-Z]{3}$/.test(cleanCurrency)) {
      setError(
        isZh
          ? "填写目标单价时必须提供 3 位货币代码（如 USD）。"
          : "A 3-letter currency code (e.g. USD) is required when target price is entered.",
      );
      return;
    }

    const result = addCustomItem({
      productName: cleanName,
      quantity: parsedQty,
      targetPrice: cleanPrice,
      currency: cleanPrice ? cleanCurrency : cleanCurrency || "",
    });

    if (!result.ok) {
      setError(
        isZh
          ? `单次询盘最多支持 ${MAX_INQUIRY_ITEMS} 项商品。`
          : `Maximum ${MAX_INQUIRY_ITEMS} items allowed per inquiry.`,
      );
      return;
    }

    setError(null);
    setProductName("");
    setQuantity("10");
    setTargetPrice("");
  }

  return (
    <div className="rounded-[22px] border border-[#d0b697] bg-[#fff9f0]/70 p-5 shadow-[0_8px_24px_-16px_#805c35] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-serif text-xl font-normal text-primary">
            {isZh
              ? "添加目录外 / 定制款式"
              : "Add Unlisted / Custom Sourcing Item"}
          </h3>
          <p className="mt-0.5 text-[11px] text-secondary">
            {isZh
              ? "支持 OEM/ODM 来图来样或未上架款式一并提交询盘"
              : "Include bespoke OEM/ODM styles or unlisted items in the same inquiry"}
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleAdd}
          disabled={isFull}
          className="gap-2 rounded-full border-[#a97d48] bg-[#741326] px-5 text-xs text-[#fff0dc] shadow-md hover:bg-[#911d33]"
        >
          <PlusCircle className="size-3.5 text-accent" aria-hidden="true" />
          <span>{isZh ? "加入清单" : "Add to List"}</span>
        </Button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-12">
        <div className="space-y-1.5 sm:col-span-5">
          <Label htmlFor="custom-item-name" className="text-[11px] text-secondary">
            {isZh ? "款式 / 产品名称 *" : "Product / Style Name *"}
          </Label>
          <Input
            id="custom-item-name"
            type="text"
            value={productName}
            onChange={(e) => {
              setProductName(e.target.value);
              if (error) setError(null);
            }}
            placeholder={
              isZh ? "例如：定制文具盒或旅行包" : "e.g. Custom pencil case or travel bag"
            }
            className="h-11 rounded-xl text-xs"
          />
        </div>

        <div className="space-y-1.5 sm:col-span-3">
          <Label htmlFor="custom-item-qty" className="text-[11px] text-secondary">
            {isZh ? "数量 *" : "Quantity *"}
          </Label>
          <Input
            id="custom-item-qty"
            type="number"
            min={1}
            max={1_000_000}
            value={quantity}
            onChange={(e) => {
              setQuantity(e.target.value);
              if (error) setError(null);
            }}
            className="h-11 rounded-xl font-mono text-xs tabular-nums"
          />
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label
            htmlFor="custom-item-price"
            className="text-[11px] text-secondary"
          >
            {isZh ? "目标价" : "Target Price"}
          </Label>
          <Input
            id="custom-item-price"
            type="text"
            inputMode="decimal"
            value={targetPrice}
            onChange={(e) => {
              setTargetPrice(e.target.value);
              if (error) setError(null);
            }}
            placeholder="0.00"
            className="h-11 rounded-xl font-mono text-xs tabular-nums"
          />
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label
            htmlFor="custom-item-currency"
            className="text-[11px] text-secondary"
          >
            {isZh ? "币种" : "Currency"}
          </Label>
          <Input
            id="custom-item-currency"
            type="text"
            maxLength={3}
            value={currency}
            onChange={(e) => {
              setCurrency(e.target.value.toUpperCase());
              if (error) setError(null);
            }}
            placeholder="USD"
            className="h-11 rounded-xl font-mono text-xs uppercase"
          />
        </div>
      </div>

      {error && <p className="mt-2.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}