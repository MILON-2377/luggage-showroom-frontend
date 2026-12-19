"use client";

export type ChatBlock =
  | { type: "paragraph"; text: string }
  | { type: "categoryGroup"; category: string; items: ParsedCatalogItem[] }
  | { type: "list"; items: string[] };

export interface ParsedCatalogItem {
  name: string;
  code?: string;
}

const CATEGORY_LINE_RE = /^([A-Za-z0-9 &/,-]{2,60}):\s+(.+)$/;
const SKU_RE = /\(([A-Z]{2,6}-\d{2,5}[A-Z0-9-]*)\)/;
const BULLET_RE = /^(?:[-*•]|\d+[.)])\s+(.+)$/;

function parseItems(raw: string): ParsedCatalogItem[] {
  return raw
    .split(/,\s*(?![^()]*\))/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const match = part.match(SKU_RE);
      if (!match) return { name: part };
      return {
        name: part.replace(match[0], "").trim(),
        code: match[1],
      };
    });
}

export function parseChatContent(content: string): ChatBlock[] {
  const lines = content
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const blocks: ChatBlock[] = [];
  let listBuffer: string[] = [];

  const flushList = () => {
    if (listBuffer.length > 0) {
      blocks.push({ type: "list", items: [...listBuffer] });
      listBuffer = [];
    }
  };

  for (const line of lines) {
    const bulletMatch = line.match(BULLET_RE);
    if (bulletMatch) {
      listBuffer.push(bulletMatch[1]);
      continue;
    }

    flushList();

    const catMatch = line.match(CATEGORY_LINE_RE);
    const looksLikeIntro =
      /^(note|tip|summary|answer|here|i can|i don't|tell me|if you)/i.test(
        line,
      );

    if (catMatch && !looksLikeIntro && catMatch[2].includes(",")) {
      blocks.push({
        type: "categoryGroup",
        category: catMatch[1].trim(),
        items: parseItems(catMatch[2]),
      });
      continue;
    }

    blocks.push({ type: "paragraph", text: line });
  }

  flushList();
  return blocks;
}