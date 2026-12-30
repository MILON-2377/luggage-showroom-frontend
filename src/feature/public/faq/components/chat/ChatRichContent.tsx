"use client";

import { ArrowUpRight, Layers, Cpu } from "lucide-react";
import { parseChatContent } from "../../utils/parseChatContent";

interface ChatRichContentProps {
  content: string;
  isStreaming?: boolean;
  onSelectPrompt?: (prompt: string) => void;
}

export default function ChatRichContent({
  content,
  isStreaming,
  onSelectPrompt,
}: ChatRichContentProps) {
  const blocks = parseChatContent(content);

  return (
    <div className="space-y-3 text-sm leading-7 [overflow-wrap:anywhere]">
      {blocks.map((block, index) => {
        if (block.type === "categoryGroup") {
          return (
            <div
              key={`${block.category}-${index}`}
              className="overflow-hidden rounded-2xl border border-accent/25 bg-surface/80 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2 border-b border-border/70 bg-primary/[0.04] px-3.5 py-2">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                  <Layers className="size-3.5 text-accent" aria-hidden="true" />
                  {block.category}
                </span>
                <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-medium text-accent">
                  {block.items.length}
                </span>
              </div>

              <ul className="divide-y divide-border/60">
                {block.items.map((item, itemIdx) => {
                  const prompt = item.code
                    ? `Tell me specifications and details for ${item.name} (${item.code})`
                    : `Tell me more about ${item.name}`;

                  return (
                    <li key={`${item.code ?? item.name}-${itemIdx}`}>
                      <button
                        type="button"
                        onClick={() => onSelectPrompt?.(prompt)}
                        className="group flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-accent/10"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium leading-5 text-primary group-hover:text-accent">
                            {item.name}
                          </p>
                          {item.code && (
                            <span className="mt-1 inline-flex items-center gap-1 rounded-md border border-accent/30 bg-background px-1.5 py-0.5 font-mono text-[10px] tracking-wide text-secondary">
                              <Cpu className="size-2.5 text-accent" aria-hidden="true" />
                              {item.code}
                            </span>
                          )}
                        </div>
                        <ArrowUpRight
                          className="size-3.5 shrink-0 text-secondary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        }

        if (block.type === "list") {
          return (
            <ul
              key={`list-${index}`}
              className="space-y-1.5 rounded-xl border border-border/70 bg-surface/60 px-3.5 py-2.5"
            >
              {block.items.map((entry, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs leading-6 text-primary">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p
            key={`p-${index}`}
            className="whitespace-pre-wrap text-sm leading-7 text-primary"
          >
            {block.text}
          </p>
        );
      })}

      {isStreaming && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-accent align-middle"
        />
      )}
    </div>
  );
}