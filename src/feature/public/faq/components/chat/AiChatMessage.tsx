"use client";

import { Bot, ThumbsDown, ThumbsUp, UserRound } from "lucide-react";

import { useLanguage } from "@/src/providers";
import type { ChatFeedback, ChatUiMessage } from "../../types/chat.types";
import ChatRichContent from "./ChatRichContent";

type AiChatMessageProps = {
  message: ChatUiMessage;
  onFeedback?: (messageId: string, feedback: ChatFeedback) => void;
  onSelectPrompt?: (prompt: string) => void;
};

export default function AiChatMessage({
  message,
  onFeedback,
  onSelectPrompt,
}: AiChatMessageProps) {
  const { t } = useLanguage();
  const isUser = message.role === "user";
  const Icon = isUser ? UserRound : Bot;
  const canGiveFeedback =
    !isUser &&
    !message.isStreaming &&
    !message.error &&
    Boolean(message.backendMessageId) &&
    Boolean(onFeedback);

  return (
    <div
      className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""}`}
    >
      <span
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-background text-accent"
      >
        <Icon className="size-4" />
      </span>

      <div className="min-w-0 max-w-[90%] space-y-1.5">
        <div
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? "rounded-tr-sm bg-primary text-primary-foreground"
              : "rounded-tl-sm border border-border bg-background text-primary shadow-[0_10px_30px_-24px_rgba(0,0,0,0.45)]"
          }`}
        >
          <p
            className={`mb-2 text-[10px] font-medium uppercase tracking-[0.14em] ${
              isUser ? "text-primary-foreground/65" : "text-accent"
            }`}
          >
            {isUser ? t.faq.ai.you : t.faq.ai.assistant}
          </p>

          {isUser ? (
            <p className="whitespace-pre-wrap break-words text-sm leading-7 [overflow-wrap:anywhere]">
              {message.content}
            </p>
          ) : (
            <ChatRichContent
              content={message.content}
              isStreaming={message.isStreaming}
              onSelectPrompt={onSelectPrompt}
            />
          )}

          {message.error && (
            <p
              role="alert"
              className="mt-2 rounded-lg border border-destructive/25 bg-destructive/10 px-2.5 py-1.5 text-xs text-destructive"
            >
              {message.error}
            </p>
          )}
        </div>

        {canGiveFeedback && (
          <div className="flex items-center gap-1.5 px-1">
            <button
              type="button"
              onClick={() => onFeedback?.(message.id, "helpful")}
              aria-label="Mark response as helpful"
              aria-pressed={message.feedback === "helpful"}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] transition-colors ${
                message.feedback === "helpful"
                  ? "bg-accent/15 font-medium text-accent"
                  : "text-secondary hover:bg-background hover:text-primary"
              }`}
            >
              <ThumbsUp className="size-3" aria-hidden="true" />
              Helpful
            </button>

            <button
              type="button"
              onClick={() => onFeedback?.(message.id, "not_helpful")}
              aria-label="Mark response as not helpful"
              aria-pressed={message.feedback === "not_helpful"}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] transition-colors ${
                message.feedback === "not_helpful"
                  ? "bg-destructive/15 font-medium text-destructive"
                  : "text-secondary hover:bg-background hover:text-primary"
              }`}
            >
              <ThumbsDown className="size-3" aria-hidden="true" />
              Not helpful
            </button>
          </div>
        )}
      </div>
    </div>
  );
}